import { NextResponse } from "next/server";
import { notifyOwner } from "@/lib/yandexMail";
import { pushToUnisender } from "@/lib/unisender";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SOURCE_LABELS = {
  workbook: "Воркбук",
  format: "Запись на занятие",
  general: "Задать вопрос",
};

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const name = body?.name?.trim();
  const contact = body?.contact?.trim();
  const message = body?.message?.trim() || "";
  const VALID_SOURCES = ["workbook", "format", "general"];
  const source = VALID_SOURCES.includes(body?.source) ? body.source : "general";

  if (!name || !contact) {
    return NextResponse.json({ error: "invalid input" }, { status: 400 });
  }

  // Данные нигде не сохраняются на нашей стороне — только транзитом на почту.
  const sent = await notifyOwner({
    subject: `Заявка с сайта: ${SOURCE_LABELS[source]}`,
    text: `Имя: ${name}\nКонтакт: ${contact}\nСообщение: ${message || "—"}`,
  });

  if (!sent) {
    return NextResponse.json({ error: "failed" }, { status: 502 });
  }

  // «Запись на занятие» — опционально добавляем в общий список рассылки,
  // если contact похож на email и список настроен.
  if (source === "format" && EMAIL_RE.test(contact)) {
    await pushToUnisender(contact, process.env.UNISENDER_GENERAL_LIST_ID);
  }

  return NextResponse.json({ ok: true });
}
