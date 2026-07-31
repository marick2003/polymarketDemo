<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const form = reactive({
  siteName: 'Polymarket Admin',
  defaultLocale: 'zh-CN',
  notify: true,
})

function handleSave() {
  ElMessage.success(t('settings.saved'))
}
</script>

<template>
  <div>
    <p style="color: #6b7280; font-size: 13px; margin-bottom: 1rem">
      {{ $t('settings.subtitle') }}
    </p>

    <el-form :model="form" label-width="140px" style="max-width: 480px">
      <el-form-item :label="$t('settings.siteName')">
        <el-input v-model="form.siteName" />
      </el-form-item>
      <el-form-item :label="$t('settings.defaultLocale')">
        <el-select v-model="form.defaultLocale" style="width: 100%">
          <el-option label="简体中文" value="zh-CN" />
          <el-option label="English" value="en" />
        </el-select>
      </el-form-item>
      <el-form-item :label="$t('settings.notify')">
        <el-switch v-model="form.notify" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSave">{{ $t('settings.save') }}</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
