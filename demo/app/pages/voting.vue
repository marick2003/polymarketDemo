<script setup lang="ts">
const { t } = useI18n()

useHead({ title: `PolyDemo · ${t('voting.title')}` })

type VoteTab = 'active' | 'coming' | 'challenge' | 'arbitration' | 'mine' | 'history'
type VoteStatus = 'active' | 'waiting' | 'challenge' | 'arbitration' | 'ended'

interface VoteItem {
  id: number
  market: string
  subMarket?: string
  image: string
  status: VoteStatus
  currentResult: string
  currentPct: number
  endTime: Date
  stakeAmount: number
  totalVoters: number
  myVote?: string
  challengeBy?: string
  rewardPool: number
  maxWinners: number
}

const isValidator = ref(false)
const showApplyModal = ref(false)
const showVoteModal = ref<VoteItem | null>(null)
const showDetailModal = ref<VoteItem | null>(null)
const detailTab = ref<'result' | 'details' | 'rules'>('result')
const applyAgreed = ref(false)
const selectedOutcome = ref('')
const activeTab = ref<VoteTab>('active')
const searchQuery = ref('')

const tabs: { key: VoteTab; label: string; labelEn: string }[] = [
  { key: 'active', label: '进行中', labelEn: 'Active' },
  { key: 'coming', label: '即将到来', labelEn: 'Coming Soon' },
  { key: 'challenge', label: '等待挑战', labelEn: 'Pending Challenge' },
  { key: 'arbitration', label: '等待仲裁', labelEn: 'Pending Arbitration' },
  { key: 'mine', label: '我的投票', labelEn: 'My Vote' },
  { key: 'history', label: '已结束', labelEn: 'History' },
]

const now = new Date()
const mockVotes: VoteItem[] = [
  {
    id: 1,
    market: 'BTC 能在 2026 年底前突破 $150,000 吗？',
    image: '₿',
    status: 'active',
    currentResult: '是',
    currentPct: 72.3,
    endTime: new Date(now.getTime() + 2 * 3600000 + 14 * 60000 + 33000),
    stakeAmount: 10,
    totalVoters: 48,
    rewardPool: 200,
    maxWinners: 50,
  },
  {
    id: 2,
    market: 'ETH 2.0 质押年利率会超过 8%？',
    image: 'Ξ',
    status: 'active',
    currentResult: '否',
    currentPct: 58.1,
    endTime: new Date(now.getTime() + 45 * 60000 + 20000),
    stakeAmount: 10,
    totalVoters: 31,
    rewardPool: 150,
    maxWinners: 30,
  },
  {
    id: 3,
    market: '2026 年 FIFA 世界杯冠军将是？',
    subMarket: '巴西',
    image: '⚽',
    status: 'waiting',
    currentResult: '未知/50-50',
    currentPct: 33.3,
    endTime: new Date(now.getTime() + 24 * 3600000),
    stakeAmount: 10,
    totalVoters: 0,
    rewardPool: 500,
    maxWinners: 100,
  },
  {
    id: 4,
    market: '苹果公司将在 2026 年推出 AR 眼镜？',
    image: '🍎',
    status: 'challenge',
    currentResult: '是',
    currentPct: 65.0,
    endTime: new Date(now.getTime() + 12 * 3600000),
    stakeAmount: 10,
    totalVoters: 62,
    myVote: '是',
    challengeBy: 'Dav***',
    rewardPool: 300,
    maxWinners: 40,
  },
  {
    id: 5,
    market: '美联储在 2026 Q3 是否降息？',
    image: '💵',
    status: 'arbitration',
    currentResult: '是',
    currentPct: 80.2,
    endTime: new Date(now.getTime() + 6 * 3600000),
    stakeAmount: 10,
    totalVoters: 95,
    myVote: '是',
    challengeBy: 'Max***',
    rewardPool: 400,
    maxWinners: 60,
  },
  {
    id: 6,
    market: 'SOL 市值能超过 ETH？',
    image: '◎',
    status: 'ended',
    currentResult: '否',
    currentPct: 71.4,
    endTime: new Date(now.getTime() - 24 * 3600000),
    stakeAmount: 10,
    totalVoters: 120,
    myVote: '否',
    rewardPool: 600,
    maxWinners: 80,
  },
]

// Add "mine" copies
const myVoteItems = mockVotes.filter((v) => v.myVote)

