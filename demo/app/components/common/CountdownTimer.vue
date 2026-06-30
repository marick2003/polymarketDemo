<script setup lang="ts">
const props = defineProps<{ deadline: number }>()
const emit = defineEmits<{ expired: [] }>()

const remaining = ref(Math.max(0, props.deadline - Date.now()))
let timer: ReturnType<typeof setInterval>

onMounted(() => {
  timer = setInterval(() => {
    remaining.value = Math.max(0, props.deadline - Date.now())
    if (remaining.value === 0) {
      emit('expired')
      clearInterval(timer)
    }
  }, 1000)
})
onUnmounted(() => clearInterval(timer))

const hours = computed(() => Math.floor(remaining.value / 3600000))
const mins = computed(() => Math.floor((remaining.value % 3600000) / 60000))
const secs = computed(() => Math.floor((remaining.value % 60000) / 1000))
function pad(n: number) { return String(n).padStart(2, '0') }
</script>

<template>
  <span class="inline-flex items-baseline gap-0.5 font-bold tabular-nums" style="color: #ff3b30;">
    <span class="text-lg leading-none">{{ pad(hours) }}</span>
    <span class="text-xs font-normal" style="color:#ff3b30;">时</span>
    <span class="text-lg leading-none">{{ pad(mins) }}</span>
    <span class="text-xs font-normal" style="color:#ff3b30;">分</span>
    <span class="text-lg leading-none">{{ pad(secs) }}</span>
    <span class="text-xs font-normal" style="color:#ff3b30;">秒</span>
  </span>
</template>
