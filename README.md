# PolyMarket Demo

> 基於區塊鏈的去中心化預測市場前端展示應用

[![Nuxt](https://img.shields.io/badge/Nuxt-4.x-00DC82?logo=nuxt.js)](https://nuxt.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38BDF8?logo=tailwindcss)](https://tailwindcss.com)
[![Pinia](https://img.shields.io/badge/Pinia-3.x-F7D336?logo=pinia)](https://pinia.vuejs.org)

---

## 專案簡介

PolyMarket Demo 是一個去中心化預測市場（Prediction Market）前端展示應用，靈感來自 [Polymarket](https://polymarket.com)。使用者可以瀏覽各類事件市場，進行 YES/NO 倉位交易，並追蹤個人投資組合。

本專案為概念展示（Demo），採用模擬數據與錢包狀態，展示現代 Web3 前端架構的最佳實踐，後續可無縫接入真實智能合約。

---

## 功能特色

- **市場瀏覽** — 依類別（加密貨幣、經濟、政治、科技）篩選與搜尋市場
- **市場詳情** — 30 天價格走勢圖表、即時訂單簿（每 2 秒更新）
- **交易面板** — YES/NO 倉位切換、USDC 金額輸入、潛在獲利預估
- **投資組合** — 持倉總覽、未實現損益（P&L）追蹤
- **錢包整合** — 模擬錢包連接（可替換為 wagmi v3 + viem v2）
- **多語系** — 繁體中文 / 英文介面切換（@nuxtjs/i18n）
- **深色主題** — 專為交易介面設計的深色 UI

---

## 技術棧

| 層次 | 技術 | 說明 |
|------|------|------|
| 框架 | [Nuxt 4](https://nuxt.com) | Vue 全端框架，SSR + 檔案路由 |
| 語言 | TypeScript 5.8 | 全專案強型別 |
| 樣式 | Tailwind CSS 4 | Utility-first CSS |
| 狀態管理 | Pinia 3 | Vue 官方推薦狀態管理 |
| 圖表 | ECharts + vue-echarts | 價格歷史視覺化 |
| 多語系 | @nuxtjs/i18n 9 | 中英文切換 |
| 程式碼品質 | ESLint 10 + Prettier 3 | 統一風格規範 |

---

## 快速開始

本 repo 為 **pnpm workspace monorepo**，目前包含兩個套件：

| 套件 | 說明 | 技術 |
|------|------|------|
| [`demo/`](demo/CLAUDE.md) | 主應用（市場列表 / 交易 / 投資組合） | Nuxt 4 |
| [`admin/`](admin/CLAUDE.md) | 後台管理 SPA | Vue 3 + Vite + Element Plus |

### 前置需求

- Node.js（`demo` >= 18；`admin` 需 24，見 `admin/.nvmrc`）
- pnpm >= 10.33（由根目錄 `package.json` 的 `packageManager` 鎖定，透過 Corepack 自動切換）

### 安裝與啟動

```bash
# 於 repo 根目錄安裝所有套件的依賴
pnpm install

# 啟動 demo（Nuxt，http://localhost:3000）
pnpm dev:demo

# 啟動 admin（Vite，http://localhost:3100）
pnpm dev:admin
```

也可以 `cd demo` 或 `cd admin` 後直接執行該套件的 `pnpm dev`。

### 其他指令

```bash
pnpm build:demo     # 建置 demo 生產版本
pnpm build:admin    # 建置 admin 生產版本
pnpm lint           # 對所有套件執行 ESLint
pnpm format         # 對所有套件執行 Prettier
```

---

## 專案結構

```
polymarketDemo/
├── demo/                        # 主應用程式（Nuxt 4）
│   ├── app/                     # Nuxt 4 應用目錄
│   │   ├── composables/
│   │   │   ├── useMarkets.ts    # 市場模擬數據
│   │   │   └── useOrderBook.ts  # 即時訂單簿模擬
│   │   ├── i18n/locales/
│   │   │   ├── zh-CN.json       # 中文翻譯
│   │   │   └── en.json          # 英文翻譯
│   │   ├── layouts/
│   │   │   └── default.vue      # 全局版面（導覽列 + 頁尾）
│   │   ├── pages/
│   │   │   ├── index.vue        # 市場列表頁
│   │   │   ├── portfolio.vue    # 投資組合頁
│   │   │   └── markets/[id].vue # 市場詳情頁
│   │   ├── stores/
│   │   │   └── wallet.ts        # 錢包狀態（Pinia）
│   │   └── utils/
│   │       └── format.ts        # 價格、金額、地址格式化工具
│   ├── shared/types/
│   │   └── market.ts            # 共用型別定義
│   ├── nuxt.config.ts           # Nuxt 設定
│   └── package.json
├── admin/                       # 後台管理 SPA（Vue 3 + Vite + Element Plus）
│   ├── src/
│   │   ├── i18n/                # vue-i18n 設定與語系檔
│   │   ├── router/               # vue-router 路由
│   │   ├── views/                # 路由頁面
│   │   └── main.ts
│   ├── vite.config.ts
│   └── package.json
├── pnpm-workspace.yaml           # monorepo workspace 定義
├── package.json                  # workspace 根指令
└── README.md
```

---

## 頁面說明

### 首頁 `/`
展示所有預測市場，包含總交易量統計、類別篩選器與搜尋功能。每張市場卡片顯示 YES/NO 當前價格及視覺化比例條。

### 市場詳情 `/markets/[id]`
- **價格走勢圖**：30 天模擬歷史數據（綠色 YES / 紅色 NO）
- **訂單簿**：即時買賣單（每 2 秒刷新）
- **交易面板**：輸入 USDC 金額，選擇方向，查看預估份額與潛在獲利

### 投資組合 `/portfolio`
需連接錢包。顯示持倉列表、平均進場價、當前價及損益。

---

## 設計規範

| 設計代碼 | 說明 |
|----------|------|
| `#0d0e12` | 頁面背景色 |
| `#16181f` | 卡片背景色 |
| `#6c63ff` | 主色調（Indigo） |
| `#22c55e` | YES 顏色（綠） |
| `#ef4444` | NO 顏色（紅） |
| `#2a2d3a` | 邊框顏色 |

---

## 路線圖

- [ ] 接入 wagmi v3 + viem v2 真實錢包連接
- [ ] 串接後端 REST API 取得真實市場數據
- [ ] WebSocket 即時訂單簿連線
- [ ] 單元測試（Vitest）
- [ ] Husky + commitlint Git Hooks
- [ ] CI/CD 自動部署流程

---

## 授權

MIT License
