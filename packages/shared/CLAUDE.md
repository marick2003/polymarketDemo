# @polymarket/shared

Workspace-only package (`workspace:*`) consumed across monorepo apps. Ships raw TypeScript
under `src/` — no build step; consumers (Vite, Nuxt) compile it themselves.

## 內容

- `types/market.ts` — `Market` 型別，與 `demo/shared/types/market.ts` 定義相同的市場資料結構
- `utils/format.ts` — `formatPrice` / `formatVolume`，與 `demo/app/utils/format.ts` 相同的格式化邏輯

## 用途

示範 monorepo 跨套件共用型別與工具：`admin` 的市場列表頁 import 這裡的 `Market` 型別與格式化函式，
不需要重複定義。要讓 `demo` 也改用這裡的定義，把 `demo/shared/types/market.ts` 與
`demo/app/utils/format.ts` 的 import 來源換成 `@polymarket/shared` 即可。
