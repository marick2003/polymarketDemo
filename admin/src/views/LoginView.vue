<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()
const { t } = useI18n()

const form = reactive({ username: 'admin', password: '' })
const loading = ref(false)

async function handleLogin() {
  if (!form.username || !form.password) {
    ElMessage.warning(t('auth.errorRequired'))
    return
  }

  loading.value = true
  await new Promise((r) => setTimeout(r, 400))
  loading.value = false

  if (form.username !== 'admin' || form.password !== 'admin') {
    ElMessage.error(t('auth.errorInvalid'))
    return
  }

  auth.login(form.username)
  const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
  router.push(redirect)
}
</script>

<template>
  <div
    style="
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--color-bg);
    "
  >
    <el-card style="width: 360px" shadow="always">
      <template #header>
        <div style="font-weight: 700; text-align: center">{{ $t('auth.title') }}</div>
      </template>
      <el-form :model="form" label-position="top" @submit.prevent="handleLogin">
        <el-form-item :label="$t('auth.username')">
          <el-input v-model="form.username" placeholder="admin" />
        </el-form-item>
        <el-form-item :label="$t('auth.password')">
          <el-input v-model="form.password" type="password" placeholder="admin" show-password />
        </el-form-item>
        <el-button type="primary" style="width: 100%" :loading="loading" @click="handleLogin">
          {{ $t('auth.login') }}
        </el-button>
      </el-form>
      <p style="margin-top: 12px; font-size: 12px; color: #9ca3af; text-align: center">
        {{ $t('auth.hint') }}
      </p>
    </el-card>
  </div>
</template>
