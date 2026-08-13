import { config } from "dotenv";
import { defineConfig, env } from "prisma/config";

// Проект хранит переменные в .env.local (конвенция Next.js), а не в .env,
// который dotenv грузит по умолчанию — указываем путь явно.
config({ path: ".env.local" });

// Prisma 7: datasource.url живёт тут, не в schema.prisma. Тот же DATABASE_URL
// из .env.local — dev на SQLite, прод переключится на RU-хостинг Postgres.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
