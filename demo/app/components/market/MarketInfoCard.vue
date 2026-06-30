<script setup lang="ts">
import type { Market } from '#shared/types/market'

const props = defineProps<{ market: Market }>()

// Deadline: use endDate + 6h18m47s mock offset for demo
const deadline = computed(() => {
  const d = new Date(props.market.endDate)
  return d.getTime()
})
</script>

<template>
  <div class="flex items-center gap-3 px-4 py-3">
    <!-- Avatar -->
    <div
      class="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center text-xl"
      style="background: linear-gradient(135deg, #e8f4ff 0%, #cce0ff 100%); border: 1px solid #d0e8ff;"
    >
      🎯
    </div>

    <!-- Title -->
    <div class="flex-1 min-w-0">
      <p class="text-[13px] text-gray-400 leading-none mb-0.5">市場</p>
      <h1 class="text-[15px] font-bold text-gray-900 leading-snug line-clamp-2">
        {{ market.title }}
      </h1>
    </div>

    <!-- Countdown -->
    <div class="flex-shrink-0 text-right">
      <CountdownTimer :deadline="deadline" />
    </div>
  </div>
</template>
