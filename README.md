# Withdraw (Test Project)

Страница вывода средств по ТЗ: форма с валидацией, API с идемпотентностью и авторизацией, защита от двойного submit, retry при сетевых ошибках, восстановление последней заявки после reload.

---

## 1. Запуск

```bash
npm install
cp .env.example .env
# Заполнить AUTH_SECRET и данные БД

# PostgreSQL
docker compose up -d db

npm run db:migrate
npm run dev
```

Открыть [http://localhost:3000](http://localhost:3000). Неавторизованный пользователь перенаправляется на `/login`, после входа — на `/withdraw`.

### Переменные окружения

| Переменная | Описание |
|------------|----------|
| `AUTH_SECRET` | Секрет для JWT/сессий (`openssl rand -base64 32`) |
| `DATABASE_URL` | Подключение Prisma: `postgresql://USER:PASSWORD@localhost:PORT/DB` |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `POSTGRES_PORT` | Параметры для Docker Compose |
| `NEXT_PUBLIC_API_BASE_URL` | Базовый URL API (по умолчанию — origin) |
| `NEXT_PUBLIC_API_RETRY_COUNT` | Число повторов при ошибке API (по умолчанию 2) |
| `NEXT_PUBLIC_API_RETRY_DELAY_MS` | Задержка перед повтором, мс (по умолчанию 500) |

---

## 2. Соответствие ТЗ

### 1) Страница Withdraw

- **Поля:** `amount` (> 0), `destination`, `confirm` (checkbox).
- **Валидация:** react-hook-form + zod (`withdrawFormSchema`). Submit доступен только при валидной форме.
- **Во время запроса:** кнопка submit в состоянии `disabled` (`formState.isSubmitting`).

### 2) API-интеграция

- **POST /api/v1/withdrawals** — создание заявки с заголовком `Idempotency-Key`. Используется клиентским сервисом `createWithdrawal` (entity API + idempotency key из `generateIdempotencyKey()`).
- **GET /api/v1/withdrawals/:id** — получение заявки по id (только своя заявка). Реализован в route handler; клиент пока не вызывает (достаточно отображения последней заявки из стора после POST).
- **409:** при повторной отправке с тем же Idempotency-Key возвращается 409 и понятный текст из `CONFLICT_IDEMPOTENCY` («Заявка с таким idempotency key уже создана»). Retry на 409 не выполняется.
- **Сетевая ошибка:** `fetchWithRetry` делает до `apiRetryCount` повторов с задержкой; форма не сбрасывается — введённые данные сохраняются.
- **После успеха:** созданная заявка и статус отображаются в блоке «Last withdrawal» (виджет `WithdrawResult`), данные кладутся в Zustand и при необходимости восстанавливаются после reload (см. п. 3).

### 3) Устойчивость UI

- **Защита от двойного submit:** кнопка «Withdraw» disabled при `isSubmitting`; повторный клик не отправляет второй запрос.
- **Состояния:** idle (форма готова), loading (isSubmitting), success (показана последняя заявка в WithdrawResult), error (toast с текстом ошибки, форма остаётся заполненной).

### 4) Архитектура и безопасность

- **Next.js 14+ App Router, TypeScript.**
- **Zustand** (`useWithdrawStore`) — хранение последней заявки и времени сохранения; persist в localStorage с TTL 5 минут.
- **Безопасный рендер:** нет опасного рендера HTML (нет `dangerouslySetInnerHTML` и т.п.).
- **Авторизация:** Auth.js (next-auth v5), JWT-сессии в httpOnly cookie. Access token не хранится в localStorage. В проде тот же подход: сессия в cookie, при необходимости refresh token в httpOnly cookie; описание прод-подхода см. ниже в разделе «Авторизация (прод)».

### 5) Минимальные тесты

- **Happy-path submit** — валидная форма → один вызов API → результат в сторе и отображение в WithdrawResult.
- **Ошибка API** — при reject показывается toast с текстом ошибки, введённые данные в форме сохраняются.
- **Защита от двойного submit** — два быстрых клика по submit приводят к одному вызову API (кнопка disabled во время запроса).

---

## Дополнительно (optional)

- **Восстановление последней заявки после reload:** Zustand persist, ключ `withdraw-store`, TTL 5 минут (`LAST_WITHDRAWAL_TTL_MS`). После перезагрузки страницы последняя заявка показывается в «Last withdrawal», если не истекло 5 минут.
- **Оптимизации:** мемоизация WithdrawResult (`memo` + селектор `getValidLastWithdrawal`), точечные подписки на стор (Zustand selectors).

---

## Ключевые решения

- **FSD:** `shared`, `entities/withdrawal`, `features/auth`, `features/withdrawal`, `widgets`, `views`, `app/providers`. Контроллеры — route handlers в `app/api/`; сервисы — в `features/*/model/service.ts` и `clientService.ts`; репозиторий — `entities/withdrawal/repository.ts`.
- **Идемпотентность:** клиент генерирует ключ при каждом новом submit; при 409 показывается сообщение «Заявка с таким idempotency key уже создана», retry не делается.
- **Retry:** только при неуспешном ответе (не 2xx) и не при 409; количество и задержка задаются env.
- **Авторизация:** страница `/withdraw` защищена через `requireAuthForPage` в layout `(protected)`. API-роуты проверяют сессию через `getUserId()` и возвращают 401 при отсутствии пользователя.

---

## Авторизация

Текущая реализация: Auth.js, credentials, JWT в cookie

## Структура проекта

- `app/` — роуты (re-export из views), API (`app/api/v1/withdrawals`, `app/api/auth`), layout и providers.
- `src/shared/` — config (env, apiErrors), lib (prisma, fetchWithRetry, idempotency, errors), ui (FormField, ThemeSwitcher).
- `src/entities/withdrawal/` — типы, schema (withdrawFormSchema, createWithdrawalBodySchema), repository, api (WithdrawalApi).
- `src/features/auth/` — guards, requireAuthForPage, schema (login/register).
- `src/features/withdrawal/` — createWithdrawal, getWithdrawalForUser, useWithdrawStore, getValidLastWithdrawal; constants (TTL, storage key).
- `src/widgets/` — header-with-auth, withdraw-form (WithdrawForm, WithdrawResult), login-form, register-form.
- `src/views/` — withdraw, login, register.
- `prisma/` — схема БД и миграции.

---

## Тесты

```bash
npm run test
```

- `WithdrawForm.test.tsx`: happy path, API error (toast + сохранение данных), защита от двойного submit (один вызов createWithdrawal).
