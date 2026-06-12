# PolyDemo — Prediction Market DApp

類 Polymarket 的去中心化預測市場前端示範專案，基於文件 `前端開案技術規劃文件 v1.3`。

## 技術棧

| 層級 | 技術                               | 版本                       |
| ---- | ---------------------------------- | -------------------------- |
| 框架 | Nuxt                               | 4.x                        |
| 語言 | TypeScript                         | strict mode                |
| 樣式 | Tailwind CSS                       | v4 (via @tailwindcss/vite) |
| 狀態 | Pinia                              | v3                         |
| 圖表 | ECharts + vue-echarts              | v5/v7                      |
| i18n | @nuxtjs/i18n                       | v9                         |
| Web3 | 模擬 wagmi/viem（demo 無真實鏈接） | —                          |

## 目錄結構（Nuxt 4 規範）

```
demo/
├── app/                        # 所有應用程式碼（Nuxt 4 新結構）
│   ├── assets/main.css         # Tailwind + CSS 變數
│   ├── components/shared/      # 跨頁共用元件
│   ├── composables/
│   │   ├── useMarkets.ts       # 市場資料（mock）
│   │   └── useOrderBook.ts     # Order Book 模擬（每 2s 推送）
│   ├── layouts/default.vue     # Navbar + Footer
│   ├── pages/
│   │   ├── index.vue           # 市場列表頁
│   │   ├── portfolio.vue       # 持倉頁
│   │   └── markets/[id].vue    # 市場詳情 + 交易面板
│   ├── stores/wallet.ts        # Pinia wallet store
│   ├── utils/format.ts         # formatPrice / formatVolume
│   └── i18n/locales/
│       ├── zh-CN.json          # 預設語系（簡體中文）
│       └── en.json             # 英文
├── shared/types/market.ts      # 前後端共用型別
├── nuxt.config.ts              # Nuxt 設定（根目錄）
└── CLAUDE.md                   # 本文件
```

## 開發指令

```bash
npm run dev      # 啟動開發伺服器 http://localhost:3000
npm run build    # 生產建置
npm run preview  # 預覽生產版本
```

## i18n 規範

- 預設語系：`zh-CN`（無 URL prefix）
- 英文：`/en/...` prefix
- 所有元件內禁止硬寫中文字串，一律用 `const { t } = useI18n()`
- 翻譯 key 結構：`namespace.key`（如 `market.buy_yes`）

## 元件規範

- 命名：PascalCase（`MarketCard.vue`、`TradePanel.vue`）
- Props 必須用 `defineProps<T>()`
- Composable 以 `use` 開頭，單一職責
- 樣式優先 Tailwind，禁用 scoped 全域污染
- 非同步資料用 `useAsyncData` / `useFetch`，禁止在 setup 直接 await

## CSS 設計 Token

```css
--color-bg: #0d0e12 /* 頁面背景 */ --color-surface: #16181f /* 卡片/面板背景 */
  --color-border: #2a2d3a /* 邊框 */ --color-primary: #6c63ff /* 主色（按鈕、badge） */
  --color-yes: #22c55e /* YES 綠 */ --color-no: #ef4444 /* NO 紅 */;
```

## 待擴充（依文件規劃）

- [ ] 接入真實 wagmi v3 + viem v2（MetaMask / WalletConnect）
- [ ] 替換 mock 資料為後端 REST API（`server/api/` BFF 層）
- [ ] WebSocket 真實連線（Order Book / 即時報價）
- [ ] Vitest 單元測試（composables、utils、store）
- [ ] ESLint flat config + Husky + commitlint
- [ ] Jenkins CI/CD pipeline
