import { createClient } from "next-sanity";

// Фолбэки захардкожены, чтобы статическая сборка не ломалась без env-переменных
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "a412pjc7";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2025-01-01";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
});

// Клиент с токеном — для записи (используется скриптами и API-роутами, не в браузере).
export function writeClient() {
  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false,
    token: process.env.SANITY_API_TOKEN,
  });
}
