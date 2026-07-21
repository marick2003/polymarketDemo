<script setup lang="ts">
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, MarkPointComponent } from 'echarts/components'

use([CanvasRenderer, LineChart, GridComponent, TooltipComponent, MarkPointComponent])

const VChart = defineAsyncComponent(() => import('vue-echarts'))

const { t } = useI18n()
const router = useRouter()

// ── Active top tab ────────────────────────
type TopTab = 'market' | 'about'
const topTab = ref<TopTab>('market')

// ── Order book tab ────────────────────────
const obSide = ref<'YES' | 'NO'>('YES')

// ── Position tab ──────────────────────────
type PosTab = 'position' | 'orders' | 'history'
const posTab = ref<PosTab>('position')

// ── Mock market data ──────────────────────
const market = {
  id: 'demo',
  title: '连码-三全中 01,09,17',
  category: '六合彩',
  yesPrice: 0.007,
  noPrice: 0.994,
  volume: 134921,
  liquidity: 50000,
  endDate: '2026-12-31',
  resolved: false,
}

// Deadline = 6h 18m 47s from now
const deadline = Date.now() + 6 * 3600000 + 18 * 60000 + 47000

// ── Mock pending orders ───────────────────
interface PendingOrder {
  id: number
  action: 'BUY' | 'SELL'
  side: 'YES' | 'NO'
  filled: number
  total: number
  price: number
  amount: number
}
const pendingOrders = ref<PendingOrder[]>([
  {
    id: 1,
    action: 'BUY',
    side: 'YES',
    filled: 0,
    total: 5,
    price: 5,
    amount: 0.25,
  },
  {
    id: 2,
    action: 'BUY',
    side: 'YES',
    filled: 0,
    total: 5,
    price: 5,
    amount: 0.25,
  },
])
function cancelOrder(id: number) {
  pendingOrders.value = pendingOrders.value.filter((o) => o.id !== id)
}
function cancelAllOrders() {
  pendingOrders.value = []
}

// ── Mock trade history ────────────────────
interface TradeRecord {
  id: number
  action: 'BUY' | 'SELL'
  side: 'YES' | 'NO'
  shares: number
  price: number
  amount: number
  date: string
  status: 'filled' | 'cancelled'
}
const tradeHistory: TradeRecord[] = [
  {
    id: 1,
    action: 'BUY',
    side: 'YES',
    shares: 3.2,
    price: 12,
    amount: 0.38,
    date: '06/30 14:32',
    status: 'filled',
  },
  {
    id: 2,
    action: 'SELL',
    side: 'NO',
    shares: 5.0,
    price: 89,
    amount: 4.45,
    date: '06/29 09:15',
    status: 'filled',
  },
  {
    id: 3,
    action: 'BUY',
    side: 'YES',
    shares: 2.0,
    price: 8,
    amount: 0.16,
    date: '06/28 16:40',
    status: 'cancelled',
  },
]

// ── Mock position ─────────────────────────
const position = {
  side: 'YES' as const,
  shares: 1.59,
  avgPrice: 63,
  latestPrice: 0.97,
  value: -0.03,
  valuePct: -3.17,
}

// ── Trade state ───────────────────────────
const txState = ref<'idle' | 'pending' | 'confirmed'>('idle')

function handleAction() {
  txState.value = 'pending'
  setTimeout(() => {
    txState.value = 'confirmed'
  }, 1800)
  setTimeout(() => {
    txState.value = 'idle'
  }, 4000)
}

