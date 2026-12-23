# Переезд на Cloudflare Pages (статическая версия сайта)

Ветка `static-cloudflare` — статический экспорт Next.js. Платежи и формы работают
через VK/Telegram/Max (см. `lib/formsConfig.js`, `EMAIL_FORMS_DISABLED = true`).
Серверного кода нет: API-роуты удалены, покупки через ЮKassa отключены.

## Локальная сборка

```bash
npm ci
npm run build   # результат — папка out/
npx serve out   # проверка локально
```

Нужные переменные окружения (в Cloudflare задаются в настройках проекта):

| Переменная | Значение |
|---|---|
| NEXT_PUBLIC_SANITY_PROJECT_ID | a412pjc7 |
| NEXT_PUBLIC_SANITY_DATASET | production |
| NEXT_PUBLIC_SITE_URL | https://englishbezpotolka.ru |

## Развёртывание на Cloudflare Pages (нужно сделать один раз)

1. Зайти на https://dash.cloudflare.com (бесплатная регистрация) →
   **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Выбрать репозиторий `apple031277-create/englishbezpotolka--site`,
   ветка — `static-cloudflare`.
3. Настройки сборки (Cloudflare подхватывает автоматически, но проверить):
   - Framework preset: **Next.js (Static HTML Export)** или пусто
   - Build command: `npm ci && npm run build`
   - Output directory: `out`
4. Добавить переменные окружения (раздел Environment variables) из таблицы выше.
5. **Привязка домена**: Pages → Custom domains → `englishbezpotolka.ru` и
   `www.englishbezpotolka.ru`. Cloudflare попросит сменить NS-серверы домена
   на свои — это делается в панели регистратора домена (где куплен .ru).
6. HTTPS выдаётся автоматически после делегирования домена.

## Как публиковать новые статьи

Скилл «Статейник» пишет статью в Sanity как раньше. Чтобы статья появилась на сайте,
Sanity должен триггерить пересборку:

1. В Cloudflare Pages → Settings → **Builds & deployments** → **Deploy hooks** →
   создать hook «sanity-rebuild» (ветка static-cloudflare). Скопировать URL.
2. В Sanity Studio (https://www.sanity.io/manage → проект → API → Webhooks) создать
   webhook: Dataset `production`, Trigger: Create/Update документа `article`,
   URL — скопированный deploy hook.
3. Теперь после `publish.py` (Этап 12 скилла) статья появится на сайте через 2-3 минуты.

Если webhook настраивать не хочется — можно нажимать «Retry deployment» вручную.

## Откат

Если что-то пойдёт не так: в панели регистратора вернуть NS-серверы Vercel,
сайт снова заработает со старой версией (ветка `main` нетронута).
