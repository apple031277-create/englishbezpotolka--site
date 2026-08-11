// Best-effort отправка контакта в Unisender. Если UNISENDER_API_KEY не задан
// или запрос падает — просто ничего не делаем: email уже сохранён в Sanity
// (см. app/api/subscribe/route.js), это не блокирует выдачу гайда.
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
