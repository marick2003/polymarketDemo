<script setup lang="ts">
const { t } = useI18n()

const props = defineProps<{
  mode: 'buy' | 'sell'
  settlementAmount: number
  expectedProfit: number
  yesBid: number    // in cents (e.g. 0.7)
  noAsk: number     // in cents (e.g. 99.4)
}>()

const emit = defineEmits<{
  action: []
  quickTrade: [side: 'YES' | 'NO']
}>()

const isSell = computed(() => props.mode === 'sell')
const btnLabel = computed(() => isSell.value ? t('market.sell') : t('market.buy'))
</script>

<template>
  <div>
    <!-- Main CTA -->
    <div class="px-4 pb-3">
      <button
        class="w-full py-4 rounded-xl text-white font-bold text-base tracking-wide"
        style="background: #007aff;"
        @click="emit('action')"
      >
        {{ btnLabel }}
      </button>
    </div>

    <!-- Summary row -->
    <div class="flex items-center justify-between px-4 pb-3 text-sm">
      <div>
        <span class="text-gray-400">{{ t('market.settlement_amount') }}</span>
        <span class="ml-1 font-semibold text-gray-900">${{ settlementAmount.toFixed(2) }}</span>
      </div>
      <div>
        <span class="text-gray-400">{{ t('market.expected_profit') }}</span>
        <span class="ml-1 font-bold" style="color: #00b94a;">${{ expectedProfit.toFixed(2) }}</span>
      </div>
    </div>

    <!-- Quick quote bar -->
    <div class="flex items-center justify-center gap-3 px-4 pb-4">
      <button
        class="flex-1 py-2.5 rounded-full text-sm font-semibold border border-gray-200"
        style="background: #f5f5f5; color: #007aff;"
        @click="emit('quickTrade', 'YES')"
      >
        {{ t('market.yes_label') }} {{ yesBid }}¢
      </button>
      <button
        class="flex-1 py-2.5 rounded-full text-sm font-semibold border border-gray-200"
        style="background: #f5f5f5; color: #f97316;"
        @click="emit('quickTrade', 'NO')"
      >
        {{ t('market.no_label') }} {{ noAsk }}¢
      </button>
    </div>
  </div>
</template>
