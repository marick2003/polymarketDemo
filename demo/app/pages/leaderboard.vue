<script setup lang="ts">
const { t } = useI18n()

useHead({ title: `PolyDemo · ${t('leaderboard.title')}` })

type Period = 'day' | 'week' | 'month' | 'all'
type RankType = 'volume' | 'profit'

const period = ref<Period>('week')
const rankType = ref<RankType>('volume')
const currentPage = ref(1)
const PAGE_SIZE = 20

const periods: { key: Period; label: string; labelEn: string }[] = [
  { key: 'day', label: '今日', labelEn: 'Day' },
  { key: 'week', label: '本周', labelEn: 'Week' },
  { key: 'month', label: '本月', labelEn: 'Month' },
  { key: 'all', label: '全部', labelEn: 'All' },
]

const avatarColors = [
  '#6c63ff',
  '#22c55e',
  '#ef4444',
  '#f59e0b',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
  '#14b8a6',
  '#f97316',
  '#06b6d4',
]

function seedRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    return (s >>> 0) / 0xffffffff
  }
}

const mockUsers = Array.from({ length: 60 }, (_, i) => {
  const rng = seedRandom(i * 137 + 42)
  const names = [
    'Alice',
    'Bob',
    'Charlie',
    'Diana',
    'Eve',
    'Frank',
    'Grace',
    'Henry',
    'Iris',
    'Jack',
    'Karen',
    'Leo',
    'Mia',
    'Noah',
    'Olivia',
    'Pete',
    'Quinn',
    'Rose',
    'Sam',
    'Tina',
  ]
  const suffixes = ['***', '***', '***']
  const name =
    names[i % names.length] + (i >= names.length ? (i - names.length + 2).toString() : '')
  return {
    id: i + 1,
    nickname: name,
    avatar: avatarColors[i % avatarColors.length],
    initials: name.slice(0, 2).toUpperCase(),
    volume: Math.round(rng() * 500000 + 1000),
    profit: Math.round((rng() * 100000 - 20000) * 100) / 100,
  }
})

const myRank = {
  id: 99,
  nickname: 'You',
  avatar: '#6c63ff',
  initials: 'ME',
  volume: 12340,
  profit: 890.5,
}

const sortedUsers = computed(() => {
  const list = [...mockUsers]
  if (rankType.value === 'volume') {
    list.sort((a, b) => b.volume - a.volume)
  } else {
    list.sort((a, b) => b.profit - a.profit)
    // Only show positive profit
    return list.filter((u) => u.profit > 0)
  }
  return list
})

const totalPages = computed(() => Math.ceil(sortedUsers.value.length / PAGE_SIZE))

const pagedUsers = computed(() => {
  const start = (currentPage.value - 1) * PAGE_SIZE
  return sortedUsers.value.slice(start, start + PAGE_SIZE).map((u, i) => ({
    ...u,
    rank: start + i + 1,
  }))
})

const myRankValue = computed(() => {
  const list = sortedUsers.value
  const pos = list.findIndex((u) => u.id === 99)
  return pos === -1 ? null : pos + 1
})

function rankBadge(rank: number) {
  if (rank === 1) return '🥇'
  if (rank === 2) return '🥈'
  if (rank === 3) return '🥉'
  return `#${rank}`
}