// ── Chart ─────────────────────────────────
function genTicks(count = 30) {
  const result: { time: string; val: number }[] = []
  let p = 0.3
  for (let i = count; i >= 0; i--) {
    const ts = new Date(Date.now() - i * 30000)
    const hh = String(ts.getHours()).padStart(2, '0')
    const mm = String(ts.getMinutes()).padStart(2, '0')
    const ss = String(ts.getSeconds()).padStart(2, '0')
    p = Math.max(0.2, Math.min(0.68, p + (Math.random() - 0.47) * 0.03))
    result.push({ time: `${hh}:${mm}:${ss}`, val: +(p * 100).toFixed(1) })
  }
  return result
}
const ticks = ref(genTicks())
type TimeRange = '1H' | '6H' | '1D' | 'MAX'
const activeRange = ref<TimeRange>('MAX')
const ranges: TimeRange[] = ['1H', '6H', '1D', 'MAX']

const chartOption = computed(() => {
  const times = ticks.value.map((t) => t.time)
  const vals = ticks.value.map((t) => t.val)
  const lastVal = vals[vals.length - 1]
  return {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#fff',
      borderColor: '#e8e8e8',
      textStyle: { color: '#1a1a1a', fontSize: 12 },
      formatter: (p: { value: number }[]) => `${p[0].value}%`,
    },
    grid: { left: 0, right: 46, top: 10, bottom: 28, containLabel: false },
    xAxis: {
      type: 'category',
      data: times,
      boundaryGap: false,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { show: false },
      axisLabel: {
        color: '#bbbbbb',
        fontSize: 10,
        showMinLabel: true,
        showMaxLabel: true,
        interval: Math.floor(times.length / 2),
      },
    },
    yAxis: {
      type: 'value',
      position: 'right',
      min: 20,
      max: 70,
      interval: 10,
      axisLabel: { color: '#bbbbbb', fontSize: 10, formatter: (v: number) => `${v}%` },
      splitLine: { lineStyle: { color: '#f0f0f0' } },
      axisLine: { show: false },
      axisTick: { show: false },
    },
    series: [
      {
        type: 'line',
        data: vals,
        smooth: true,
        showSymbol: false,
        lineStyle: { color: '#4a9eff', width: 2 },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(74,158,255,0.15)' },
              { offset: 1, color: 'rgba(74,158,255,0)' },
            ],
          },
        },
        markPoint: {
          symbol: 'circle',
          symbolSize: 8,
          data: [
            {
              coord: [times.length - 1, lastVal],
              itemStyle: { color: '#4a9eff', borderColor: '#fff', borderWidth: 2 },
            },
          ],
        },
      },
    ],
  }
})

// ── Order book ────────────────────────────
interface OrderRow {
  price: number
  shares: number
  total: number
  isOwn?: boolean
}

const asks = ref<OrderRow[]>([
  { price: 16, shares: 2621.2, total: 865.03, isOwn: true },
  { price: 17, shares: 2783.2, total: 1963.2 },
  { price: 18, shares: 5597.9, total: 3606.37 },
  { price: 19, shares: 4554.1, total: 5903.45 },
])
const bids = ref<OrderRow[]>([
  { price: 12, shares: 2645.33, total: 28610.93 },
  { price: 13, shares: 26447.0, total: 27965.87 },
  { price: 14, shares: 47358.6, total: 19908.77 },
  { price: 15, shares: 18664.6, total: 5972.68, isOwn: true },
])