const filteredVotes = computed(() => {
  let list: VoteItem[] = []
  if (activeTab.value === 'active')
    list = mockVotes.filter((v) => v.status === 'active' || v.status === 'waiting')
  else if (activeTab.value === 'coming') list = mockVotes.filter((v) => v.status === 'waiting')
  else if (activeTab.value === 'challenge') list = mockVotes.filter((v) => v.status === 'challenge')
  else if (activeTab.value === 'arbitration')
    list = mockVotes.filter((v) => v.status === 'arbitration')
  else if (activeTab.value === 'mine') list = myVoteItems
  else if (activeTab.value === 'history') list = mockVotes.filter((v) => v.status === 'ended')

  if (searchQuery.value) {
    list = list.filter((v) => v.market.toLowerCase().includes(searchQuery.value.toLowerCase()))
  }
  return list
})

const myStats = {
  accuracy: 68.5,
  active: 2,
  pendingChallenge: 1,
  pendingArbitration: 1,
  ended: 3,
  profit: 45.5,
  loss: -10,
  winCount: 2,
  loseCount: 1,
}

function formatCountdown(date: Date) {
  const diff = Math.max(0, date.getTime() - Date.now())
  const h = Math.floor(diff / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  const s = Math.floor((diff % 60000) / 1000)
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

const countdowns = ref<Record<number, string>>({})
function updateCountdowns() {
  mockVotes.forEach((v) => {
    countdowns.value[v.id] = formatCountdown(v.endTime)
  })
}
updateCountdowns()

let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  timer = setInterval(updateCountdowns, 1000)
})
onUnmounted(() => clearInterval(timer))

function statusLabel(status: VoteStatus) {
  const map: Record<VoteStatus, string> = {
    active: '进行中',
    waiting: '等待投票',
    challenge: '等待挑战',
    arbitration: '等待仲裁',
    ended: '已结束',
  }
  return map[status]
}

function statusColor(status: VoteStatus) {
  const map: Record<VoteStatus, string> = {
    active: 'var(--color-yes)',
    waiting: '#f59e0b',
    challenge: '#f97316',
    arbitration: '#ef4444',
    ended: '#64748b',
  }
  return map[status]
}

function openVote(item: VoteItem) {
  selectedOutcome.value = ''
  showVoteModal.value = item
}

function submitVote() {
  if (!selectedOutcome.value) return
  // Demo: just close
  showVoteModal.value = null
  alert(`投票成功！您投票：${selectedOutcome.value}`)
}

