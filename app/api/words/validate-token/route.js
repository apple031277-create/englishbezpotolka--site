import { NextResponse } from "next/server";
import { validateAccessToken } from "@/lib/words/tokens";

export async function GET(request) {
  const token = new URL(request.url).searchParams.get("token");
  const accessToken = await validateAccessToken(token);

  if (!accessToken) {
    return NextResponse.json({ valid: false }, { status: 404 });
  }

  return NextResponse.json({
    valid: true,
    product: {
      id: accessToken.product.id,
      name: accessToken.product.name,
      type: accessToken.product.type,
    },
  });
}
