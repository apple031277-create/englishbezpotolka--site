const API_BASE = "https://api.yookassa.ru/v3";

// ЮKassa может отражать переданные данные (email, receipt) в теле ответа на
// ошибку. Логи Vercel хранятся за рубежом, поэтому перед логированием эти
// поля вырезаем — в сообщении об ошибке остаются только код/статус/id.
function sanitizeForLog(data) {
  if (!data || typeof data !== "object") return data;
  const { metadata, receipt, ...rest } = data;
  return rest;
}

function authHeader() {
  const shopId = process.env.YOOKASSA_SHOP_ID;
  const secretKey = process.env.YOOKASSA_SECRET_KEY;
  return "Basic " + Buffer.from(`${shopId}:${secretKey}`).toString("base64");
}

export async function createYookassaPayment({
  amountValue,
  description,
  returnUrl,
  idempotenceKey,
  email,
  extraMetadata,
}) {
  const res = await fetch(`${API_BASE}/payments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: authHeader(),
      "Idempotence-Key": idempotenceKey,
    },
    body: JSON.stringify({
      amount: { value: amountValue, currency: "RUB" },
      capture: true,
      description,
      confirmation: { type: "redirect", return_url: returnUrl },
      // extraMetadata (напр. { product: "tripwire-20-words" }) позволяет одному
      // вебхуку различать продукты — не меняет поведение вызовов без него (воркбук).
      metadata: { token: idempotenceKey, email, ...extraMetadata },
      receipt: {
        customer: { email },
        items: [
          {
            description,
            quantity: "1.00",
            amount: { value: amountValue, currency: "RUB" },
            vat_code: 1,
            payment_mode: "full_payment",
            payment_subject: "commodity",
          },
        ],
      },
    }),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(`ЮKassa create payment failed: ${res.status} ${JSON.stringify(sanitizeForLog(data))}`);
  }
  return data;
}

export async function getYookassaPayment(paymentId) {
  const res = await fetch(`${API_BASE}/payments/${paymentId}`, {
    headers: { Authorization: authHeader() },
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(`ЮKassa get payment failed: ${res.status} ${JSON.stringify(sanitizeForLog(data))}`);
  }
  return data;
}
