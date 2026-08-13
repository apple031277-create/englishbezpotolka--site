// Сидирует каталог продуктов платформы изучения слов (tripwire/full) в Prisma-БД.
// Идемпотентно — повторный запуск просто обновит цену/имя по id, не задублирует.
// Цены согласованы с Натальей 2026-08-13, см. D:\ClaudeShared\plans\словарная-платформа-тарифы.md
//
// Запуск: node scripts/seed-products.mjs

import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { config } from "dotenv";

config({ path: ".env.local" });

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL });
const db = new PrismaClient({ adapter });

const PRODUCTS = [
  { id: "tripwire-20-words", name: "Tripwire: 20 слов (PDF)", price: 490, type: "tripwire" },
  { id: "full-100-words", name: "Полный доступ: 100 слов (тренажёр)", price: 1490, type: "full" },
];

for (const p of PRODUCTS) {
  await db.product.upsert({
    where: { id: p.id },
    create: p,
    update: { name: p.name, price: p.price, type: p.type },
  });
  console.log(`ok: ${p.id} — ${p.price}₽`);
}

await db.$disconnect();
