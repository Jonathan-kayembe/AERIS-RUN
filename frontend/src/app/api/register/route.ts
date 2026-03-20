import { NextResponse } from "next/server";
import { z } from "zod";

import { getPasswordRules, hashPassword, isStrongPassword } from "@/lib/password";
import { createUser, findUserByEmail } from "@/lib/users";

const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.email(),
  password: z.string().min(10),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON invalide." }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Donnees invalides pour la creation du compte." },
      { status: 400 },
    );
  }

  if (!isStrongPassword(parsed.data.password)) {
    return NextResponse.json(
      { error: `Mot de passe trop faible. ${getPasswordRules()}` },
      { status: 400 },
    );
  }

  const existing = await findUserByEmail(parsed.data.email);
  if (existing) {
    return NextResponse.json({ error: "Ce courriel existe deja." }, { status: 409 });
  }

  const passwordHash = await hashPassword(parsed.data.password);
  const id = await createUser({
    name: parsed.data.name,
    email: parsed.data.email,
    passwordHash,
  });

  return NextResponse.json({ id }, { status: 201 });
}
