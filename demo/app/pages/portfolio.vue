<script setup lang="ts">
import { formatPrice } from '~/utils/format'
const { t } = useI18n()
const wallet = useWalletStore()

const positions = [
  {
    title: 'Will BTC exceed $100K before end of 2026?',
    side: 'YES',
    shares: 147.06,
    avgPrice: 0.68,
    currentPrice: 0.71,
    pnl: 4.41,
  },
  {
    title: 'Will the Fed cut rates at least once in Q3 2026?',
    side: 'NO',
    shares: 84.75,
    avgPrice: 0.59,
    currentPrice: 0.56,
    pnl: -2.54,
  },
]

useHead({ title: `Portfolio · PolyDemo` })
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold text-white mb-2">{{ t('nav.portfolio') }}</h1>
    <p class="text-slate-400 mb-8 text-sm">Your open positions and P&amp;L</p>

    <div v-if="!wallet.isConnected" class="text-center py-20">
      <p class="text-slate-400 mb-4">Connect your wallet to view your portfolio</p>
      <button
        class="px-6 py-3 rounded-lg font-semibold text-white"
        style="background: var(--color-primary)"
        @click="wallet.toggleConnect"
      >
        {{ t('wallet.connect') }}
      </button>
    </div>

    <template v-else>
      <!-- Summary -->
      <div class="grid grid-cols-3 gap-4 mb-8">
        <div
          class="rounded-xl p-4"
          style="background: var(--color-surface); border: 1px solid var(--color-border)"
        >
          <div class="text-xs text-slate-400 mb-1">Portfolio Value</div>
          <div class="text-xl font-bold text-white">${{ wallet.balance }}</div>
        </div>
        <div
          class="rounded-xl p-4"
          style="background: var(--color-surface); border: 1px solid var(--color-border)"
        >
          <div class="text-xs text-slate-400 mb-1">Open Positions</div>
          <div class="text-xl font-bold text-white">{{ positions.length }}</div>
        </div>
        <div
          class="rounded-xl p-4"
          style="background: var(--color-surface); border: 1px solid var(--color-border)"
        >
          <div class="text-xs text-slate-400 mb-1">Unrealized P&amp;L</div>
          <div class="text-xl font-bold" style="color: var(--color-yes)">+$1.87</div>
        </div>
      </div>

      <!-- Positions Table -->
      <div
        class="rounded-xl overflow-hidden"
        style="background: var(--color-surface); border: 1px solid var(--color-border)"
      >
        <table class="w-full text-sm">
          <thead>
            <tr class="text-xs text-slate-500 border-b" style="border-color: var(--color-border)">
              <th class="text-left px-4 py-3 font-medium">Market</th>
              <th class="text-right px-4 py-3 font-medium">Side</th>
              <th class="text-right px-4 py-3 font-medium">Shares</th>
              <th class="text-right px-4 py-3 font-medium">Avg Price</th>
              <th class="text-right px-4 py-3 font-medium">Current</th>
              <th class="text-right px-4 py-3 font-medium">P&amp;L</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="p in positions"
              :key="p.title"
              class="border-b hover:bg-white/5 transition-colors"
              style="border-color: var(--color-border)"
            >
              <td class="px-4 py-3 text-white max-w-xs">
                <span class="line-clamp-2 text-xs leading-relaxed">{{ p.title }}</span>
              </td>
              <td class="px-4 py-3 text-right">
                <span
                  class="px-2 py-0.5 rounded-full text-xs font-bold"
                  :style="
                    p.side === 'YES'
                      ? 'background: #14532d33; color: #86efac'
                      : 'background: #450a0a33; color: #fca5a5'
                  "
                  >{{ p.side }}</span
                >
              </td>
              <td class="px-4 py-3 text-right text-slate-300">{{ p.shares }}</td>
              <td class="px-4 py-3 text-right text-slate-400">{{ formatPrice(p.avgPrice) }}</td>
              <td class="px-4 py-3 text-right text-white">{{ formatPrice(p.currentPrice) }}</td>
              <td
                class="px-4 py-3 text-right font-semibold"
                :style="p.pnl >= 0 ? 'color: var(--color-yes)' : 'color: var(--color-no)'"
              >
                {{ p.pnl >= 0 ? '+' : '' }}${{ p.pnl.toFixed(2) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </div>
</template>
