<script setup lang="ts">
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { useRouter } from 'vue-router'
import dayjs from 'dayjs'
import { fetchUsers, setUserActive } from '../api/users'
import type { AdminUser } from '../types'

const router = useRouter()
const queryClient = useQueryClient()

const { data: users, isLoading } = useQuery({
  queryKey: ['users'],
  queryFn: fetchUsers,
})

const { mutate: toggleActive } = useMutation({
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

function goDetail(row: AdminUser) {
  router.push(`/users/${row.id}`)
}
</script>

<template>
  <div>
    <p style="color: #6b7280; font-size: 13px; margin-bottom: 1rem">{{ $t('users.subtitle') }}</p>

    <el-table v-loading="isLoading" :data="users" style="width: 100%" border>
      <el-table-column prop="name" :label="$t('users.columnName')" min-width="140">
        <template #default="{ row }">
          <el-link type="primary" :underline="false" @click="goDetail(row)">
            {{ row.name }}
          </el-link>
        </template>
      </el-table-column>
      <el-table-column prop="email" :label="$t('users.columnEmail')" min-width="200" />
      <el-table-column prop="role" :label="$t('users.columnRole')" width="120" />
      <el-table-column :label="$t('users.columnStatus')" width="100">
        <template #default="{ row }">
          <el-tag :type="row.active ? 'success' : 'info'">
            {{ row.active ? $t('users.statusActive') : $t('users.statusDisabled') }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column :label="$t('users.columnJoinedAt')" width="140">
        <template #default="{ row }">{{ formatJoinedAt(row.joinedAt) }}</template>
      </el-table-column>
      <el-table-column :label="$t('users.columnAction')" width="120" fixed="right">
        <template #default="{ row }">
          <el-button
            size="small"
            :type="row.active ? 'danger' : 'success'"
            text
            @click="toggleActive({ id: row.id, active: !row.active })"
          >
            {{ row.active ? $t('users.suspend') : $t('users.unsuspend') }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
