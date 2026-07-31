<script setup lang="ts">
import dayjs from 'dayjs'

interface UserRow {
  id: number
  name: string
  email: string
  role: string
  active: boolean
  joinedAt: string
}

const users: UserRow[] = [
  {
    id: 1,
    name: 'Alice Chen',
    email: 'alice@example.com',
    role: 'Admin',
    active: true,
    joinedAt: '2025-11-02',
  },
  {
    id: 2,
    name: 'Bob Lin',
    email: 'bob@example.com',
    role: 'Operator',
    active: true,
    joinedAt: '2026-01-18',
  },
  {
    id: 3,
    name: 'Cathy Wu',
    email: 'cathy@example.com',
    role: 'Viewer',
    active: false,
    joinedAt: '2026-03-30',
  },
]

function formatJoinedAt(date: string) {
  return dayjs(date).format('YYYY/MM/DD')
}
</script>

<template>
  <div>
    <p style="color: #6b7280; font-size: 13px; margin-bottom: 1rem">
      {{ $t('users.subtitle') }}
    </p>

    <el-table :data="users" style="width: 100%" border>
      <el-table-column prop="name" :label="$t('users.columnName')" min-width="140" />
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
    </el-table>
  </div>
</template>
