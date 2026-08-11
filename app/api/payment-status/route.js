import { NextResponse } from "next/server";
import { getYookassaPayment } from "@/lib/yookassa";

const PDF_URL = "/downloads/workbook-b2c2-vol1.pdf";

export async function GET(request) {
  const paymentId = new URL(request.url).searchParams.get("paymentId");
  if (!paymentId) {
    return NextResponse.json({ error: "invalid input" }, { status: 400 });
  }

  let payment;
  try {
    payment = await getYookassaPayment(paymentId);
  } catch (err) {
    console.error("payment-status: lookup failed:", err);
    return NextResponse.json({ error: "lookup failed" }, { status: 502 });
  }

  const paid = payment.status === "succeeded" && payment.paid;
  return NextResponse.json({
    status: paid ? "paid" : payment.status,
    downloadUrl: paid ? PDF_URL : null,
  });
}
