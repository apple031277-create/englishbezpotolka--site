import nodemailer from "nodemailer";

const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || "natalia.bobrova03@yandex.ru";

let transporter = null;

function getTransporter() {
  const user = process.env.YANDEX_SMTP_USER;
  const pass = process.env.YANDEX_SMTP_PASSWORD;
  if (!user || !pass) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: "smtp.yandex.ru",
      port: 465,
      secure: true,
      auth: { user, pass },
    });
  }
  return transporter;
}

// Письмо владелице сайта (заявка с формы). Транзитом — нигде не сохраняем.
export async function notifyOwner({ subject, text }) {
  const transport = getTransporter();
  if (!transport) {
    console.error("yandexMail: SMTP not configured, notify skipped");
    return false;
  }
  try {
    await transport.sendMail({
      from: process.env.YANDEX_SMTP_USER,
      to: NOTIFY_EMAIL,
      subject,
      text,
    });
    return true;
  } catch {
    console.error("yandexMail: notifyOwner send failed");
    return false;
  }
}

// Письмо покупателю/подписчику (ссылка на PDF и т.п.).
export async function sendMailTo(to, { subject, html, text }) {
  const transport = getTransporter();
  if (!transport) {
    console.error("yandexMail: SMTP not configured, send skipped");
    return false;
  }
  try {
    await transport.sendMail({ from: process.env.YANDEX_SMTP_USER, to, subject, html, text });
    return true;
  } catch {
    console.error("yandexMail: sendMailTo failed");
    return false;
  }
}
