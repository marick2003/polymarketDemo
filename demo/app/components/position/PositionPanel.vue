<script setup lang="ts">
const { t } = useI18n()

interface Position {
  side: 'YES' | 'NO'
  shares: number
  avgPrice: number    // in cents
  latestPrice: number // in dollars (e.g. $0.97)
  value: number       // dollar value change
  valuePct: number    // percentage change
}

defineProps<{ position: Position }>()
</script>

<template>
  <div class="px-4 pt-3 pb-4">
    <!-- Side badge + shares -->
    <div class="flex items-center gap-2 mb-3">
      <span
        class="text-xs font-bold px-2 py-0.5 rounded"
        :style="position.side === 'YES'
          ? 'background:#e8f4ff; color:#007aff;'
          : 'background:#fff0f0; color:#ff4444;'"
      >
        {{ position.side === 'YES' ? t('market.yes_label') : t('market.no_label') }}
      </span>
      <span class="text-sm text-gray-700 font-medium">{{ position.shares.toFixed(2) }} {{ t('market.shares_unit') }}</span>
    </div>

    <!-- Three stats -->
    <div class="grid grid-cols-3 gap-2 text-center">
      <div>
        <div class="text-xs text-gray-400 mb-0.5">{{ t('market.avg_price') }}</div>
        <div class="text-[15px] font-bold text-gray-900">{{ position.avgPrice }}¢</div>
      </div>
      <div>
        <div class="text-xs text-gray-400 mb-0.5">{{ t('market.latest_price') }}</div>
        <div class="text-[15px] font-bold text-gray-900">${{ position.latestPrice.toFixed(2) }}</div>
      </div>
      <div>
        <div class="text-xs text-gray-400 mb-0.5">{{ t('market.position_value') }}</div>
        <PnLBadge :value="position.value" :percentage="position.valuePct" />
      </div>
    </div>
  </div>
</template>
