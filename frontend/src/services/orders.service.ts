import { CartItem, ShippingOption } from "@/types/shop";

type CheckoutInput = {
  customerName: string;
  shippingAddress: string;
  items: CartItem[];
  shipping: ShippingOption;
  card?: {
    cardHolder: string;
    cardNumber: string;
    expiryMonth: string;
    expiryYear: string;
    cvv: string;
  };
};

export async function checkoutOrder(input: CheckoutInput) {
  const subtotal = input.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = input.shipping.price;
  const total = subtotal + shippingCost;

  const response = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      customerName: input.customerName,
      shippingAddress: input.shippingAddress,
      lines: input.items.map((item) => ({
        productId: item.productId,
        productName: item.name,
        productDescription: item.description,
        productType: item.productType,
        unitPrice: item.price,
        quantity: item.quantity,
        lineTotal: Number((item.price * item.quantity).toFixed(2)),
      })),
      shipping: input.shipping,
      subtotal: Number(subtotal.toFixed(2)),
      shippingCost: Number(shippingCost.toFixed(2)),
      total: Number(total.toFixed(2)),
      card: input.card,
    }),
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error || "Payment or order declined.");
  }
  return (await response.json()) as { id: string };
}

export async function getMyOrders() {
  const response = await fetch("/api/orders", { cache: "no-store" });
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error || "Unable to fetch orders.");
  }
  return (await response.json()) as Array<{
    id: string;
    total: number;
    createdAt: string;
    status: string;
    linesCount: number;
  }>;
}