function openDetail(item: VoteItem) {
  detailTab.value = 'result'
  showDetailModal.value = item
}
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 py-8">
    <!-- Header -->
    <div class="flex items-center gap-3 mb-6">
      <div class="text-3xl">🗳️</div>
      <div>
        <h1 class="text-2xl font-bold text-white">{{ t('voting.title') }}</h1>
        <p class="text-slate-400 text-sm">{{ t('voting.subtitle') }}</p>
      </div>
    </div>

    <!-- Not validator: apply banner -->
    <template v-if="!isValidator">
      <div
        class="rounded-xl p-6 mb-8 flex flex-col sm:flex-row items-center gap-6"
        style="background: var(--color-surface); border: 1px solid var(--color-border)"
      >
        <div class="flex-1 space-y-3">
          <div class="flex items-center gap-2">
            <span class="text-xl">🔐</span>
            <span class="text-white font-semibold">{{ t('voting.apply_title') }}</span>
          </div>
          <p class="text-slate-400 text-sm">{{ t('voting.apply_desc1') }}</p>
          <div class="flex items-center gap-2">
            <span class="text-xl">🗳️</span>
            <span class="text-slate-300 text-sm">{{ t('voting.apply_desc2') }}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xl">🎁</span>
            <span class="text-slate-300 text-sm">{{ t('voting.apply_desc3') }}</span>
          </div>
        </div>
        <button
          class="px-6 py-3 rounded-xl font-bold text-white transition-all hover:opacity-90 whitespace-nowrap"
          style="background: var(--color-primary)"
          @click="showApplyModal = true"
        >
          {{ t('voting.apply_btn') }}
        </button>
      </div>
    </template>

    <!-- Validator stats -->
    <template v-else>
      <div
        class="rounded-xl p-5 mb-6 grid grid-cols-2 sm:grid-cols-4 gap-4"
        style="background: var(--color-surface); border: 1px solid var(--color-border)"
      >
        <div class="col-span-2 sm:col-span-1 flex flex-col items-center">
          <div class="text-xs text-slate-400 mb-1">{{ t('voting.accuracy') }}</div>
          <div class="text-3xl font-bold" style="color: var(--color-primary)">
            {{ myStats.accuracy }}%
          </div>
        </div>
        <div class="text-center">
          <div class="text-xs text-slate-400">{{ t('voting.active') }}</div>
          <div class="text-xl font-bold text-white">{{ myStats.active }}</div>
        </div>
        <div class="text-center">
          <div class="text-xs text-slate-400">{{ t('voting.pending_challenge') }}</div>
          <div class="text-xl font-bold text-white">{{ myStats.pendingChallenge }}</div>
        </div>
        <div class="text-center">
          <div class="text-xs text-slate-400">{{ t('voting.ended') }}</div>
          <div class="text-xl font-bold text-white">{{ myStats.ended }}</div>
        </div>
      </div>
    </template>

    <!-- Tabs -->
    <div class="flex gap-1 overflow-x-auto mb-6 pb-1 scrollbar-hide">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap"
        :style="
          activeTab === tab.key
            ? 'background: var(--color-primary); color: white'
            : 'background: var(--color-surface); color: #94a3b8; border: 1px solid var(--color-border)'
        "
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
        <span class="text-xs opacity-70 ml-1">{{ tab.labelEn }}</span>
      </button>
    </div>

    <!-- Search -->
    <div class="mb-4">
      <input
        v-model="searchQuery"
        type="text"
        :placeholder="t('voting.search_placeholder')"
        class="w-full px-4 py-2.5 rounded-lg text-sm text-white outline-none"
        style="background: var(--color-surface); border: 1px solid var(--color-border)"
      />
    </div>

    <!-- Vote List -->
    <div class="space-y-4">
      <div
        v-for="item in filteredVotes"
        :key="item.id"
        class="rounded-xl p-4 transition-all hover:border-purple-500/40 cursor-pointer"
        style="background: var(--color-surface); border: 1px solid var(--color-border)"
        @click="openDetail(item)"
      >
        <div class="flex items-start gap-3">
          <!-- Image -->
          <div
            class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
            style="background: #1e2130"
          >
            {{ item.image }}
          </div>
          <!-- Info -->
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-1">
              <span
                class="text-xs px-2 py-0.5 rounded-full font-medium"
                :style="`background: ${statusColor(item.status)}22; color: ${statusColor(item.status)}`"
              >
                {{ statusLabel(item.status) }}
              </span>
            </div>
            <div class="text-white text-sm font-medium truncate">{{ item.market }}</div>
            <div v-if="item.subMarket" class="text-slate-400 text-xs">{{ item.subMarket }}</div>
            <div class="flex items-center gap-4 mt-2">
              <div class="text-xs text-slate-400">
                {{ t('voting.current_result') }}：
                <span class="text-white font-medium"
                  >{{ item.currentResult }} {{ item.currentPct }}%</span
                >
              </div>
              <div class="text-xs text-slate-400">
                {{ t('voting.voters') }}：{{ item.totalVoters }}
              </div>
            </div>
            <div v-if="item.myVote" class="mt-1 text-xs" style="color: var(--color-yes)">
              {{ t('voting.my_vote') }}：{{ item.myVote }}
              <span v-if="item.challengeBy" class="text-orange-400 ml-2">
                {{ item.challengeBy }}{{ t('voting.challenged') }}
              </span>
            </div>
          </div>
          <!-- Time + Action -->
          <div class="flex flex-col items-end gap-2 flex-shrink-0">
            <div class="font-mono text-sm" :style="`color: ${statusColor(item.status)}`">
              {{ countdowns[item.id] }}
            </div>
            <button
              v-if="isValidator && item.status !== 'ended' && !item.myVote"
              class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all hover:opacity-90"
              style="background: var(--color-primary); color: white"
              @click.stop="openVote(item)"
            >
              {{ t('voting.vote_btn') }}
            </button>
            <span
              v-else-if="item.myVote"
              class="px-3 py-1.5 rounded-lg text-xs font-bold opacity-50 cursor-not-allowed"
              style="background: var(--color-border); color: #94a3b8"
            >
              {{ t('voting.voted') }}
            </span>
          </div>
        </div>
      </div>

      <div v-if="filteredVotes.length === 0" class="py-20 text-center text-slate-500">
        {{ t('voting.empty') }}
      </div>
    </div>

    <!-- ===== Apply Modal ===== -->
    <Teleport to="body">
      <div
        v-if="showApplyModal"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        style="background: rgba(0, 0, 0, 0.7)"
        @click.self="showApplyModal = false"
      >
        <div
          class="w-full max-w-md rounded-2xl p-6"
          style="background: var(--color-surface); border: 1px solid var(--color-border)"
        >
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-white font-bold text-lg">{{ t('voting.modal_apply_title') }}</h2>
            <button class="text-slate-400 hover:text-white text-xl" @click="showApplyModal = false">
              ✕
            </button>
          </div>
          <p class="text-slate-400 text-sm mb-6">{{ t('voting.modal_apply_desc') }}</p>
          <label class="flex items-center gap-3 cursor-pointer mb-6">
            <input v-model="applyAgreed" type="checkbox" class="w-4 h-4 accent-purple-500" />
            <span class="text-sm text-slate-300">{{ t('voting.modal_apply_agree') }}</span>
          </label>
          <div class="flex gap-3">
            <button
              class="flex-1 py-2.5 rounded-xl border text-slate-400 text-sm transition-all hover:text-white"
              style="border-color: var(--color-border)"
              @click="showApplyModal = false"
            >
              {{ t('voting.cancel') }}
            </button>
            <button
              class="flex-1 py-2.5 rounded-xl font-bold text-white text-sm transition-all"
              :class="
                applyAgreed ? 'opacity-100 hover:opacity-90' : 'opacity-30 cursor-not-allowed'
              "
              style="background: var(--color-primary)"
              :disabled="!applyAgreed"
              @click="
                () => {
                  if (applyAgreed) {
                    isValidator = true
                    showApplyModal = false
                    applyAgreed = false
                  }
                }
              "
            >
              {{ t('voting.apply_confirm') }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- ===== Vote Modal ===== -->
    <Teleport to="body">
      <div
        v-if="showVoteModal"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        style="background: rgba(0, 0, 0, 0.7)"
        @click.self="showVoteModal = null"
      >
        <div
          class="w-full max-w-md rounded-2xl p-6"
          style="background: var(--color-surface); border: 1px solid var(--color-border)"
        >
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-white font-bold text-lg">{{ t('voting.vote_modal_title') }}</h2>
            <button class="text-slate-400 hover:text-white text-xl" @click="showVoteModal = null">
              ✕
            </button>
          </div>
          <div class="flex items-center gap-3 mb-4">
            <div
              class="w-10 h-10 rounded-xl flex items-center justify-center text-2xl"
              style="background: #1e2130"
            >
              {{ showVoteModal.image }}
            </div>
            <div>
              <div class="text-white text-sm font-medium">{{ showVoteModal.market }}</div>
              <div v-if="showVoteModal.subMarket" class="text-slate-400 text-xs">
                {{ showVoteModal.subMarket }}
              </div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3 mb-4 text-sm">
            <div class="p-3 rounded-xl" style="background: #1e2130">
              <div class="text-slate-400 text-xs mb-1">{{ t('voting.current_result') }}</div>
              <div class="text-white font-semibold">
                {{ showVoteModal.currentResult }} {{ showVoteModal.currentPct }}%
              </div>
            </div>
            <div class="p-3 rounded-xl" style="background: #1e2130">
              <div class="text-slate-400 text-xs mb-1">{{ t('voting.stake_amount') }}</div>
              <div class="text-white font-semibold">${{ showVoteModal.stakeAmount }}</div>
            </div>
          </div>
          <div class="mb-5">
            <label class="block text-xs text-slate-400 mb-2">{{
              t('voting.select_outcome')
            }}</label>
            <select
              v-model="selectedOutcome"
              class="w-full px-3 py-2.5 rounded-xl text-sm text-white outline-none"
              style="background: #1e2130; border: 1px solid var(--color-border)"
            >
              <option value="" disabled>{{ t('voting.select_outcome') }}</option>
              <option value="是">是 (Yes)</option>
              <option value="否">否 (No)</option>
              <option value="未知/50-50">未知 / 50-50</option>
            </select>
          </div>
          <div class="flex gap-3">
            <button
              class="flex-1 py-2.5 rounded-xl border text-slate-400 text-sm"
              style="border-color: var(--color-border)"
              @click="showVoteModal = null"
            >
              {{ t('voting.cancel') }}
            </button>
            <button
              class="flex-1 py-2.5 rounded-xl font-bold text-white text-sm transition-all"
              :class="
                selectedOutcome ? 'opacity-100 hover:opacity-90' : 'opacity-30 cursor-not-allowed'
              "
              style="background: var(--color-primary)"
              :disabled="!selectedOutcome"
              @click="submitVote"
            >
              {{ t('voting.vote_btn') }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- ===== Detail Modal ===== -->
    <Teleport to="body">
      <div
        v-if="showDetailModal"
        class="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
        style="background: rgba(0, 0, 0, 0.7)"
        @click.self="showDetailModal = null"
      >
        <div
          class="w-full max-w-lg rounded-t-2xl sm:rounded-2xl max-h-[85vh] overflow-y-auto"
          style="background: var(--color-surface); border: 1px solid var(--color-border)"
        >
          <!-- Detail header -->
          <div
            class="sticky top-0 z-10 p-4"
            style="background: var(--color-surface); border-bottom: 1px solid var(--color-border)"
          >
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center gap-3">
                <div
                  class="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style="background: #1e2130"
                >
                  {{ showDetailModal.image }}
                </div>
                <div>
                  <div class="text-white text-sm font-semibold">{{ showDetailModal.market }}</div>
                  <div v-if="showDetailModal.subMarket" class="text-slate-400 text-xs">
                    {{ showDetailModal.subMarket }}
                  </div>
                </div>
              </div>
              <button
                class="text-slate-400 hover:text-white text-xl"
                @click="showDetailModal = null"
              >
                ✕
              </button>
            </div>
            <div class="flex gap-2">
              <button
                v-for="dt in ['result', 'details', 'rules'] as const"
                :key="dt"
                class="flex-1 py-1.5 rounded-lg text-xs font-medium transition-all"
                :style="
                  detailTab === dt
                    ? 'background: var(--color-primary); color: white'
                    : 'background: #1e2130; color: #94a3b8'
                "
                @click="detailTab = dt"
              >
                {{
                  dt === 'result'
                    ? t('voting.tab_result')
                    : dt === 'details'
                      ? t('voting.tab_details')
                      : t('voting.tab_rules')
                }}
              </button>
            </div>
          </div>

          <div class="p-4">
            <!-- Current Result tab -->
            <template v-if="detailTab === 'result'">
              <div class="mb-4">
                <div class="text-xs text-slate-400 mb-3">{{ t('voting.current_result') }}</div>
                <!-- Bar chart simulation -->
                <div class="space-y-3">
                  <div
                    v-for="(opt, idx) in [
                      {
                        label: '是',
                        pct: showDetailModal.currentPct,
                        count: Math.round(
                          (showDetailModal.totalVoters * showDetailModal.currentPct) / 100,
                        ),
                      },
                      {
                        label: '否',
                        pct: 100 - showDetailModal.currentPct - 5,
                        count: Math.round(
                          (showDetailModal.totalVoters * (100 - showDetailModal.currentPct - 5)) /
                            100,
                        ),
                      },
                      {
                        label: '未知/50-50',
                        pct: 5,
                        count: Math.round(showDetailModal.totalVoters * 0.05),
                      },
                    ]"
                    :key="idx"
                  >
                    <div class="flex justify-between text-xs mb-1">
                      <span class="text-slate-300">{{ opt.label }}</span>
                      <span class="text-slate-400"
                        >{{ opt.count }} 人 ({{ opt.pct.toFixed(1) }}%)</span
                      >
                    </div>
                    <div class="h-2 rounded-full" style="background: var(--color-border)">
                      <div
                        class="h-2 rounded-full transition-all"
                        :style="`width: ${opt.pct}%; background: ${idx === 0 ? 'var(--color-yes)' : idx === 1 ? 'var(--color-no)' : '#f59e0b'}`"
                      />
                    </div>
                  </div>
                </div>
                <div class="mt-4 text-xs text-slate-400">
                  {{ t('voting.voters') }}：{{ showDetailModal.totalVoters }}
                </div>
              </div>
              <!-- Vote status -->
              <div class="rounded-xl p-4 mt-4" style="background: #1e2130">
                <div class="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <div class="text-slate-400 mb-1">{{ t('voting.vote_status') }}</div>
                    <span
                      class="px-2 py-0.5 rounded-full"
                      :style="`background: ${statusColor(showDetailModal.status)}22; color: ${statusColor(showDetailModal.status)}`"
                      >{{ statusLabel(showDetailModal.status) }}</span
                    >
                  </div>
                  <div v-if="showDetailModal.myVote">
                    <div class="text-slate-400 mb-1">{{ t('voting.your_vote') }}</div>
                    <div class="text-white font-semibold">{{ showDetailModal.myVote }}</div>
                  </div>
                  <div v-if="showDetailModal.challengeBy">
                    <div class="text-slate-400 mb-1">{{ t('voting.challenge_status') }}</div>
                    <div class="text-orange-400 text-xs">
                      {{ showDetailModal.challengeBy }} {{ t('voting.challenged') }}
                    </div>
                  </div>
                </div>
              </div>
              <!-- Vote button in detail -->
              <div class="mt-4">
                <button
                  v-if="
                    isValidator && showDetailModal.status !== 'ended' && !showDetailModal.myVote
                  "
                  class="w-full py-3 rounded-xl font-bold text-white transition-all hover:opacity-90"
                  style="background: var(--color-primary)"
                  @click="
                    () => {
                      openVote(showDetailModal!)
                      showDetailModal = null
                    }
                  "
                >
                  {{ t('voting.vote_btn') }}
                </button>
              </div>
            </template>

            <!-- Details tab -->
            <template v-else-if="detailTab === 'details'">
              <div class="space-y-4 text-sm">
                <div>
                  <div class="text-slate-400 text-xs mb-1">{{ t('voting.description') }}</div>
                  <div class="text-slate-200 leading-relaxed">
                    本市场将由验证者投票决定最终结果。投票结束后，多数票决定胜负。若有成员对结果提出挑战，将进入「等待挑战」阶段，若挑战成功将进入仲裁。
                  </div>
                </div>
                <div>
                  <div class="text-slate-400 text-xs mb-1">{{ t('voting.voting_options') }}</div>
                  <div class="flex gap-2 flex-wrap">
                    <span
                      v-for="opt in ['是', '否', '未知/50-50']"
                      :key="opt"
                      class="px-3 py-1 rounded-full text-xs"
                      style="background: var(--color-border); color: #e2e8f0"
                      >{{ opt }}</span
                    >
                  </div>
                </div>
                <div>
                  <div class="text-slate-400 text-xs mb-1">{{ t('voting.timestamp') }}</div>
                  <div class="text-slate-300 font-mono text-xs">2026/06/01 08:00:00</div>
                </div>
              </div>
            </template>

            <!-- Rules tab -->
            <template v-else-if="detailTab === 'rules'">
              <div class="space-y-3 text-sm">
                <div class="grid grid-cols-2 gap-3">
                  <div class="p-3 rounded-xl" style="background: #1e2130">
                    <div class="text-slate-400 text-xs mb-1">{{ t('voting.reward_pool') }}</div>
                    <div class="text-white font-bold">${{ showDetailModal.rewardPool }}</div>
                  </div>
                  <div class="p-3 rounded-xl" style="background: #1e2130">
                    <div class="text-slate-400 text-xs mb-1">{{ t('voting.max_winners') }}</div>
                    <div class="text-white font-bold">{{ showDetailModal.maxWinners }}</div>
                  </div>
                  <div class="p-3 rounded-xl" style="background: #1e2130">
                    <div class="text-slate-400 text-xs mb-1">{{ t('voting.vote_stake') }}</div>
                    <div class="text-white font-bold">${{ showDetailModal.stakeAmount }}</div>
                  </div>
                  <div class="p-3 rounded-xl" style="background: #1e2130">
                    <div class="text-slate-400 text-xs mb-1">{{ t('voting.challenge_stake') }}</div>
                    <div class="text-white font-bold">$20</div>
                  </div>
                </div>
                <div class="p-3 rounded-xl text-xs text-slate-400" style="background: #1e2130">
                  {{ t('voting.rules_note') }}
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
