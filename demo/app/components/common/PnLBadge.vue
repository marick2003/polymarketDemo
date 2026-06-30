<script setup lang="ts">
const props = defineProps<{ value: number; percentage: number }>()
const isPositive = computed(() => props.value >= 0)
</script>

<template>
  <span :style="{ color: isPositive ? '#00b94a' : '#ff4444' }" class="font-medium text-sm">
    {{ isPositive ? '+' : '' }}${{ Math.abs(value).toFixed(2) }}
    ({{ isPositive ? '+' : '' }}{{ percentage.toFixed(2) }}%)
  </span>
</template>
