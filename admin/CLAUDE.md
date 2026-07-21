# admin — Vue 3 + Vite SPA

Monorepo package alongside `../demo` (Nuxt 4). Plain Vue 3 SPA, no SSR.

## 技術棧

| 層級 | 技術                                       |
| ---- | ------------------------------------------ |
| 執行環境 | Node.js 24 LTS（`.nvmrc` 鎖定，透過 fnm 自動切換） |
| 套件管理 | pnpm 10.33+（由根目錄 `packageManager` 鎖定，透過 Corepack 自動切換） |
| 框架 | Vue 3.5                                    |
| 建置 | Vite 8（Rolldown）                          |
| 語言 | TypeScript 6                               |
| UI   | Element Plus                               |
| 路由 | vue-router                                 |
| 狀態 | Pinia                                      |
| i18n | vue-i18n                                   |
| 伺服器狀態 | @tanstack/vue-query                  |
| 工具集 | @vueuse/core                             |
| HTTP | axios                                      |
| 數值 | bignumber.js                               |
| 日期 | dayjs                                      |

## 目錄結構

```
admin/
├── src/
│   ├── assets/main.css       # 全域樣式（CSS 變數）
│   ├── i18n/
│   │   ├── index.ts          # createI18n 設定
│   │   └── locales/          # zh-CN（預設）/ en
│   ├── router/index.ts       # vue-router routes
│   ├── views/                # 路由頁面
│   ├── App.vue
│   └── main.ts                # 掛載 Pinia / router / i18n / Element Plus / Vue Query
├── index.html
└── vite.config.ts
```

## 開發指令（於 repo 根目錄執行）

```bash
pnpm dev:admin      # http://localhost:3100
pnpm build:admin
```

或於本目錄內直接跑 `pnpm dev` / `pnpm build` / `pnpm lint`。
