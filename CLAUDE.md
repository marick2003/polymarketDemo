# CLAUDE.md

Guidance for Claude Code (and other AI assistants) working in this repository.

## Repository overview

**PolyMarket Demo** is a Polymarket-inspired decentralized prediction-market
frontend demo. It uses mock data and a simulated wallet (no real chain
connection) to showcase a modern Web3 frontend architecture that can later
be wired up to real smart contracts.

This is a **pnpm workspace monorepo** with three packages:

| Package | Path | Description | Stack |
|---|---|---|---|
| `demo` | `demo/` | Public-facing prediction-market app (market list, trading, portfolio) | Nuxt 4 (SSR) |
| `admin` | `admin/` | Back-office admin SPA (markets/orders/users management) | Vue 3 + Vite (SPA, no SSR) |
| `@polymarket/shared` | `packages/shared/` | Workspace-only shared types/utils, `workspace:*` | Raw TS, no build step |

Each package has its own `CLAUDE.md` with package-specific detail — read it
before working inside that package:
- `demo/CLAUDE.md`
- `admin/CLAUDE.md`
- `packages/shared/CLAUDE.md`

There is currently no backend: `demo` uses in-memory mock composables
(`useMarkets`, `useOrderBook`), and `admin` calls an API client
(`admin/src/api/*.ts`) that expects a backend which may not exist yet —
check before assuming live endpoints work.

## Setup and development

Requirements:
- Node.js: `demo` needs >= 18; `admin` needs Node 24 (`admin/.nvmrc`)
- pnpm >= 10.33, pinned via `packageManager` in root `package.json` and
  applied automatically through Corepack

Install once at the repo root (do not `npm install` inside a package):

```bash
pnpm install
```

Root-level scripts (run from repo root):

```bash
pnpm dev:demo      # Nuxt dev server   -> http://localhost:3000
pnpm dev:admin     # Vite dev server   -> http://localhost:3100
pnpm build:demo    # production build of demo
pnpm build:admin   # production build of admin (vue-tsc -b && vite build)
pnpm lint          # ESLint across all workspace packages (pnpm -r lint)
pnpm format        # Prettier across all workspace packages (pnpm -r format)
```

Equivalently, `cd demo` or `cd admin` and run that package's own `pnpm dev`
/ `pnpm build` / `pnpm lint` / `pnpm lint:fix` / `pnpm format`.

`packages/shared` has no dev/build script — it's consumed directly as
TypeScript source by whichever bundler (Vite/Nuxt) pulls it in.

There are no automated tests in this repo yet (Vitest is on the roadmap,
not implemented). Do not assume `pnpm test` exists.

## Code style and conventions

- **TypeScript strict mode** everywhere (`demo/nuxt.config.ts` sets
  `typescript.strict: true`; `admin` uses TS 6 in strict mode too).
- **Prettier**: no semicolons, single quotes, trailing commas everywhere,
  100-char print width, 2-space indent (`demo/.prettierrc`,
  `admin/.prettierrc`). Always run `pnpm format`/`pnpm lint:fix` rather than
  hand-formatting.
- **ESLint**: flat config (`eslint.config.mjs`) built on
  `@nuxt/eslint`/`@vue/eslint-config-typescript` + `eslint-plugin-vue` +
  `eslint-plugin-prettier`. `vue/multi-word-component-names` is disabled in
  both packages (single-word component names like `App.vue` are fine).
- **Components**: PascalCase filenames (`MarketInfoCard.vue`,
  `MarketsTable.vue`). Props via `defineProps<T>()` (typed, not runtime
  validators).
- **Composables**: `use`-prefixed, single responsibility
  (`useMarkets`, `useOrderBook`, `useAuthStore`-style stores).
- **State**: Pinia, using the setup-store style (`defineStore('id', () =>
  {...})`) as in `demo/app/stores/wallet.ts` and `admin/src/stores/auth.ts`,
  not the options-store style.
- **Styling**: Tailwind CSS v4 utility-first in `demo`; Element Plus +
  hand-written CSS variables in `admin`. Avoid scoped styles that leak
  globally; prefer utilities/tokens over new one-off colors.
- **Async data**: in `demo`, use Nuxt's `useAsyncData`/`useFetch` — do not
  `await` directly in `<script setup>`. In `admin`, server state goes
  through `@tanstack/vue-query`.
- **i18n**: never hardcode user-facing strings. Use `const { t } =
  useI18n()` and translation keys namespaced as `namespace.key` (e.g.
  `market.buy_yes`, `menu.dashboard`). Default locale is `zh-CN`
  (simplified Chinese); English lives under an `/en` prefix in `demo`
  (`prefix_except_default` i18n strategy) and as a plain locale switch in
  `admin`. Add new strings to **both** `zh-CN.json` and `en.json` locale
  files, in every package touched.

## Shared package usage

`@polymarket/shared` (`packages/shared/`) exists to demonstrate cross-package
type/util reuse in the monorepo: `Market` type and `formatPrice`/
`formatVolume`. `admin` already imports from it. `demo` currently has its
own parallel copies (`demo/shared/types/market.ts`,
`demo/app/utils/format.ts`) — if you need to change market typing or price
formatting, check whether the change should go in `packages/shared` and be
consumed by both `demo` and `admin`, or whether it's intentionally local to
one package. Prefer consolidating into `@polymarket/shared` over
duplicating logic when touching both packages.

## Design tokens

Shared dark trading-UI theme (see `demo/app/assets/main.css` and the CSS
variables list in `demo/CLAUDE.md`):

| Token | Hex | Use |
|---|---|---|
| `--color-bg` | `#0d0e12` | Page background |
| `--color-surface` | `#16181f` | Card/panel background |
| `--color-border` | `#2a2d3a` | Borders |
| `--color-primary` | `#6c63ff` | Primary/indigo accent |
| `--color-yes` | `#22c55e` | YES / positive |
| `--color-no` | `#ef4444` | NO / negative |

Reuse these rather than introducing new colors for the same semantic roles.

## Git workflow (see `CONTRIBUTING.md` for full detail)

- `main` is production; never commit directly to it.
- Branch naming: `feature/<name>`, `bugfix/<name>` / `hotfix/<name>`.
- Commit messages follow **Conventional Commits**:
  `type(scope): subject` — types: `feat`, `fix`, `docs`, `style`,
  `refactor`, `perf`, `test`, `chore`.
- Run lint/format before committing (no Husky/lint-staged hook is wired up
  yet, so this is manual today).
- PRs target `main`, need at least one approval, and should stay reasonably
  small (roughly 300–500 changed lines).
- Never commit secrets/`.env` files.

## Things that are intentionally mocked / not yet real

These are known, not bugs — don't "fix" them without being asked:
- Wallet connection (`demo/app/stores/wallet.ts`) generates a random fake
  address/balance instead of using wagmi/viem.
- Market data (`useMarkets`) and the order book (`useOrderBook`, refreshing
  every 2s) are in-memory mocks, not a real backend/WebSocket feed.
- No test suite, no CI/CD, no Husky/commitlint hooks yet — all on the
  roadmap in `README.md`.

## Miscellaneous

- `pdf_content.txt` at the repo root is extracted text from an external
  planning document (前端開案技術規劃文件 v1.3) kept for reference — not
  source code, don't edit it as such.
- `.claude/settings.local.json` holds locally-approved tool permissions for
  this repo; it's environment-specific, not a coding convention.
