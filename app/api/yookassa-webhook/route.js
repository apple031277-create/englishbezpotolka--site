import { NextResponse } from "next/server";
import { getYookassaPayment } from "@/lib/yookassa";
import { sendMailTo } from "@/lib/yandexMail";

const PDF_URL_ABS = `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/downloads/workbook-b2c2-vol1.pdf`;

// ЮKassa не подписывает вебхуки — вместо доверия телу запроса перезапрашиваем
// платёж напрямую по id через наш секретный ключ, и верим только этому ответу.
// Email нигде не сохраняется на нашей стороне — берём его из самого платежа
// (ЮKassa как система записи) и сразу отправляем письмо, транзитом.
export async function POST(request) {
  const body = await request.json().catch(() => null);
  const paymentId = body?.object?.id;

  if (!paymentId) {
    return NextResponse.json({ error: "invalid input" }, { status: 400 });
  }

  let payment;
  try {
    payment = await getYookassaPayment(paymentId);
  } catch (err) {
    console.error("yookassa-webhook: failed to verify payment:", err);
    return NextResponse.json({ error: "verify failed" }, { status: 502 });
  }

  if (payment.status === "succeeded" && payment.paid) {
    const email = payment.metadata?.email;
    if (email) {
      await sendMailTo(email, {
        subject: "Воркбук «Английский без потолка» — ссылка на PDF",
        html: `<p>Спасибо за покупку! Ссылка на воркбук:</p><p><a href="${PDF_URL_ABS}">${PDF_URL_ABS}</a></p>`,
      });
    }
  }

  return NextResponse.json({ ok: true });
}
