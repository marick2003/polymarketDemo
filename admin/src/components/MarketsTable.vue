<script setup lang="ts">
import { ref } from 'vue'
import { formatPrice, formatVolume, type Market } from '@polymarket/shared'

defineProps<{
  markets: Market[] | undefined
  loading?: boolean
}>()

const emit = defineEmits<{
  resolve: [id: string, outcome: 'YES' | 'NO']
  reopen: [id: string]
}>()

const dialogVisible = ref(false)
const activeMarket = ref<Market | null>(null)
const selectedOutcome = ref<'YES' | 'NO'>('YES')

function openResolveDialog(market: Market) {
  activeMarket.value = market
  selectedOutcome.value = 'YES'
  dialogVisible.value = true
}

function confirmResolve() {
  if (!activeMarket.value) return
  emit('resolve', activeMarket.value.id, selectedOutcome.value)
  dialogVisible.value = false
}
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
    <el-table-column label="狀態" width="110">
      <template #default="{ row }">
        <el-tag :type="row.resolved ? 'info' : 'success'">
          {{ row.resolved ? `已結算 (${row.outcome})` : '進行中' }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column :label="$t('markets.columnAction')" width="140" fixed="right">
      <template #default="{ row }">
        <el-button v-if="!row.resolved" size="small" type="primary" @click="openResolveDialog(row)">
          {{ $t('markets.resolve') }}
        </el-button>
        <el-button v-else size="small" @click="emit('reopen', row.id)">
          {{ $t('markets.reopen') }}
        </el-button>
      </template>
    </el-table-column>
  </el-table>

  <el-dialog v-model="dialogVisible" :title="$t('markets.resolveDialogTitle')" width="360px">
    <p style="margin-bottom: 12px; color: #6b7280; font-size: 13px">{{ activeMarket?.title }}</p>
    <el-radio-group v-model="selectedOutcome">
      <el-radio value="YES">YES</el-radio>
      <el-radio value="NO">NO</el-radio>
    </el-radio-group>
    <template #footer>
      <el-button @click="dialogVisible = false">{{ $t('markets.cancel') }}</el-button>
      <el-button type="primary" @click="confirmResolve">{{
        $t('markets.resolveConfirm')
      }}</el-button>
    </template>
  </el-dialog>
</template>
