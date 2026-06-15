<script setup lang="ts">
import { formatPrice, formatVolume } from '~/utils/format'

const { t } = useI18n()
const { markets } = useMarkets()

const categories = ['All', 'Crypto', 'Economics', 'Technology', 'Politics']
const activeCategory = ref('All')
const searchQuery = ref('')

const filtered = computed(() => {
  return markets.filter((m) => {
    const catMatch = activeCategory.value === 'All' || m.category === activeCategory.value
    const searchMatch =
      !searchQuery.value || m.title.toLowerCase().includes(searchQuery.value.toLowerCase())
    return catMatch && searchMatch
  })
})

useHead({ title: `PolyDemo · ${t('nav.markets')}` })
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 py-8">
    <!-- Hero -->
    <div class="text-center mb-10">
      <h1 class="text-4xl font-bold text-white mb-3">{{ t('home.hero_title') }}</h1>
      <p class="text-slate-400 text-lg">{{ t('home.hero_sub') }}</p>
    </div>

    <!-- Stats Bar -->
    <div class="grid grid-cols-3 gap-4 mb-8">
      <div
        class="rounded-xl p-4 text-center"
        style="background: var(--color-surface); border: 1px solid var(--color-border)"
      >
        <div class="text-2xl font-bold text-white">$13.8M</div>
        <div class="text-xs text-slate-400 mt-1">{{ t('home.total_volume') }}</div>
      </div>
      <div
        class="rounded-xl p-4 text-center"
        style="background: var(--color-surface); border: 1px solid var(--color-border)"
      >
        <div class="text-2xl font-bold text-white">{{ markets.length }}</div>
        <div class="text-xs text-slate-400 mt-1">{{ t('home.open_markets') }}</div>
      </div>
      <div
        class="rounded-xl p-4 text-center"
        style="background: var(--color-surface); border: 1px solid var(--color-border)"
      >
        <div class="text-2xl font-bold text-white">4,312</div>
        <div class="text-xs text-slate-400 mt-1">{{ t('home.traders') }}</div>
      </div>
    </div>

    <!-- Filter Row -->
    <div class="flex flex-wrap items-center gap-3 mb-6">
      <div class="flex gap-2">
        <button
          v-for="cat in categories"
          :key="cat"
          class="px-3 py-1.5 rounded-full text-sm font-medium transition-all"
          :style="
            activeCategory === cat
              ? 'background: var(--color-primary); color: white'
              : 'background: var(--color-surface); color: #94a3b8; border: 1px solid var(--color-border)'
          "
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>
      <input
        v-model="searchQuery"
        type="text"
        :placeholder="t('home.search_placeholder')"
        class="ml-auto px-3 py-1.5 rounded-lg text-sm text-white outline-none"
        style="
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          width: 220px;
        "
      />
    </div>

    <!-- Market Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <NuxtLink
        v-for="m in filtered"
        :key="m.id"
        :to="`/markets/${m.id}`"
        class="block rounded-xl p-5 transition-all hover:border-indigo-500 cursor-pointer"
        style="background: var(--color-surface); border: 1px solid var(--color-border)"
      >
        <!-- Category badge + resolved -->
        <div class="flex items-center justify-between mb-3">
          <span
            class="text-xs px-2 py-0.5 rounded-full font-medium"
            style="background: #1e1f2e; color: #818cf8"
          >
            {{ m.category }}
          </span>
          <span
            v-if="m.resolved"
            class="text-xs px-2 py-0.5 rounded-full font-medium"
            :style="`background: ${m.outcome === 'YES' ? '#14532d' : '#450a0a'}; color: ${m.outcome === 'YES' ? '#86efac' : '#fca5a5'}`"
          >
            {{ m.outcome }}
          </span>
        </div>

        <div class="font-semibold text-white text-sm leading-snug mb-4">{{ m.title }}</div>

        <!-- Price Bars -->
        <div class="space-y-2 mb-4">
          <div class="flex items-center gap-2">
            <span class="text-xs text-slate-400 w-6">YES</span>
            <div class="flex-1 h-2 rounded-full" style="background: var(--color-border)">
              <div
                class="h-2 rounded-full"
                :style="`width: ${m.yesPrice * 100}%; background: var(--color-yes)`"
              />
            </div>
            <span class="text-xs font-bold" style="color: var(--color-yes)">{{
              formatPrice(m.yesPrice)
            }}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs text-slate-400 w-6">NO</span>
            <div class="flex-1 h-2 rounded-full" style="background: var(--color-border)">
              <div
                class="h-2 rounded-full"
                :style="`width: ${m.noPrice * 100}%; background: var(--color-no)`"
              />
            </div>
            <span class="text-xs font-bold" style="color: var(--color-no)">{{
              formatPrice(m.noPrice)
            }}</span>
          </div>
        </div>

        <div
          class="flex justify-between text-xs text-slate-500 pt-3 border-t"
          style="border-color: var(--color-border)"
        >
          <span>Vol: {{ formatVolume(m.volume) }}</span>
          <span>Ends {{ m.endDate }}</span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>
