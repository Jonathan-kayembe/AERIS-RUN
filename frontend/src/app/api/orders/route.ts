import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";

import { authOptions } from "@/lib/authOptions";
import { encryptCardNumber, getLast4 } from "@/lib/crypto";
import { getMongoDb } from "@/lib/mongodb";

const orderSchema = z.object({
  customerName: z.string().min(2),
  shippingAddress: z.string().min(8),
  lines: z
    .array(
      z.object({
        productId: z.number(),
        productName: z.string(),
        productDescription: z.string().optional(),
        productType: z.string().optional(),
        unitPrice: z.number(),
        quantity: z.number().int().positive(),
        lineTotal: z.number(),
      }),
    )
    .min(1),
  shipping: z.object({
    id: z.string(),
    label: z.string(),
    country: z.string(),
    price: z.number(),
    etaDays: z.number(),
  }),
  subtotal: z.number(),
  shippingCost: z.number(),
  total: z.number(),
  card: z
    .object({
      cardHolder: z.string().min(2),
      cardNumber: z.string().regex(/^\d{13,19}$/),
      expiryMonth: z.string().regex(/^(0[1-9]|1[0-2])$/),
      expiryYear: z.string().regex(/^\d{2,4}$/),
      cvv: z.string().regex(/^\d{3,4}$/),
    })
    .optional(),
});

function toMoney(value: number) {
  return Number(value.toFixed(2));
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Non authentifie." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON invalide." }, { status: 400 });
  }

  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Commande invalide." }, { status: 400 });
  }

  const lines = parsed.data.lines.map((line) => ({
    ...line,
    productDescription: line.productDescription ?? "",
    productType: line.productType?.trim() ? line.productType : "non-renseigne",
  }));

  const computedSubtotal = toMoney(
    lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0),
  );
  const computedShippingCost = toMoney(parsed.data.shipping.price);
  const computedTotal = toMoney(computedSubtotal + computedShippingCost);

  if (
    toMoney(parsed.data.subtotal) !== computedSubtotal ||
    toMoney(parsed.data.shippingCost) !== computedShippingCost ||
    toMoney(parsed.data.total) !== computedTotal
  ) {
    return NextResponse.json(
      { error: "Totaux incoherents. Recharge la page et reessaie." },
      { status: 400 },
    );
  }

  const invalidLine = lines.find(
    (line) => toMoney(line.lineTotal) !== toMoney(line.unitPrice * line.quantity),
  );
  if (invalidLine) {
    return NextResponse.json(
      { error: "Ligne de commande invalide. Recharge la page et reessaie." },
      { status: 400 },
    );
  }

  let payment: Record<string, string> | null = null;
  if (parsed.data.card) {
    payment = {
      cardHolder: parsed.data.card.cardHolder,
      encryptedCardNumber: encryptCardNumber(parsed.data.card.cardNumber),
      last4: getLast4(parsed.data.card.cardNumber),
      expiryMonth: parsed.data.card.expiryMonth,
      expiryYear: parsed.data.card.expiryYear,
    };
  }

  const db = await getMongoDb();
  const result = await db.collection("orders").insertOne({
    userEmail: session.user.email,
    customerName: parsed.data.customerName,
    shippingAddress: parsed.data.shippingAddress,
    lines,
    shipping: parsed.data.shipping,
    subtotal: parsed.data.subtotal,
    shippingCost: parsed.data.shippingCost,
    total: parsed.data.total,
    payment,
    createdAt: new Date(),
  });

  return NextResponse.json({ id: result.insertedId.toString() }, { status: 201 });
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Non authentifie." }, { status: 401 });
  }

  const db = await getMongoDb();
  const rawOrders = await db
    .collection("orders")
    .find({ userEmail: session.user.email })
    .sort({ createdAt: -1 })
    .limit(20)
    .toArray();

  const orders = rawOrders.map((order) => ({
    id: order._id.toString(),
    total: order.total,
    createdAt: order.createdAt,
    status: "En traitement",
    linesCount: Array.isArray(order.lines) ? order.lines.length : 0,
  }));

  return NextResponse.json(orders);
}
