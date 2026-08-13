import { NextResponse } from "next/server";
import { getYookassaPayment } from "@/lib/yookassa";
import { sendMailTo } from "@/lib/yandexMail";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const WORKBOOK_PDF_URL_ABS = `${SITE_URL}/downloads/workbook-b2c2-vol1.pdf`;

// Один вебхук на весь магазин ЮKassa (URL настроен в её кабинете один раз) —
// поэтому продукт различаем по payment.metadata.product, а не по адресу роута.
// Отсутствие поля = старые платежи воркбука, поведение для них не меняется.
const PRODUCT_DELIVERY = {
  "tripwire-20-words": {
    subject: "Словарный гайд «Английский без потолка» — ссылка на PDF",
    pdfUrlAbs: `${SITE_URL}/downloads/words-tripwire-20.pdf`,
  },
};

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
    const productId = payment.metadata?.product;
    const delivery = productId ? PRODUCT_DELIVERY[productId] : null;

    if (email) {
      if (delivery) {
        await sendMailTo(email, {
          subject: delivery.subject,
          html: `<p>Спасибо за покупку! Ссылка на PDF:</p><p><a href="${delivery.pdfUrlAbs}">${delivery.pdfUrlAbs}</a></p>`,
        });
      } else {
        await sendMailTo(email, {
          subject: "Воркбук «Английский без потолка» — ссылка на PDF",
          html: `<p>Спасибо за покупку! Ссылка на воркбук:</p><p><a href="${WORKBOOK_PDF_URL_ABS}">${WORKBOOK_PDF_URL_ABS}</a></p>`,
        });
      }
    }
  }

  return NextResponse.json({ ok: true });
}
