# AI Interview Frontend (Vue 3 + Pinia + Tailwind)

Фронтенд-проект платформы с двумя интерфейсами: Кандидат и Работодатель (HR).
Бэкенд и нейронки подключаются позже (подготовлены сервисы и сторы).

## Стек
- Vue 3 (Composition API), Vite
- Vue Router
- Pinia
- Tailwind CSS (+ @tailwindcss/forms)
- Axios
- ApexCharts (vue3-apexcharts) для графиков
- Vitest (unit), Playwright (e2e)

## Быстрый старт
```bash
cp .env.example .env
npm i
npm run dev
```

## Структура
- `/src/router` — роутинг, защита /employer/*
- `/src/stores` — Pinia: auth, vacancies, candidates, interview
- `/src/services` — Axios-клиент и WebSocket-коннектор
- `/src/views` — страницы для кандидата и HR
- `/src/components` — общий UI, загрузчик файлов, аудио-визуализатор

## Места для интеграции с бэкендом
- `src/services/api.ts` — BASE_URL из `.env`, интерцепторы для Authorization
- `src/services/ws.ts` — VITE_WS_URL для WS интервью
- `src/stores/*` — методы `fetchAll/create/update/remove` используют API-роуты из ТЗ
- `InterviewView.vue` — отправка аудио в WS (добавить MediaRecorder + ws.send)

## Тесты
- `npm run test` — unit (Vitest)
- `npm run e2e` — e2e (Playwright)

## Деплой
- `npm run build` — сборка
- Хостинг: Netlify/Vercel/YC — деплой из `/dist`
```

## TODO для продакшена
- Реальная аутентификация и роли из `/auth/login` (JWT)
- Парсинг резюме на фронте (или через бэкенд)
- Потоковая транскрипция и отправка аудио в WebSocket
- Загрузка/просмотр записей интервью
- Темная тема
