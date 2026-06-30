<script setup lang="ts">
const props = defineProps<{
  probability: number   // 0-1
  delta: number         // e.g. 0.03 = +3%
  label?: string        // e.g. "是"
}>()

const { t } = useI18n()

const probText = computed(() => {
  const p = props.probability * 100
  return p < 1 ? '<1%' : `${p.toFixed(0)}%`
})

const deltaText = computed(() => {
  const d = Math.abs(props.delta * 100).toFixed(0)
  return props.delta >= 0 ? `↑${d}%` : `↓${d}%`
})

const deltaColor = computed(() => (props.delta >= 0 ? '#00b94a' : '#ff4444'))
</script>

<template>
  <div class="flex items-center justify-between px-4 pb-2">
    <div class="flex items-center gap-1.5">
      <span class="text-[15px] font-bold" style="color: #007aff;">
        {{ label ?? t('market.yes_label') }} {{ probText }} {{ t('market.probability') }}
      </span>
      <span class="text-sm font-semibold" :style="{ color: deltaColor }">{{ deltaText }}</span>
    </div>
    <!-- Brand slot -->
    <div class="flex items-center gap-1 text-xs text-gray-400">
      <span class="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-[10px]">W</span>
      <span class="font-medium">PickYesNo</span>
    </div>
  </div>
</template>
