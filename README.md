# SnapBuild

## Стенд

Опубликованный стенд доступен по адресу: [https://fogonthestreet.github.io/snapbuild/](https://fogonthestreet.github.io/snapbuild/).

Лендинг SnapBuild, собранный на Next.js 16 и React 19. Проект настроен на статический экспорт.

## Требования

- Node.js 24 или новее
- pnpm 10 (версия зафиксирована в `package.json`)

Проверить установленные версии можно командами:

```bash
node --version
pnpm --version
```

## Запуск локально

1. Установите зависимости:

   ```bash
   pnpm install
   ```

2. Запустите сервер разработки:

   ```bash
   pnpm dev
   ```

3. Откройте [http://localhost:3000](http://localhost:3000) в браузере.

Изменения в `app/`, `src/` и `public/` применяются автоматически во время работы сервера.

## Проверки и production-сборка

```bash
# Проверка ESLint
pnpm lint

# Production-сборка и проверка TypeScript
pnpm build
```

Так как в `next.config.ts` включён `output: "export"`, после успешной сборки готовая статическая версия сайта появится в папке `out/`.

Её можно запустить через любой статический HTTP-сервер, например:

```bash
npx serve out
```

## Основная структура

- `app/` — точка входа и глобальные стили Next.js.
- `src/components/` — компоненты секций лендинга и их CSS Modules.
- `src/content/strings.ts` — все тексты интерфейса.
- `public/` — изображения, шрифты и другие статические файлы.

## Полезные команды

| Команда | Назначение |
| --- | --- |
| `pnpm dev` | Запуск разработки на `localhost:3000` |
| `pnpm lint` | Проверка ESLint |
| `pnpm build` | Production-сборка в `out/` |
| `pnpm start` | Запуск Next.js production-сервера; для статического экспорта используйте сервер для `out/` |
