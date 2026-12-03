# nixie

Діти читають слово (або загадку) і обирають картинку, або розвʼязують приклад.
Кожна правильна відповідь відкриває шматочок пазла, під яким схований мультик.
Контент — у Contentful (space «Nixie»): `taskType` → `task` → `readingRiddle` / `mathsRiddle`.

## Стек

Nuxt 4 · Vue 3 `<script setup>` · TypeScript · Tailwind CSS v4 · Contentful GraphQL (на сервері) · Vitest · ESLint

## Запуск

```bash
cp .env.example .env   # Space ID + Content Delivery token (лише читання)
yarn install
yarn dev               # http://localhost:3000
```

```bash
yarn test        # логіка гри
yarn lint        # ESLint (+ yarn lint:fix)
yarn typecheck   # vue-tsc
yarn build       # SSR-збірка (.output) → node .output/server/index.mjs
```

Node 26 LTS (див. `.nvmrc`, `nvm use`); мінімум — 22.22.3 або 24.15.

## Структура

```
app/
  pages/
    index.vue              категорії (Читання, Математика, …)
    [type]/index.vue       завдання категорії
    [type]/[task].vue      гра
  components/
    TaskGame.vue           гра: пазл + раунди + програш/повтор
    CartoonPuzzle.vue      мультик під 4 шматочками пазла
    ReadingRound.vue       слово/загадка + до 8 картинок
    MathsRound.vue         приклад + поле відповіді
    CategoryList.vue, TaskList.vue, BackLink.vue
  composables/useNixieGame.ts   Vue-обгортка над правилами гри
  utils/game.ts            правила гри — чисті функції (тести в tests/)
server/
  utils/contentful.ts      GraphQL-клієнт Contentful (токен лише на сервері)
  api/categories/index.get.ts           GET /api/categories
  api/categories/[type]/tasks.get.ts    GET /api/categories/:type/tasks
  api/tasks/[slug].get.ts               GET /api/tasks/:slug
shared/types/content.ts    типи для сервера й застосунку
```

## Ліцензії картинок

Картинки-відгадки (ассети Contentful з описом «Microsoft Fluent Emoji 3D (MIT)») — [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji), ліцензія MIT, © Microsoft Corporation.
Ассети з описом «Nixie own illustration» — власні SVG-ілюстрації проєкту (слова, яких немає у Fluent Emoji).
