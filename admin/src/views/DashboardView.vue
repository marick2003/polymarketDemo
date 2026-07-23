<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { formatPrice, formatVolume, TestComponent } from '@polymarket/shared'
import { fetchMarkets } from '../api/markets'
const { data: markets, isLoading } = useQuery({
  queryKey: ['markets'],
  queryFn: fetchMarkets,
})
</script>

<template>
  <main style="padding: 2rem">
    <h1>{{ $t('dashboard.title') }}</h1>
    <p style="color: #9ca3af; margin-bottom: 1.5rem">{{ $t('dashboard.subtitle') }}</p>

    <p style="color: #6b7280; font-size: 13px; margin-bottom: 0.75rem">
      以下表格資料型別（<code>Market</code>）與格式化函式（<code>formatPrice</code> /
      <code>formatVolume</code>）皆來自 workspace 共用套件 <code>@polymarket/shared</code>，與
      <code>demo</code> 專案共用同一份定義。
    </p>
    <TestComponent />
    <el-table v-loading="isLoading" :data="markets" style="width: 100%" border>
      <el-table-column prop="title" label="市場" min-width="240" />
      <el-table-column prop="category" label="分類" width="100" />
      <el-table-column label="YES 價格" width="110">
        <template #default="{ row }">{{ formatPrice(row.yesPrice) }}</template>
      </el-table-column>
      <el-table-column label="NO 價格" width="110">
        <template #default="{ row }">{{ formatPrice(row.noPrice) }}</template>
      </el-table-column>
      <el-table-column label="成交量" width="120">
        <template #default="{ row }">{{ formatVolume(row.volume) }}</template>
      </el-table-column>
      <el-table-column label="狀態" width="100">
        <template #default="{ row }">
          <el-tag :type="row.resolved ? 'info' : 'success'">
            {{ row.resolved ? '已結算' : '進行中' }}
          </el-tag>
        </template>
      </el-table-column>
    </el-table>
  </main>
</template>
