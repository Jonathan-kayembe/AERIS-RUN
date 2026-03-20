import { createCipheriv, createHash, randomBytes } from "crypto";

export function encryptCardNumber(cardNumber: string) {
  const secret = process.env.CARD_ENCRYPTION_KEY;
  if (!secret) {
    throw new Error("CARD_ENCRYPTION_KEY manquant.");
  }

  const key = createHash("sha256").update(secret).digest();
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);

  const encrypted = Buffer.concat([
    cipher.update(cardNumber, "utf8"),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag();

  return `${iv.toString("base64")}:${tag.toString("base64")}:${encrypted.toString(
    "base64",
  )}`;
}

export function getLast4(cardNumber: string) {
  return cardNumber.slice(-4);
}
