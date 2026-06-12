<script setup lang="ts">
import { use } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import VChart from 'vue-echarts'
import { formatPrice, formatVolume } from '~/utils/format'

use([LineChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer])

const { t } = useI18n()
const route = useRoute()
const { getMarket } = useMarkets()
const wallet = useWalletStore()

const market = computed(() => getMarket(route.params.id as string))

if (!market.value) {
  throw createError({ statusCode: 404, statusMessage: 'Market not found' })
}

const { asks, bids } = useOrderBook(market.value.yesPrice)

// Trade state
const side = ref<'YES' | 'NO'>('YES')
const amount = ref('100')
const txState = ref<'idle' | 'pending' | 'confirmed'>('idle')

function submitTrade() {
  if (!wallet.isConnected) {
    wallet.toggleConnect()
    return
  }
  txState.value = 'pending'
  setTimeout(() => {
    txState.value = 'confirmed'
  }, 2000)
  setTimeout(() => {
    txState.value = 'idle'
  }, 5000)
}

const shares = computed(() => {
  const price = side.value === 'YES' ? market.value!.yesPrice : market.value!.noPrice
  return price > 0 ? (Number(amount.value) / price).toFixed(2) : '0'
})

// Price Chart (mock history)
const chartOption = computed(() => {
  const days = 30
  const now = Date.now()
  const yesData: [string, number][] = []
  const noData: [string, number][] = []
  let yp = market.value!.yesPrice - 0.15

  for (let i = days; i >= 0; i--) {
    const d = new Date(now - i * 86400000)
    const label = `${d.getMonth() + 1}/${d.getDate()}`
    yp = Math.max(0.05, Math.min(0.95, yp + (Math.random() - 0.48) * 0.03))
    yesData.push([label, +yp.toFixed(3)])
    noData.push([label, +(1 - yp).toFixed(3)])
  }

  return {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      formatter: (p: { seriesName: string; value: [string, number] }[]) =>
        p.map((s) => `${s.seriesName}: ${(s.value[1] * 100).toFixed(1)}¢`).join('<br>'),
    },
    legend: { data: ['YES', 'NO'], textStyle: { color: '#94a3b8' } },
    grid: { left: 40, right: 16, top: 40, bottom: 30 },
    xAxis: {
      type: 'category',
      axisLine: { lineStyle: { color: '#2a2d3a' } },
      axisLabel: { color: '#64748b', fontSize: 10 },
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 1,
      axisLabel: {
        color: '#64748b',
        fontSize: 10,
        formatter: (v: number) => `${(v * 100).toFixed(0)}¢`,
      },
      splitLine: { lineStyle: { color: '#1e2030' } },
    },
    series: [
      {
        name: 'YES',
        type: 'line',
        data: yesData,
        smooth: true,
        showSymbol: false,
        lineStyle: { color: '#22c55e', width: 2 },
        areaStyle: { color: 'rgba(34,197,94,0.08)' },
      },
      {
        name: 'NO',
        type: 'line',
        data: noData,
        smooth: true,
        showSymbol: false,
        lineStyle: { color: '#ef4444', width: 2 },
        areaStyle: { color: 'rgba(239,68,68,0.06)' },
      },
    ],
  }
})

useHead({ title: `${market.value?.title} · PolyDemo` })
</script>

