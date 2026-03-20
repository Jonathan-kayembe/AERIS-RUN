import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";

import { authOptions } from "@/lib/authOptions";
import { getPasswordRules, hashPassword, isStrongPassword, verifyPassword } from "@/lib/password";
import { getMongoDb } from "@/lib/mongodb";
import { findUserByEmail } from "@/lib/users";

const profileSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.email(),
  currentPassword: z.string().optional().default(""),
  newPassword: z.string().optional().default(""),
  confirmPassword: z.string().optional().default(""),
});

export async function PATCH(request: Request) {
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

  const parsed = profileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Donnees invalides." }, { status: 400 });
  }

  const currentUser = await findUserByEmail(session.user.email);
  if (!currentUser) {
    return NextResponse.json({ error: "Utilisateur introuvable." }, { status: 404 });
  }

  const nextEmail = parsed.data.email.trim().toLowerCase();
  const emailChanged = nextEmail !== currentUser.email.toLowerCase();
  if (emailChanged) {
    const existing = await findUserByEmail(nextEmail);
    if (existing && existing._id.toString() !== currentUser._id.toString()) {
      return NextResponse.json({ error: "Ce courriel est deja utilise." }, { status: 409 });
    }
  }

  const nextPassword = parsed.data.newPassword.trim();
  const wantsPasswordChange = nextPassword.length > 0 || parsed.data.confirmPassword.length > 0;
  let nextPasswordHash: string | undefined;

  if (wantsPasswordChange) {
    if (!parsed.data.currentPassword.trim()) {
      return NextResponse.json(
        { error: "Le mot de passe actuel est requis pour changer le mot de passe." },
        { status: 400 },
      );
    }
    if (nextPassword !== parsed.data.confirmPassword.trim()) {
      return NextResponse.json({ error: "La confirmation du mot de passe ne correspond pas." }, { status: 400 });
    }
    if (!isStrongPassword(nextPassword)) {
      return NextResponse.json(
        { error: `Mot de passe trop faible. ${getPasswordRules()}` },
        { status: 400 },
      );
    }
    const validCurrentPassword = await verifyPassword(parsed.data.currentPassword, currentUser.passwordHash);
    if (!validCurrentPassword) {
      return NextResponse.json({ error: "Mot de passe actuel invalide." }, { status: 400 });
    }
    nextPasswordHash = await hashPassword(nextPassword);
  }

  const db = await getMongoDb();
  await db.collection("users").updateOne(
    { _id: currentUser._id },
    {
      $set: {
        name: parsed.data.name.trim(),
        email: nextEmail,
        ...(nextPasswordHash ? { passwordHash: nextPasswordHash } : {}),
      },
    },
  );

  return NextResponse.json(
    {
      message: "Profil mis a jour.",
      reauth: emailChanged,
    },
    { status: 200 },
  );
}
