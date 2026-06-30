<script setup lang="ts">
const { t } = useI18n()
const activeTab = defineModel<'YES' | 'NO'>({ default: 'YES' })
const expanded = ref(true)

interface OrderRow {
  price: number
  shares: number
  total: number
  isOwn?: boolean
}

// Mock order book matching screenshot values
const asks = ref<OrderRow[]>([
  { price: 19, shares: 4554.1,  total: 5903.45 },
  { price: 18, shares: 5597.9,  total: 3606.37 },
  { price: 17, shares: 2783.2,  total: 1963.20 },
  { price: 16, shares: 2621.2,  total: 865.03, isOwn: true },
])

const bids = ref<OrderRow[]>([
  { price: 15, shares: 18664.6, total: 5972.68, isOwn: true },
  { price: 14, shares: 47358.6, total: 19908.77 },
  { price: 13, shares: 26447.0, total: 27965.87 },
  { price: 12, shares: 2645.33, total: 28610.93 },
])

const spread = computed(() => {
  const bestAsk = asks.value[asks.value.length - 1]?.price ?? 0
  const bestBid = bids.value[0]?.price ?? 0
  return bestAsk - bestBid
})
const lastTrade = computed(() => asks.value[asks.value.length - 1]?.price ?? 0)

const maxTotal = computed(() =>
  Math.max(...asks.value.map((r) => r.total), ...bids.value.map((r) => r.total))
)

function depthPct(total: number) {
  return `${((total / maxTotal.value) * 100).toFixed(1)}%`
}

function fmtShares(n: number) {
  return n >= 1000 ? n.toLocaleString('en', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : n.toFixed(1)
}
function fmtTotal(n: number) {
  return `$${n.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

// Randomise slightly every 2s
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
</script>

<template>
  <div class="bg-white">
    <!-- Section Header -->
    <button
      class="w-full flex items-center justify-between px-4 py-3 text-left"
      @click="expanded = !expanded"
    >
      <span class="text-[15px] font-bold text-gray-900">{{ t('market.order_book_title') }}</span>
      <svg
        :class="['w-4 h-4 text-gray-400 transition-transform', expanded ? 'rotate-0' : 'rotate-180']"
        viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
      >
        <polyline points="18 15 12 9 6 15"/>
      </svg>
    </button>

    <template v-if="expanded">
      <!-- YES/NO Tabs + Actions -->
      <div class="flex items-center px-4 pb-2">
        <div class="flex flex-1 gap-4">
          <button
            :class="['text-sm font-semibold pb-1 border-b-2 transition-colors',
              activeTab === 'YES' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-400']"
            @click="activeTab = 'YES'"
          >{{ t('market.yes_label') }}</button>
          <button
            :class="['text-sm font-semibold pb-1 border-b-2 transition-colors',
              activeTab === 'NO' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-400']"
            @click="activeTab = 'NO'"
          >{{ t('market.no_label') }}</button>
        </div>
        <!-- Icons -->
        <div class="flex items-center gap-2 text-gray-400">
          <button class="text-base">🎁</button>
          <button class="text-base" @click="() => {}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Table Header -->
      <div class="grid grid-cols-[40px_1fr_1fr_1fr] px-4 py-1.5 text-xs text-gray-400 border-b border-gray-100">
        <span>{{ t('market.depth') }}</span>
        <span class="text-center">{{ t('market.price') }}</span>
        <span class="text-center">{{ t('market.shares_unit') }}</span>
        <span class="text-right">{{ t('market.settlement_amount') }}</span>
      </div>

      <!-- ASK rows (sell side) -->
      <div class="relative">
        <div
          v-for="(row, i) in asks"
          :key="`ask-${i}`"
          class="grid grid-cols-[40px_1fr_1fr_1fr] items-center px-4 py-1.5 relative"
        >
          <!-- Depth bar background -->
          <div
            class="absolute left-0 top-0 h-full"
            :style="{ width: depthPct(row.total), background: 'rgba(255,68,68,0.10)' }"
          />
          <!-- Depth indicator cell -->
          <div class="relative z-10 w-5 h-4 rounded-sm" style="background: rgba(255,68,68,0.25);" />
          <!-- Price -->
          <div class="relative z-10 flex items-center justify-center gap-1">
            <span class="text-sm font-semibold" style="color: #ff4444;">{{ row.price }}¢</span>
            <span v-if="row.isOwn" class="text-[10px] px-1 py-0.5 rounded font-medium" style="background:#fff0f0; color:#ff4444;">
              ⏱ {{ t('market.pending_sell') }}
            </span>
          </div>
          <!-- Shares -->
          <div class="relative z-10 text-center text-sm text-gray-700">{{ fmtShares(row.shares) }}</div>
          <!-- Total -->
          <div class="relative z-10 text-right text-sm text-gray-700">{{ fmtTotal(row.total) }}</div>
        </div>
      </div>

      <!-- Spread Bar -->
      <div class="flex items-center justify-between px-4 py-2 text-xs text-gray-500" style="background: #fafafa; border-top: 1px solid #f0f0f0; border-bottom: 1px solid #f0f0f0;">
        <span>{{ t('market.spread') }}：{{ spread }}¢</span>
        <span>{{ t('market.last_trade') }}：{{ lastTrade }}¢</span>
      </div>

      <!-- BID rows (buy side) -->
      <div class="relative">
        <div
          v-for="(row, i) in bids"
          :key="`bid-${i}`"
          class="grid grid-cols-[40px_1fr_1fr_1fr] items-center px-4 py-1.5 relative"
        >
          <!-- Depth bar background -->
          <div
            class="absolute left-0 top-0 h-full"
            :style="{ width: depthPct(row.total), background: 'rgba(0,185,74,0.10)' }"
          />
          <!-- Depth indicator cell -->
          <div class="relative z-10 w-5 h-4 rounded-sm" style="background: rgba(0,185,74,0.25);" />
          <!-- Price -->
          <div class="relative z-10 flex items-center justify-center gap-1">
            <span class="text-sm font-semibold" style="color: #00b94a;">{{ row.price }}¢</span>
            <span v-if="row.isOwn" class="text-[10px] px-1 py-0.5 rounded font-medium" style="background:#f0fff5; color:#00b94a;">
              ⏱ {{ t('market.pending_buy') }}
            </span>
          </div>
          <!-- Shares -->
          <div class="relative z-10 text-center text-sm text-gray-700">{{ fmtShares(row.shares) }}</div>
          <!-- Total -->
          <div class="relative z-10 text-right text-sm text-gray-700">{{ fmtTotal(row.total) }}</div>
        </div>
      </div>
    </template>
  </div>
</template>
