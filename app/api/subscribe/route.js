import { NextResponse } from "next/server";
import { client } from "@/lib/sanity/client";
import { leadMagnetBySlugQuery } from "@/lib/sanity/queries";
import { pushToUnisender, sendUnisenderTransactionalEmail } from "@/lib/unisender";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const email = body?.email?.trim();
  const leadMagnetSlug = body?.leadMagnetSlug;

  if (!email || !EMAIL_RE.test(email) || !leadMagnetSlug) {
    return NextResponse.json({ error: "invalid input" }, { status: 400 });
  }

  const leadMagnet = await client.fetch(leadMagnetBySlugQuery, { slug: leadMagnetSlug });
  if (!leadMagnet?.pdfUrl) {
    return NextResponse.json({ error: "lead magnet not configured" }, { status: 404 });
  }

  // Email нигде не сохраняется на нашей стороне — только транзитом в Unisender.
  await pushToUnisender(email, leadMagnet.mailingListId);
  await sendUnisenderTransactionalEmail({
    email,
    listId: leadMagnet.mailingListId,
    subject: `Ваш гайд «${leadMagnet.title}»`,
    html: `<p>Спасибо! Вот ссылка на гайд «${leadMagnet.title}»:</p><p><a href="${leadMagnet.pdfUrl}">${leadMagnet.pdfUrl}</a></p>`,
  });

  return NextResponse.json({ ok: true, downloadUrl: leadMagnet.pdfUrl });
}