<template>
  <div v-if="market" class="max-w-7xl mx-auto px-4 py-8">
    <!-- Breadcrumb -->
    <div class="flex items-center gap-2 text-sm text-slate-500 mb-6">
      <NuxtLink to="/" class="hover:text-white">Markets</NuxtLink>
      <span>/</span>
      <span class="text-slate-300">{{ market.category }}</span>
    </div>

    <!-- Title Row -->
    <div class="flex flex-wrap items-start justify-between gap-4 mb-8">
      <div>
        <span
          class="text-xs px-2 py-0.5 rounded-full mb-2 inline-block"
          style="background: #1e1f2e; color: #818cf8"
          >{{ market.category }}</span
        >
        <h1 class="text-2xl font-bold text-white leading-snug max-w-2xl">{{ market.title }}</h1>
        <div class="flex gap-4 mt-2 text-xs text-slate-500">
          <span>Vol: {{ formatVolume(market.volume) }}</span>
          <span>Liquidity: {{ formatVolume(market.liquidity) }}</span>
          <span>Ends: {{ market.endDate }}</span>
        </div>
      </div>
      <div class="flex gap-3">
        <div
          class="text-center px-5 py-3 rounded-xl"
          style="background: #14532d22; border: 1px solid #22c55e44"
        >
          <div class="text-2xl font-bold" style="color: var(--color-yes)">
            {{ formatPrice(market.yesPrice) }}
          </div>
          <div class="text-xs text-slate-400 mt-1">YES</div>
        </div>
        <div
          class="text-center px-5 py-3 rounded-xl"
          style="background: #450a0a22; border: 1px solid #ef444444"
        >
          <div class="text-2xl font-bold" style="color: var(--color-no)">
            {{ formatPrice(market.noPrice) }}
          </div>
          <div class="text-xs text-slate-400 mt-1">NO</div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Left: Chart + Order Book -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Price Chart -->
        <div
          class="rounded-xl p-4"
          style="background: var(--color-surface); border: 1px solid var(--color-border)"
        >
          <h2 class="text-sm font-semibold text-slate-300 mb-4">{{ t('market.price_history') }}</h2>
          <VChart :option="chartOption" style="height: 260px" autoresize />
        </div>

        <!-- Order Book -->
        <div
          class="rounded-xl p-4"
          style="background: var(--color-surface); border: 1px solid var(--color-border)"
        >
          <h2 class="text-sm font-semibold text-slate-300 mb-4">{{ t('market.order_book') }}</h2>
          <div class="grid grid-cols-2 gap-4 text-xs">
            <!-- Asks (YES offers) -->
            <div>
              <div class="flex justify-between text-slate-500 mb-2 font-medium">
                <span>Price (¢)</span><span>Size</span>
              </div>
              <div
                v-for="(o, i) in asks"
                :key="i"
                class="flex justify-between py-0.5 rounded px-1 transition-colors hover:bg-red-900/20"
              >
                <span style="color: var(--color-no)">{{ (o.price * 100).toFixed(1) }}</span>
                <span class="text-slate-400">{{ o.size.toLocaleString() }}</span>
              </div>
            </div>
            <!-- Bids -->
            <div>
              <div class="flex justify-between text-slate-500 mb-2 font-medium">
                <span>Price (¢)</span><span>Size</span>
              </div>
              <div
                v-for="(o, i) in bids"
                :key="i"
                class="flex justify-between py-0.5 rounded px-1 transition-colors hover:bg-green-900/20"
              >
                <span style="color: var(--color-yes)">{{ (o.price * 100).toFixed(1) }}</span>
                <span class="text-slate-400">{{ o.size.toLocaleString() }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right: Trade Panel -->
      <div>
        <div
          class="rounded-xl p-5 sticky top-24"
          style="background: var(--color-surface); border: 1px solid var(--color-border)"
        >
          <h2 class="text-sm font-semibold text-slate-300 mb-4">{{ t('market.trade') }}</h2>

          <!-- Side Toggle -->
          <div
            class="flex rounded-lg overflow-hidden mb-4"
            style="border: 1px solid var(--color-border)"
          >
            <button
              class="flex-1 py-2 text-sm font-semibold transition-all"
              :style="
                side === 'YES' ? 'background: var(--color-yes); color: white' : 'color: #94a3b8'
              "
              @click="side = 'YES'"
            >
              {{ t('market.buy_yes') }}
            </button>
            <button
              class="flex-1 py-2 text-sm font-semibold transition-all"
              :style="
                side === 'NO' ? 'background: var(--color-no); color: white' : 'color: #94a3b8'
              "
              @click="side = 'NO'"
            >
              {{ t('market.buy_no') }}
            </button>
          </div>

          <!-- Amount Input -->
          <div class="mb-4">
            <label class="text-xs text-slate-400 mb-1 block">{{ t('market.amount') }} (USDC)</label>
            <div
              class="flex items-center rounded-lg overflow-hidden"
              style="border: 1px solid var(--color-border)"
            >
              <span class="px-3 text-slate-500 text-sm">$</span>
              <input
                v-model="amount"
                type="number"
                min="1"
                class="flex-1 py-2 pr-3 text-white text-sm outline-none bg-transparent"
              />
            </div>
            <div class="flex gap-2 mt-2">
              <button
                v-for="q in [10, 50, 100, 500]"
                :key="q"
                class="flex-1 text-xs py-1 rounded"
                style="background: var(--color-border); color: #94a3b8"
                @click="amount = String(q)"
              >
                ${{ q }}
              </button>
            </div>
          </div>

          <!-- Summary -->
          <div class="rounded-lg p-3 mb-4 text-xs space-y-2" style="background: #0d0e12">
            <div class="flex justify-between text-slate-400">
              <span>{{ t('market.price') }}</span>
              <span class="text-white">{{
                formatPrice(side === 'YES' ? market.yesPrice : market.noPrice)
              }}</span>
            </div>
            <div class="flex justify-between text-slate-400">
              <span>{{ t('market.shares') }}</span>
              <span class="text-white">{{ shares }}</span>
            </div>
            <div class="flex justify-between text-slate-400">
              <span>{{ t('market.potential_profit') }}</span>
              <span style="color: var(--color-yes)"
                >+${{ (Number(shares) - Number(amount)).toFixed(2) }}</span
              >
            </div>
          </div>

          <!-- TX State -->
          <div
            v-if="txState !== 'idle'"
            class="rounded-lg p-3 mb-3 text-xs text-center"
            :style="
              txState === 'confirmed'
                ? 'background: #14532d33; color: #86efac'
                : 'background: #1e2030; color: #fbbf24'
            "
          >
            <span v-if="txState === 'pending'">⏳ Transaction pending...</span>
            <span v-else>✅ Transaction confirmed!</span>
          </div>

          <button
            class="w-full py-3 rounded-lg font-bold text-sm transition-all"
            :style="
              side === 'YES'
                ? 'background: var(--color-yes); color: white'
                : 'background: var(--color-no); color: white'
            "
            :disabled="txState === 'pending'"
            @click="submitTrade"
          >
            <span v-if="!wallet.isConnected">{{ t('wallet.connect') }}</span>
            <span v-else-if="txState === 'pending'">Processing...</span>
            <span v-else
              >{{ t('market.buy') }} {{ side }} ·
              {{ formatPrice(side === 'YES' ? market.yesPrice : market.noPrice) }}</span
            >
          </button>

          <div v-if="wallet.isConnected" class="text-center text-xs text-slate-500 mt-3">
            Balance: ${{ wallet.balance }} USDC
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
