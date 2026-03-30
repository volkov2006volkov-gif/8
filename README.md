# Vite/React на GitHub Pages без белого экрана

Русскоязычный гайд и готовая страница, которая напоминает: главный фикс белого экрана на GitHub Pages — правильный `base` в `vite.config.ts`.

## Что внутри
- Чеклист деплоя Vite/React на GitHub Pages.
- Диагностика белого экрана (404 на ассетах) и как её исправить.
- FAQ, быстрые команды, подсказки по кастомному домену и SPA-роутам.
- Готовые примеры путей: `base: "/<repo>/"` → `https://username.github.io/<repo>/`.

## Стек
- Vite 7, React 19, TypeScript.
- Tailwind CSS 4.

## Быстрый старт
```bash
npm install
npm run dev   # локально на http://localhost:5173
```

## Сборка
```bash
npm run build    # результат в dist/
npm run preview  # прод-предпросмотр
```

## Деплой на GitHub Pages
1) В `vite.config.ts` укажите правильный путь:
```ts
// если репозиторий my-site
base: "/my-site/"
```
- Итоговый адрес будет `https://username.github.io/my-site/`.
- Если используете **кастомный домен**, ставьте `base: "/"` и собирайте заново.

2) Соберите проект:
```bash
npm run build
```

3) Опубликуйте `dist/` в ветку `gh-pages` (один из вариантов):
```bash
git add dist && git commit -m "build"
# быстрая публикация без Actions
git subtree push --prefix dist origin gh-pages
```
   Либо настройте GitHub Actions, которые собирают и выкладывают `dist` в `gh-pages`.

4) В **Settings → Pages** выберите ветку `gh-pages` и каталог `/`.

5) Откройте сайт по адресу `https://username.github.io/<repo>/`.

## Если видите белый экран
- В DevTools → Network посмотрите, не отдают ли ассеты 404 по адресу `/assets/...`.
- Если да — `base` не совпадает с именем репозитория. Исправьте `base`, соберите и снова выложите `dist`.
- Не открывайте `dist/index.html` напрямую как `file://` — поднимите сервер (`npm run preview` или `npx serve dist`).
- Для SPA-роутов можно скопировать `dist/index.html` в `dist/404.html`, чтобы обновление страниц не давало 404 на GitHub Pages.

## Структура
- `src/App.tsx` — основная страница с гидом по деплою.
- `src/index.css` — стили и предустановки Tailwind.
- `vite.config.ts` — настройка Vite (добавьте `base` под свой репозиторий перед сборкой).

## Настройка под себя
- Отредактируйте тексты в `src/App.tsx`.
- Обновите `base` в `vite.config.ts` перед релизом.
- Пересоберите `npm run build` и снова выложите `dist`.

Удачного деплоя! Если что-то пойдёт не так, первым делом проверяйте `base` и 404 на ассеты.