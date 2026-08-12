<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import dayjs from 'dayjs'
import { fetchUsers, setUserActive } from '../api/users'
import { fetchOrders } from '../api/orders'
import type { AdminUser } from '../types'

const props = defineProps<{ id: string }>()
const router = useRouter()
const queryClient = useQueryClient()

const userId = computed(() => Number(props.id))

const { data: users } = useQuery({ queryKey: ['users'], queryFn: fetchUsers })
const user = computed(() => users.value?.find((u) => u.id === userId.value))

const { data: orders, isLoading: ordersLoading } = useQuery({
  queryKey: ['orders'],
  queryFn: fetchOrders,
})
const userOrders = computed(
  () => orders.value?.filter((o) => o.userName === user.value?.name) ?? [],
)

const { mutate: toggleActive, isPending } = useMutation({
  mutationFn: ({ id, active }: { id: number; active: boolean }) => setUserActive(id, active),
  onSuccess: (updated) => {
    queryClient.setQueryData<AdminUser[]>(['users'], (old) =>
      old?.map((u) => (u.id === updated.id ? updated : u)),
    )
  },
})

function formatJoinedAt(date: string) {
  return dayjs(date).format('YYYY/MM/DD')
}
</script>

<template>
  <div v-if="user">
    <el-button text style="margin-bottom: 12px" @click="router.push('/users')">
      ← {{ $t('users.title') }}
    </el-button>

    <el-card shadow="never" style="margin-bottom: 16px">
      <div style="display: flex; justify-content: space-between; align-items: center">
        <div>
          <div style="font-size: 18px; font-weight: 700">{{ user.name }}</div>
          <div style="color: #9ca3af; font-size: 13px; margin-top: 4px">{{ user.email }}</div>
          <div style="color: #9ca3af; font-size: 13px; margin-top: 4px">
            {{ $t('users.columnRole') }}：{{ user.role }} · {{ $t('users.columnJoinedAt') }}：{{
              formatJoinedAt(user.joinedAt)
            }}
          </div>
        </div>
        <div style="text-align: right">
          <div style="margin-bottom: 8px">
            <el-tag :type="user.active ? 'success' : 'info'">
              {{ user.active ? $t('users.statusActive') : $t('users.statusDisabled') }}
            </el-tag>
          </div>
          <el-button
            size="small"
            :type="user.active ? 'danger' : 'success'"
            :loading="isPending"
            @click="toggleActive({ id: user.id, active: !user.active })"
          >
            {{ user.active ? $t('users.suspend') : $t('users.unsuspend') }}
          </el-button>
        </div>
      </div>
    </el-card>

    <h3 style="font-size: 14px; font-weight: 700; margin-bottom: 8px">
      {{ $t('orders.title') }}
    </h3>
    <el-table v-loading="ordersLoading" :data="userOrders" style="width: 100%" border>
      <el-table-column prop="marketTitle" :label="$t('orders.columnMarket')" min-width="220" />
      <el-table-column prop="action" :label="$t('orders.columnAction')" width="90" />
      <el-table-column prop="side" :label="$t('orders.columnSide')" width="80" />
      <el-table-column prop="price" :label="$t('orders.columnPrice')" width="80" />
      <el-table-column prop="amount" :label="$t('orders.columnAmount')" width="100" />
      <el-table-column prop="status" :label="$t('orders.columnStatus')" width="100" />
      <el-table-column prop="createdAt" :label="$t('orders.columnTime')" width="160" />
    </el-table>
  </div>
</template>
