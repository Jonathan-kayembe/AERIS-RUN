import bcrypt from "bcryptjs";

const STRONG_PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{10,}$/;

export function isStrongPassword(password: string) {
  return STRONG_PASSWORD_REGEX.test(password);
}

export function getPasswordRules() {
  return "Au moins 10 caracteres, avec majuscule, minuscule, chiffre et caractere special.";
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}