watch([period, rankType], () => {
  currentPage.value = 1
})
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 py-8">
    <!-- Header -->
    <div class="flex items-center gap-3 mb-8">
      <div class="text-3xl">🏆</div>
      <div>
        <h1 class="text-2xl font-bold text-white">{{ t('leaderboard.title') }}</h1>
        <p class="text-slate-400 text-sm">{{ t('leaderboard.subtitle') }}</p>
      </div>
    </div>

    <!-- Controls -->
    <div
      class="rounded-xl p-4 mb-6 flex flex-wrap gap-4 items-center"
      style="background: var(--color-surface); border: 1px solid var(--color-border)"
    >
      <!-- Period -->
      <div class="flex gap-2 flex-wrap">
        <button
          v-for="p in periods"
          :key="p.key"
          class="px-3 py-1.5 rounded-full text-sm font-medium transition-all"
          :style="
            period === p.key
              ? 'background: var(--color-primary); color: white'
              : 'background: #1e2130; color: #94a3b8; border: 1px solid var(--color-border)'
          "
          @click="period = p.key"
        >
          {{ p.label }}
          <span class="text-xs opacity-70 ml-1">{{ p.labelEn }}</span>
        </button>
      </div>

      <!-- Rank type toggle -->
      <div
        class="ml-auto flex rounded-lg overflow-hidden border"
        style="border-color: var(--color-border)"
      >
        <button
          class="px-4 py-1.5 text-sm font-medium transition-all"
          :style="
            rankType === 'volume'
              ? 'background: var(--color-primary); color: white'
              : 'background: var(--color-surface); color: #94a3b8'
          "
          @click="rankType = 'volume'"
        >
          {{ t('leaderboard.volume') }}
        </button>
        <button
          class="px-4 py-1.5 text-sm font-medium transition-all"
          :style="
            rankType === 'profit'
              ? 'background: var(--color-primary); color: white'
              : 'background: var(--color-surface); color: #94a3b8'
          "
          @click="rankType = 'profit'"
        >
          {{ t('leaderboard.profit') }}
        </button>
      </div>
    </div>

    <!-- Table -->
    <div
      class="rounded-xl overflow-hidden"
      style="background: var(--color-surface); border: 1px solid var(--color-border)"
    >
      <!-- Table Header -->
      <div
        class="grid grid-cols-[64px_1fr_140px] px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide border-b"
        style="border-color: var(--color-border)"
      >
        <span>{{ t('leaderboard.rank') }}</span>
        <span>{{ t('leaderboard.trader') }}</span>
        <span class="text-right">{{
          rankType === 'volume' ? t('leaderboard.volume') : t('leaderboard.profit')
        }}</span>
      </div>

      <!-- Top 3 highlight -->
      <div v-if="currentPage === 1">
        <div
          v-for="user in pagedUsers.slice(0, 3)"
          :key="user.id"
          class="grid grid-cols-[64px_1fr_140px] items-center px-4 py-3.5 border-b transition-colors hover:opacity-90"
          :style="`border-color: var(--color-border); background: ${user.rank === 1 ? 'rgba(108,99,255,0.12)' : user.rank === 2 ? 'rgba(148,163,184,0.07)' : 'rgba(251,191,36,0.05)'}`"
        >
          <span class="text-xl font-bold">{{ rankBadge(user.rank) }}</span>
          <div class="flex items-center gap-3">
            <div
              class="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white"
              :style="`background: ${user.avatar}`"
            >
              {{ user.initials }}
            </div>
            <span class="text-white font-semibold">{{ user.nickname }}</span>
          </div>
          <div class="text-right">
            <span
              class="font-bold text-sm"
              :style="
                rankType === 'profit'
                  ? user.profit >= 0
                    ? 'color: var(--color-yes)'
                    : 'color: var(--color-no)'
                  : 'color: white'
              "
            >
              ${{
                rankType === 'volume' ? user.volume.toLocaleString() : user.profit.toLocaleString()
              }}
            </span>
          </div>
        </div>
      </div>

      <!-- Rest of list -->
      <div
        v-for="user in currentPage === 1 ? pagedUsers.slice(3) : pagedUsers"
        :key="user.id"
        class="grid grid-cols-[64px_1fr_140px] items-center px-4 py-3 border-b transition-colors"
        style="border-color: var(--color-border)"
      >
        <span class="text-slate-400 font-mono text-sm">#{{ user.rank }}</span>
        <div class="flex items-center gap-3">
          <div
            class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
            :style="`background: ${user.avatar}`"
          >
            {{ user.initials }}
          </div>
          <span class="text-slate-200 text-sm">{{ user.nickname }}</span>
        </div>
        <div class="text-right">
          <span
            class="text-sm font-medium"
            :style="
              rankType === 'profit'
                ? user.profit >= 0
                  ? 'color: var(--color-yes)'
                  : 'color: var(--color-no)'
                : 'color: #e2e8f0'
            "
          >
            ${{
              rankType === 'volume' ? user.volume.toLocaleString() : user.profit.toLocaleString()
            }}
          </span>
        </div>
      </div>

      <!-- Empty -->
      <div v-if="pagedUsers.length === 0" class="py-16 text-center text-slate-500">
        {{ t('leaderboard.empty') }}
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="totalPages > 1" class="flex items-center justify-center gap-2 mt-4">
      <button
        class="px-3 py-1.5 rounded-lg text-sm text-slate-400 disabled:opacity-30 transition-all hover:text-white"
        style="background: var(--color-surface); border: 1px solid var(--color-border)"
        :disabled="currentPage === 1"
        @click="currentPage--"
      >
        &lt;
      </button>
      <button
        v-for="p in totalPages"
        :key="p"
        class="px-3 py-1.5 rounded-lg text-sm transition-all"
        :style="
          p === currentPage
            ? 'background: var(--color-primary); color: white'
            : 'background: var(--color-surface); color: #94a3b8; border: 1px solid var(--color-border)'
        "
        @click="currentPage = p"
      >
        {{ p }}
      </button>
      <button
        class="px-3 py-1.5 rounded-lg text-sm text-slate-400 disabled:opacity-30 transition-all hover:text-white"
        style="background: var(--color-surface); border: 1px solid var(--color-border)"
        :disabled="currentPage === totalPages"
        @click="currentPage++"
      >
        &gt;
      </button>
    </div>

    <!-- My Rank (sticky footer) -->
    <div
      class="mt-6 rounded-xl p-4 flex items-center gap-3"
      style="background: rgba(108, 99, 255, 0.15); border: 1px solid rgba(108, 99, 255, 0.4)"
    >
      <div
        class="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white"
        style="background: var(--color-primary)"
      >
        ME
      </div>
      <div class="flex-1">
        <div class="text-white text-sm font-semibold">{{ t('leaderboard.my_rank') }}</div>
        <div class="text-slate-400 text-xs">
          {{ myRankValue ? `#${myRankValue}` : t('leaderboard.no_rank') }}
        </div>
      </div>
      <div class="text-right">
        <div
          class="font-bold"
          :style="rankType === 'profit' ? 'color: var(--color-yes)' : 'color: white'"
        >
          ${{
            rankType === 'volume' ? myRank.volume.toLocaleString() : myRank.profit.toLocaleString()
          }}
        </div>
        <div class="text-xs text-slate-500">
          {{ rankType === 'volume' ? t('leaderboard.volume') : t('leaderboard.profit') }}
        </div>
      </div>
    </div>
  </div>
</template>
