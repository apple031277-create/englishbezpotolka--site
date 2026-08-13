import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { validateAccessToken } from "@/lib/words/tokens";

const MAX_PROGRESS_BYTES = 200_000; // с запасом на 100 слов прогресса + метаданные

export async function GET(request) {
  const token = new URL(request.url).searchParams.get("token");
  const accessToken = await validateAccessToken(token);
  if (!accessToken) {
    return NextResponse.json({ error: "invalid token" }, { status: 404 });
  }

  const record = await db.tokenProgress.findUnique({ where: { token } });
  return NextResponse.json({ data: record ? JSON.parse(record.data) : null });
}

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const token = body?.token;
  const data = body?.data;

  const accessToken = await validateAccessToken(token);
  if (!accessToken) {
    return NextResponse.json({ error: "invalid token" }, { status: 404 });
  }
  if (!data || typeof data !== "object") {
    return NextResponse.json({ error: "invalid input" }, { status: 400 });
  }

  const serialized = JSON.stringify(data);
  if (serialized.length > MAX_PROGRESS_BYTES) {
    return NextResponse.json({ error: "payload too large" }, { status: 413 });
  }

  await db.tokenProgress.upsert({
    where: { token },
    create: { token, data: serialized },
    update: { data: serialized },
  });

  return NextResponse.json({ ok: true });
}
