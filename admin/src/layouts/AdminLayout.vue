<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { List, Odometer, Setting, SwitchButton, TrendCharts, User } from '@element-plus/icons-vue'
import { useAuthStore } from '../stores/auth'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

function handleLogout() {
  auth.logout()
  router.push('/login')
}
</script>

<template>
  <el-container style="height: 100vh">
    <el-aside
      width="200px"
      style="background: var(--color-surface); border-right: 1px solid var(--color-border)"
    >
      <div style="padding: 16px; font-weight: 700; color: #fff">Admin</div>
      <el-menu
        :default-active="route.path"
        router
        background-color="transparent"
        text-color="#c9cdd4"
        active-text-color="#6c63ff"
      >
        <el-menu-item index="/">
          <el-icon><Odometer /></el-icon>
          <span>{{ $t('menu.dashboard') }}</span>
        </el-menu-item>
        <el-menu-item index="/markets">
          <el-icon><TrendCharts /></el-icon>
          <span>{{ $t('menu.markets') }}</span>
        </el-menu-item>
        <el-menu-item index="/orders">
          <el-icon><List /></el-icon>
          <span>{{ $t('menu.orders') }}</span>
        </el-menu-item>
        <el-menu-item index="/users">
          <el-icon><User /></el-icon>
          <span>{{ $t('menu.users') }}</span>
        </el-menu-item>
        <el-menu-item index="/settings">
          <el-icon><Setting /></el-icon>
          <span>{{ $t('menu.settings') }}</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header
        style="
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--color-border);
        "
      >
        <span style="font-weight: 600">{{ $t(route.meta.titleKey ?? 'menu.dashboard') }}</span>
        <div style="display: flex; align-items: center; gap: 12px">
          <span style="color: #9ca3af; font-size: 13px">{{ auth.username }}</span>
          <el-button size="small" text :icon="SwitchButton" @click="handleLogout">
            {{ $t('common.logout') }}
          </el-button>
        </div>
      </el-header>
      <el-main>
        <RouterView />
      </el-main>
    </el-container>
  </el-container>
</template>
