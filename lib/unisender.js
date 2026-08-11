// Best-effort отправка контакта в Unisender. Если UNISENDER_API_KEY не задан
// или запрос падает — просто ничего не делаем, это не блокирует выдачу гайда.
// Email нигде не сохраняется на нашей стороне (152-ФЗ) — транзитом в Unisender.
export async function pushToUnisender(email, listId) {
  const apiKey = process.env.UNISENDER_API_KEY;
  if (!apiKey || !listId) return;

  const params = new URLSearchParams({
    format: "json",
    api_key: apiKey,
    list_ids: listId,
    "fields[email]": email,
    double_optin: "0",
  });

  try {
    const res = await fetch("https://api.unisender.com/ru/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });
    const data = await res.json().catch(() => null);
    // Не логируем data.error целиком — Unisender иногда отражает переданный
    // email в тексте ошибки, а логи Vercel хранятся за рубежом.
    if (data?.error) console.error("Unisender subscribe error, code:", data.code || "unknown");
  } catch {
    console.error("Unisender subscribe failed: network/request error");
  }
}

// Триггерное письмо (например со ссылкой на PDF-гайд) через классический
// Unisender API. list_id обязателен на стороне Unisender (нужен для отписки),
// поэтому используем список того же лид-магнита, к которому уже привязан email.
export async function sendUnisenderTransactionalEmail({ email, listId, subject, html }) {
  const apiKey = process.env.UNISENDER_API_KEY;
  const senderEmail = process.env.UNISENDER_SENDER_EMAIL;
  const senderName = process.env.UNISENDER_SENDER_NAME || "Английский без потолка";
  if (!apiKey || !listId || !senderEmail) {
    console.error("sendUnisenderTransactionalEmail: not configured, skipped");
    return false;
  }

  const params = new URLSearchParams({
    format: "json",
    api_key: apiKey,
    email_list: email,
    sender_name: senderName,
    sender_email: senderEmail,
    subject,
    body: html,
    list_id: String(listId),
  });

  try {
    const res = await fetch("https://api.unisender.com/ru/api/sendEmail", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });
    const data = await res.json().catch(() => null);
    if (data?.error) {
      console.error("Unisender sendEmail error, code:", data.code || "unknown");
      return false;
    }
    return true;
  } catch {
    console.error("Unisender sendEmail failed: network/request error");
    return false;
  }
}
