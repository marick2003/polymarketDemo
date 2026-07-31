<script setup lang="ts">
import { formatPrice, formatVolume, type Market } from '@polymarket/shared'

defineProps<{
  markets: Market[] | undefined
  loading?: boolean
}>()
</script>

<template>
  <el-table v-loading="loading" :data="markets" style="width: 100%" border>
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
</template>
