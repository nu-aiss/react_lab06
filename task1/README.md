# Lab 06 — Task 1 (React Router)

В этом задании я реализовала простое многостраничное приложение с использованием React Router.

## Что реализовано

Созданы страницы:

- `/` — Home
- `/courses` — Courses
- `/about` — About
- `*` — NotFound (страница 404)

Все страницы используют общий Layout.

## Layout

В Layout.tsx реализованы:

- навигация через NavLink
- компонент <Outlet />, в котором отображаются дочерние страницы
- footer

Навигация работает без перезагрузки страницы.

## Структура

- layout/Layout.tsx — общий шаблон
- pages/Home.tsx
- pages/Courses.tsx
- pages/About.tsx
- pages/NotFound.tsx
- main.tsx — настройка роутера через createBrowserRouter

## Как запустить

```bash
npm install
npm run dev