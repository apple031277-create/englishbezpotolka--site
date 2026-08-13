import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { createYookassaPayment } from "@/lib/yookassa";
import { db } from "@/lib/db";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Пока подключён только Tripwire (без регистрации, доставка по email — см.
// D:\ClaudeShared\plans\словарная-платформа-тарифы.md). Full-доступ требует
// аккаунта и апсейл-логики (990₽ в течение 48ч после Tripwire) — Фаза 5, ещё
// не реализована, поэтому productId сознательно ограничен одним значением.
const ALLOWED_PRODUCT_IDS = new Set(["tripwire-20-words"]);

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const email = body?.email?.trim();
  const productId = body?.productId;

  if (!email || !EMAIL_RE.test(email) || !ALLOWED_PRODUCT_IDS.has(productId)) {
    return NextResponse.json({ error: "invalid input" }, { status: 400 });
  }

  const product = await db.product.findUnique({ where: { id: productId } });
  if (!product) {
    return NextResponse.json({ error: "invalid input" }, { status: 400 });
  }

  const idempotenceKey = randomUUID();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  let payment;
  try {
    payment = await createYookassaPayment({
      amountValue: product.price.toFixed(2),
      description: product.name,
      returnUrl: `${siteUrl}/words/success`,
      idempotenceKey,
      email,
      extraMetadata: { product: productId },
    });
  } catch (err) {
    console.error("words/create-payment failed:", err);
    return NextResponse.json({ error: "payment creation failed" }, { status: 502 });
  }

  // Email нигде не сохраняется на нашей стороне — та же схема, что у воркбука:
  // ЮKassa хранит его в самом платеже, мы лишь передаём id браузеру для проверки статуса.
  return NextResponse.json({
    confirmationUrl: payment.confirmation?.confirmation_url,
    paymentId: payment.id,
  });
}
