<script setup lang="ts">
import { computed } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import BigNumber from 'bignumber.js'
import dayjs from 'dayjs'
import { formatVolume } from '@polymarket/shared'
import { fetchMarkets } from '../api/markets'

const { data: markets, isLoading } = useQuery({
  queryKey: ['markets'],
  queryFn: fetchMarkets,
})

const totalVolume = computed(() =>
  (markets.value ?? []).reduce((sum, m) => sum.plus(m.volume), new BigNumber(0)).toNumber(),
)

const resolvedCount = computed(() => (markets.value ?? []).filter((m) => m.resolved).length)
const updatedAt = computed(() => dayjs().format('YYYY-MM-DD HH:mm:ss'))
</script>

<template>
  <div>
    <p style="color: #9ca3af; font-size: 13px; margin-bottom: 1.5rem">
      {{ $t('dashboard.subtitle') }} · {{ updatedAt }}
    </p>

    <el-row :gutter="16">
      <el-col :span="6">
        <el-card v-loading="isLoading" shadow="never">
          <div style="color: #9ca3af; font-size: 13px">{{ $t('dashboard.statMarkets') }}</div>
          <div style="font-size: 28px; font-weight: 700; margin-top: 4px">
            {{ markets?.length ?? 0 }}
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card v-loading="isLoading" shadow="never">
          <div style="color: #9ca3af; font-size: 13px">{{ $t('dashboard.statResolved') }}</div>
          <div style="font-size: 28px; font-weight: 700; margin-top: 4px">
            {{ resolvedCount }}
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never">
          <div style="color: #9ca3af; font-size: 13px">{{ $t('dashboard.statUsers') }}</div>
          <div style="font-size: 28px; font-weight: 700; margin-top: 4px">128</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card v-loading="isLoading" shadow="never">
          <div style="color: #9ca3af; font-size: 13px">{{ $t('dashboard.statVolume') }}</div>
          <div style="font-size: 28px; font-weight: 700; margin-top: 4px">
            {{ formatVolume(totalVolume) }}
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>
