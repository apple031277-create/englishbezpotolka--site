import { NextResponse } from "next/server";
import { getYookassaPayment } from "@/lib/yookassa";

// Путь к PDF появится после того, как контент 20 слов будет одобрен и свёрстан
// (см. D:\ClaudeShared\plans\словарная-платформа-тарифы.md, Фаза 3).
const DOWNLOAD_URLS = {
  "tripwire-20-words": "/downloads/words-tripwire-20.pdf",
};

export async function GET(request) {
  const paymentId = new URL(request.url).searchParams.get("paymentId");
  if (!paymentId) {
    return NextResponse.json({ error: "invalid input" }, { status: 400 });
  }

  let payment;
  try {
    payment = await getYookassaPayment(paymentId);
  } catch (err) {
    console.error("words/payment-status: lookup failed:", err);
    return NextResponse.json({ error: "lookup failed" }, { status: 502 });
  }

  const paid = payment.status === "succeeded" && payment.paid;
  const productId = payment.metadata?.product;

  return NextResponse.json({
    status: paid ? "paid" : payment.status,
    downloadUrl: paid ? DOWNLOAD_URLS[productId] || null : null,
  });
}
