<script setup lang="ts">
defineProps<{ modelValue: 'YES' | 'NO' }>()
const emit = defineEmits<{ 'update:modelValue': [v: 'YES' | 'NO'] }>()
const { t } = useI18n()
</script>

<template>
  <div class="flex">
    <button
      :class="[
        'flex-1 py-2 text-sm font-semibold transition-colors',
        modelValue === 'YES'
          ? 'border-b-2 border-[#007aff] text-[#007aff]'
          : 'border-b-2 border-transparent text-gray-400',
      ]"
      @click="emit('update:modelValue', 'YES')"
    >{{ t('market.yes_label') }}</button>
    <button
      :class="[
        'flex-1 py-2 text-sm font-semibold transition-colors',
        modelValue === 'NO'
          ? 'border-b-2 border-[#007aff] text-[#007aff]'
          : 'border-b-2 border-transparent text-gray-400',
      ]"
      @click="emit('update:modelValue', 'NO')"
    >{{ t('market.no_label') }}</button>
  </div>
</template>
