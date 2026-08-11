import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { createYookassaPayment } from "@/lib/yookassa";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const AMOUNT_VALUE = "590.00";

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const email = body?.email?.trim();

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "invalid input" }, { status: 400 });
  }

  const idempotenceKey = randomUUID();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  let payment;
  try {
    payment = await createYookassaPayment({
      amountValue: AMOUNT_VALUE,
      description: "Воркбук «Английский без потолка» B2→C2",
      returnUrl: `${siteUrl}/workbook/success`,
      idempotenceKey,
      email,
    });
  } catch (err) {
    console.error("create-payment failed:", err);
    return NextResponse.json({ error: "payment creation failed" }, { status: 502 });
  }

  // Email нигде не сохраняется на нашей стороне — ЮKassa хранит его в самом
  // платеже (metadata/receipt), мы лишь передаём id браузеру для проверки статуса.
  return NextResponse.json({
    confirmationUrl: payment.confirmation?.confirmation_url,
    paymentId: payment.id,
  });
}