const obExpanded = ref(true)
const spread = computed(
  () => (asks.value[0]?.price ?? 0) - (bids.value[bids.value.length - 1]?.price ?? 0),
)
const lastTrade = computed(() => asks.value[0]?.price ?? 0)
const maxTotal = computed(() =>
  Math.max(...asks.value.map((r) => r.total), ...bids.value.map((r) => r.total)),
)
function depthPct(total: number) {
  return `${((total / maxTotal.value) * 100).toFixed(1)}%`
}
function fmtShares(n: number) {
  return n.toLocaleString('en', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
}
function fmtTotal(n: number) {
  return `$${n.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

if (import.meta.client) {
  setInterval(() => {
    asks.value = asks.value.map((r) => ({
      ...r,
      shares: +(r.shares + (Math.random() - 0.5) * 200).toFixed(1),
    }))
    bids.value = bids.value.map((r) => ({
      ...r,
      shares: +(r.shares + (Math.random() - 0.5) * 500).toFixed(1),
    }))
  }, 2000)
}

useHead({ title: `市場詳情 Demo · PolyDemo` })
</script>

<template>
  <div class="min-h-screen" style="background: #f0f0f5">
    <div
      class="min-w-[480px] mx-auto bg-white min-h-screen flex flex-col"
      style="box-shadow: 0 0 40px rgba(0, 0, 0, 0.08)"
    >
      <!-- ══ PageHeader ══════════════════════════════ -->
      <div
        class="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100 sticky top-0 z-20"
      >
        <button
          class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          @click="router.back()"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1a1a1a"
            stroke-width="2.5"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <div class="flex items-center gap-2">
          <button
            class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#555"
              stroke-width="2"
            >
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
          </button>
          <button
            class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#555"
              stroke-width="2"
            >
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          </button>
        </div>
      </div>

      <!-- ══ MarketInfoCard ══════════════════════════ -->
      <div class="flex items-center gap-3 px-4 py-3">
        <div
          class="rounded-xl flex-shrink-0 flex items-center justify-center text-xl"
          style="background: linear-gradient(135deg, #e8f4ff, #cce0ff); border: 1px solid #d0e8ff"
        >
          🎯
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-[11px] text-gray-400 mb-0.5">{{ market.category }}</p>
          <h1 class="!text-[15px] font-bold text-gray-900 leading-snug">{{ market.title }}</h1>
        </div>
        <!-- CountdownTimer -->
        <div class="flex-shrink-0 text-right">
          <CountdownTimer :deadline="deadline" />
        </div>
      </div>

      <!-- ══ ProbabilityBadge ════════════════════════ -->
      <div class="flex items-center justify-between px-4 pb-2">
        <div class="flex items-center gap-1.5">
          <span class="text-[15px] font-bold" style="color: #007aff">
            {{ t('market.yes_label') }} &lt;1% {{ t('market.probability') }}
          </span>
          <span class="text-sm font-semibold" style="color: #00b94a">↑3%</span>
        </div>
        <div class="flex items-center gap-1 text-xs text-gray-400">
          <span
            class="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-[10px] font-bold"
            >W</span
          >
          <span class="font-medium">PickYesNo</span>
        </div>
      </div>

      <!-- ══ PriceChart ══════════════════════════════ -->
      <ClientOnly>
        <VChart :option="chartOption" style="height: 180px; width: 100%" autoresize />
      </ClientOnly>

      <!-- Chart toolbar -->
      <div class="flex items-center justify-between px-4 pb-3">
        <span class="text-sm font-semibold text-gray-700">$134,921</span>
        <div class="flex items-center gap-0.5">
          <button
            v-for="r in ranges"
            :key="r"
            :class="[
              'px-2 py-0.5 text-xs rounded transition-colors font-medium',
              activeRange === r ? 'text-gray-900 font-bold' : 'text-gray-400',
            ]"
            @click="activeRange = r"
          >
            {{ r }}
          </button>
          <button
            class="ml-1 w-7 h-7 flex items-center justify-center text-gray-400 rounded hover:bg-gray-100"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <polyline points="16 3 21 3 21 8" />
              <line x1="4" y1="20" x2="21" y2="3" />
              <polyline points="21 16 21 21 16 21" />
              <line x1="15" y1="15" x2="21" y2="21" />
            </svg>
          </button>
          <button
            class="w-7 h-7 flex items-center justify-center text-gray-400 rounded hover:bg-gray-100"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="12" cy="12" r="3" />
              <path
                d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- ══ Top Tabs (市場 | 關於) ════════════════ -->
      <div class="flex border-b border-gray-200">
        <button
          v-for="tab in ['market', 'about'] as TopTab[]"
          :key="tab"
          :class="[
            'flex-1 py-3 text-sm font-semibold transition-colors',
            topTab === tab ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-400',
          ]"
          @click="topTab = tab"
        >
          {{ tab === 'market' ? t('market.market_tab') : t('market.about_tab') }}
        </button>
      </div>

      <!-- ══ Market Tab ════════════════════════════ -->
      <template v-if="topTab === 'market'">
        <!-- ── OrderBookSection ───────────────────── -->
        <div class="bg-white mt-2">
          <!-- Header -->
          <button
            class="w-full flex items-center justify-between px-4 py-3"
            @click="obExpanded = !obExpanded"
          >
            <span class="text-[15px] font-bold text-gray-900">{{
              t('market.order_book_title')
            }}</span>
            <svg
              :class="[
                'w-4 h-4 text-gray-400 transition-transform',
                obExpanded ? '' : 'rotate-180',
              ]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <polyline points="18 15 12 9 6 15" />
            </svg>
          </button>

          <template v-if="obExpanded">
            <!-- YES / NO tabs + icons -->
            <div class="flex items-center px-4 pb-2">
              <div class="flex flex-1 gap-4">
                <button
                  v-for="side in ['YES', 'NO'] as ('YES' | 'NO')[]"
                  :key="side"
                  :class="[
                    'text-sm font-semibold pb-1 border-b-2 transition-colors',
                    obSide === side
                      ? 'border-gray-900 text-gray-900'
                      : 'border-transparent text-gray-400',
                  ]"
                  @click="obSide = side"
                >
                  {{ side === 'YES' ? t('market.yes_label') : t('market.no_label') }}
                </button>
              </div>
              <div class="flex items-center gap-2 text-gray-400">
                <span class="text-base cursor-pointer">🎁</span>
                <button class="text-gray-400 hover:text-gray-600">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <polyline points="23 4 23 10 17 10" />
                    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                  </svg>
                </button>
              </div>
            </div>

            <!-- Table header -->
            <div
              class="grid grid-cols-[40%_20%_20%_20%] px-4 py-1.5 text-xs text-gray-400 border-b border-gray-100"
            >
              <span>{{ t('market.depth') }}</span>
              <span class="text-center">{{ t('market.price') }}</span>
              <span class="text-center">{{ t('market.shares_unit') }}</span>
              <span class="text-right">{{ t('market.settlement_amount') }}</span>
            </div>

            <!-- ASK rows -->
            <div
              v-for="(row, i) in asks"
              :key="`ask-${i}`"
              class="grid grid-cols-[40%_20%_20%_20%] items-center h-9"
            >
              <div class="relative w-full h-full overflow-hidden flex items-center justify-start">
                <div 
                  class="relative left-0 top-0 h-full"
                  :style="{ width: depthPct(row.total), background: 'rgba(255, 223, 213, 1)' }"
                />
                <span
                  v-if="row.isOwn"
                  class="relative z-10 text-[9px] font-semibold p-0.5 rounded"
                  style="color: #fff; background: #F74E27; left: -5px;"
                >
                  {{ t('market.pending_sell') }}
                </span>
              </div>
              <div class="relative z-10 flex items-center justify-start pl-2">
                <span class="w-5 shrink-0 flex justify-center">
                  <span
                    v-if="row.isOwn"
                    class="text-[10px] px-0.5 py-0.5 rounded"
                    style="background: #fff0f0; color: #ff4444"
                  >
                    ⏱
                  </span>
                </span>
                <span class="text-sm font-semibold" style="color: #ff4444">{{ row.price }}¢</span>
              </div>
              <div class="relative z-10 text-center text-sm text-gray-700">
                {{ fmtShares(row.shares) }}
              </div>
              <div class="relative z-10 text-right text-sm text-gray-700 px-1">
                {{ fmtTotal(row.total) }}
              </div>
            </div>

            <!-- Spread bar -->
            <div
              class="flex justify-between px-4 py-2 text-xs text-gray-500"
              style="
                background: #fafafa;
                border-top: 1px solid #f0f0f0;
                border-bottom: 1px solid #f0f0f0;
              "
            >
              <span>{{ t('market.spread') }}：{{ spread }}¢</span>
              <span>{{ t('market.last_trade') }}：{{ lastTrade }}¢</span>
            </div>

            <!-- BID rows -->
            <div
              v-for="(row, i) in bids"
              :key="`bid-${i}`"
              class="grid grid-cols-[40%_20%_20%_20%] items-center h-9"
            >
              <div class="relative w-full h-full overflow-hidden flex items-center justify-start">
                <div
                  class="relative left-0 top-0 h-full "
                  :style="{ width: depthPct(row.total), background: 'rgba(197, 242, 237, 1)' }"
                />
                <span
                  v-if="row.isOwn"
                  class="relative z-10 text-[9px] font-semibold p-0.5 rounded"
                  style="color: #fff; background: #00b94a; left: -5px;"
                >
                  {{ t('market.pending_buy') }}
                </span>
              </div>
              <div class="relative z-10 flex items-center justify-start pl-2">
                <span class="w-5 shrink-0 flex justify-center">
                  <span
                    v-if="row.isOwn"
                    class="text-[10px] px-0.5 py-0.5 rounded"
                    style="background: #f0fff5; color: #00b94a"
                  >
                    ⏱
                  </span>
                </span>
                <span class="text-sm font-semibold" style="color: #00b94a">{{ row.price }}¢</span>
              </div>
              <div class="relative z-10 text-center text-sm text-gray-700">
                {{ fmtShares(row.shares) }}
              </div>
              <div class="relative z-10 text-right text-sm text-gray-700 px-1">
                {{ fmtTotal(row.total) }}
              </div>
            </div>
          </template>
        </div>

        <!-- Divider -->
        <div class="h-2 bg-gray-50" />

        <!-- ── PositionTabs ────────────────────────── -->
        <div class="bg-white">
          <div class="flex gap-2 px-4 py-3 justify-center items-center">
            <button
              v-for="tab in ['position', 'orders', 'history'] as PosTab[]"
              :key="tab"
              :class="[
                'w-26.5 h-9 rounded-3xl py-2.5 px-3.5 text-sm font-semibold transition-colors',
                posTab === tab ? 'text-white' : 'text-gray-600',
              ]"
              :style="posTab === tab ? 'background:#111827' : 'background:#F3F4F6'"
              @click="posTab = tab"
            >
              {{
                tab === 'position'
                  ? t('market.position_tab')
                  : tab === 'orders'
                    ? t('market.pending_orders_tab')
                    : t('market.history_tab')
              }}
            </button>
          </div>

          <!-- ── PositionPanel ───────────────────── -->
          <template v-if="posTab === 'position'">
            <div class="px-4 pt-3 pb-4">
              <div class="flex items-center gap-2 mb-3">
                <span
                  class="text-xs font-bold px-2 py-0.5 rounded"
                  style="background: #e8f4ff; color: #007aff"
                >
                  {{ t('market.yes_label') }}
                </span>
                <span class="text-sm text-gray-700 font-medium">
                  {{ position.shares.toFixed(2) }} {{ t('market.shares_unit') }}
                </span>
              </div>
              <div class="grid grid-cols-3 gap-2 text-center">
                <div>
                  <div class="text-xs text-gray-400 mb-0.5">{{ t('market.avg_price') }}</div>
                  <div class="text-[15px] font-bold text-gray-900">{{ position.avgPrice }}¢</div>
                </div>
                <div>
                  <div class="text-xs text-gray-400 mb-0.5">{{ t('market.latest_price') }}</div>
                  <div class="text-[15px] font-bold text-gray-900">
                    ${{ position.latestPrice.toFixed(2) }}
                  </div>
                </div>
                <div>
                  <div class="text-xs text-gray-400 mb-0.5">{{ t('market.position_value') }}</div>
                  <span class="font-medium text-sm" style="color: #ff4444">
                    ${{ position.value.toFixed(2) }} ({{ position.valuePct.toFixed(2) }}%)
                  </span>
                </div>
              </div>
            </div>

            <div class="h-px bg-gray-100 mx-4" />

            <!-- TX feedback -->
            <div
              v-if="txState !== 'idle'"
              class="mx-4 mt-3 rounded-xl px-4 py-2.5 text-sm text-center font-medium"
              :style="
                txState === 'confirmed'
                  ? 'background:#f0fff5;color:#00b94a;'
                  : 'background:#fffbeb;color:#f59e0b;'
              "
            >
              {{ txState === 'pending' ? '⏳ 交易處理中...' : '✅ 交易確認！' }}
            </div>

            <!-- ── TradeActionBar ─────────────────── -->
            <div class="px-4 pt-3 pb-3">
              <button
                class="w-full py-4 rounded-xl text-white font-bold text-base tracking-wide transition-opacity"
                style="background: #007aff"
                :disabled="txState === 'pending'"
                :style="
                  txState === 'pending' ? 'opacity:0.6;background:#007aff;' : 'background:#007aff;'
                "
                @click="handleAction"
              >
                {{ txState === 'pending' ? '處理中...' : t('market.sell') }}
              </button>
            </div>

            <!-- TradeSummaryRow -->
            <div class="flex items-center justify-between px-4 pb-3 text-sm">
              <div>
                <span class="text-gray-400">{{ t('market.settlement_amount') }}</span>
                <span class="ml-1 font-semibold text-gray-900">$1.00</span>
              </div>
              <div>
                <span class="text-gray-400">{{ t('market.expected_profit') }}</span>
                <span class="ml-1 font-bold" style="color: #00b94a">$1.59</span>
              </div>
            </div>

            <!-- QuickQuoteBar -->
            <div class="flex gap-3 px-4 pb-5">
              <button
                class="flex-1 py-2.5 rounded-full text-sm font-semibold border border-gray-200 transition-colors hover:bg-blue-50"
                style="background: #f5f5f5; color: #007aff"
              >
                {{ t('market.yes_label') }} 0.7¢
              </button>
              <button
                class="flex-1 py-2.5 rounded-full text-sm font-semibold border border-gray-200 transition-colors hover:bg-orange-50"
                style="background: #f5f5f5; color: #f97316"
              >
                {{ t('market.no_label') }} 99.4¢
              </button>
            </div>
          </template>

          <!-- ── Orders Tab ─────────────────────── -->
          <template v-else-if="posTab === 'orders'">
            <!-- Section header -->
            <div class="flex items-center justify-between px-4 py-3">
              <span class="text-sm font-semibold text-gray-900">
                {{ t('market.unfilled_orders') }}
              </span>
              <button
                v-if="pendingOrders.length > 0"
                class="text-sm font-semibold"
                style="color: #ff4444"
                @click="cancelAllOrders"
              >
                {{ t('market.cancel_all') }}
              </button>
            </div>

            <!-- Order list -->
            <template v-if="pendingOrders.length > 0">
              <div
                v-for="order in pendingOrders"
                :key="order.id"
                class="mx-4 mb-3 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3"
              >
                <div class="flex items-start justify-between">
                  <!-- Left: action badge + side chip -->
                  <div class="flex items-center gap-2">
                    <span
                      class="rounded px-2 py-0.5 text-xs font-bold text-white"
                      :style="order.action === 'BUY' ? 'background:#00b94a' : 'background:#ff4444'"
                    >
                      {{
                        order.action === 'BUY' ? t('market.buy_action') : t('market.sell_action')
                      }}
                    </span>
                    <span
                      class="rounded px-2 py-0.5 text-xs font-semibold"
                      :style="
                        order.side === 'YES'
                          ? 'background:#e8f4ff; color:#007aff'
                          : 'background:#fff0f0; color:#ff4444'
                      "
                    >
                      {{ order.side === 'YES' ? t('market.yes_label') : t('market.no_label') }}
                    </span>
                  </div>
                  <!-- Right: fill ratio + cancel -->
                  <div class="flex items-center gap-3">
                    <span class="text-sm font-semibold text-gray-700">
                      {{ order.filled }}/{{ order.total }}
                    </span>
                    <button
                      class="flex h-6 w-6 items-center justify-center rounded-full text-gray-400 hover:bg-gray-200"
                      @click="cancelOrder(order.id)"
                    >
                      ×
                    </button>
                  </div>
                </div>
                <!-- Price row -->
                <div class="mt-2 flex items-center justify-between text-xs text-gray-500">
                  <span class="font-medium text-gray-800">
                    {{ order.price }}¢ · ${{ order.amount.toFixed(2) }}
                  </span>
                  <span>{{ t('market.until_cancel') }}</span>
                </div>
              </div>
            </template>
            <div v-else class="py-10 text-center text-sm text-gray-400">
              {{ t('market.no_pending_orders') }}
            </div>
          </template>

          <!-- ── History Tab ─────────────────────── -->
          <template v-else>
            <div class="px-4 py-3">
              <div
                v-for="record in tradeHistory"
                :key="record.id"
                class="mb-3 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3"
              >
                <div class="flex items-start justify-between">
                  <!-- Left: action + side badges -->
                  <div class="flex items-center gap-2">
                    <span
                      class="rounded px-2 py-0.5 text-xs font-bold text-white"
                      :style="record.action === 'BUY' ? 'background:#00b94a' : 'background:#ff4444'"
                    >
                      {{
                        record.action === 'BUY' ? t('market.buy_action') : t('market.sell_action')
                      }}
                    </span>
                    <span
                      class="rounded px-2 py-0.5 text-xs font-semibold"
                      :style="
                        record.side === 'YES'
                          ? 'background:#e8f4ff; color:#007aff'
                          : 'background:#fff0f0; color:#ff4444'
                      "
                    >
                      {{ record.side === 'YES' ? t('market.yes_label') : t('market.no_label') }}
                    </span>
                  </div>
                  <!-- Right: status badge -->
                  <span
                    class="rounded-full px-2 py-0.5 text-xs font-semibold"
                    :style="
                      record.status === 'filled'
                        ? 'background:#f0fff5; color:#00b94a'
                        : 'background:#f5f5f5; color:#999'
                    "
                  >
                    {{
                      record.status === 'filled'
                        ? t('market.history_filled')
                        : t('market.history_cancelled')
                    }}
                  </span>
                </div>
                <!-- Detail row -->
                <div class="mt-2 flex items-center justify-between text-xs text-gray-500">
                  <span class="font-medium text-gray-800">
                    {{ record.shares.toFixed(1) }} {{ t('market.shares_unit') }} ·
                    {{ record.price }}¢ · ${{ record.amount.toFixed(2) }}
                  </span>
                  <span>{{ record.date }}</span>
                </div>
              </div>
            </div>
          </template>
        </div>
      </template>

      <!-- ══ About Tab ═════════════════════════════ -->
      <div v-else class="bg-white px-4 py-6 text-sm text-gray-600 leading-relaxed">
        <h2 class="text-base font-bold text-gray-900 mb-3">{{ market.title }}</h2>
        <div class="space-y-2 text-gray-500">
          <p>分類：{{ market.category }}</p>
          <p>結束時間：{{ market.endDate }}</p>
          <p class="pt-2 text-gray-600">
            此市場在到期日前若指定條件成立則解析為 YES。 價格代表結果發生的機率（以美分計，100¢ =
            $1）。
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
