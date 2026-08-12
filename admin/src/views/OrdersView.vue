<script setup lang="ts">
import { computed, ref } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import { fetchOrders } from '../api/orders'

const { data: orders, isLoading } = useQuery({
  queryKey: ['orders'],
  queryFn: fetchOrders,
})

const marketFilter = ref('')
const statusFilter = ref('')

const marketOptions = computed(() => [...new Set((orders.value ?? []).map((o) => o.marketTitle))])

const filteredOrders = computed(() =>
  (orders.value ?? []).filter(
    (o) =>
      (!marketFilter.value || o.marketTitle === marketFilter.value) &&
      (!statusFilter.value || o.status === statusFilter.value),
  ),
)
</script>

<template>
  <div>
    <div style="display: flex; gap: 12px; margin-bottom: 16px">
      <el-select
        v-model="marketFilter"
        clearable
        :placeholder="$t('orders.filterMarket')"
        style="width: 260px"
      >
        <el-option v-for="m in marketOptions" :key="m" :label="m" :value="m" />
      </el-select>
      <el-select
        v-model="statusFilter"
        clearable
        :placeholder="$t('orders.filterStatus')"
        style="width: 160px"
      >
        <el-option label="filled" value="filled" />
        <el-option label="pending" value="pending" />
        <el-option label="cancelled" value="cancelled" />
      </el-select>
    </div>

    <el-table v-loading="isLoading" :data="filteredOrders" style="width: 100%" border>
      <el-table-column prop="marketTitle" :label="$t('orders.columnMarket')" min-width="220" />
      <el-table-column prop="userName" :label="$t('orders.columnUser')" width="120" />
      <el-table-column prop="action" :label="$t('orders.columnAction')" width="90" />
      <el-table-column prop="side" :label="$t('orders.columnSide')" width="80" />
      <el-table-column prop="price" :label="$t('orders.columnPrice')" width="80" />
      <el-table-column prop="amount" :label="$t('orders.columnAmount')" width="100" />
      <el-table-column :label="$t('orders.columnStatus')" width="100">
        <template #default="{ row }">
          <el-tag
            :type="
              row.status === 'filled' ? 'success' : row.status === 'pending' ? 'warning' : 'info'
            "
          >
            {{ row.status }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createdAt" :label="$t('orders.columnTime')" width="160" />
    </el-table>
  </div>
</template>
