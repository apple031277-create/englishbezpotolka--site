import { randomBytes } from "crypto";
import { db } from "@/lib/db";

// Анонимный токен доступа к Full — не содержит и не связан с email/именем
// (см. D:\ClaudeShared\plans\словарная-платформа-тарифы.md, «Блокер №2»).
export async function createAccessToken(productId) {
  const token = randomBytes(24).toString("base64url");
  await db.accessToken.create({ data: { token, productId } });
  return token;
}

export async function validateAccessToken(token) {
  if (!token) return null;
  const accessToken = await db.accessToken.findUnique({
    where: { token },
    include: { product: true },
  });
  if (!accessToken || !accessToken.active) return null;
  return accessToken;
}
