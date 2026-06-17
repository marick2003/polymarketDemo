<script setup lang="ts">
import { useWalletStore } from '~/stores/wallet'
const wallet = useWalletStore()
const { locale, locales } = useI18n()
const { t } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const router = useRouter()

function changeLocale(code: string) {
  console.log(code)
  router.push(switchLocalePath(code))
}
</script>

<template>
  <div class="min-h-screen flex flex-col" style="background: var(--color-bg)">
    <!-- Navbar -->
    <header
      class="sticky top-0 z-50 border-b"
      style="background: var(--color-surface); border-color: var(--color-border)"
    >
      <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <NuxtLink to="/" class="flex items-center gap-2 font-bold text-xl text-white">
          <span class="text-2xl">🔮</span>
          <span>PolyDemo</span>
        </NuxtLink>

        <nav class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
          <NuxtLink to="/" class="hover:text-white transition-colors">{{
            t('nav.markets')
          }}</NuxtLink>
          <NuxtLink to="/portfolio" class="hover:text-white transition-colors">{{
            t('nav.portfolio')
          }}</NuxtLink>
        </nav>

        <div class="flex items-center gap-3">
          <!-- Lang Switcher -->
          <select
            :value="locale"
            class="text-xs px-2 py-1 rounded cursor-pointer text-slate-300"
            style="background: var(--color-border)"
            @change="changeLocale(($event.target as HTMLSelectElement).value)"
          >
            <option v-for="l in locales" :key="l.code" :value="l.code">{{ l.name }}</option>
          </select>

          <!-- Wallet Button -->
          <button
            class="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
            :style="
              wallet.isConnected
                ? 'background: var(--color-border); color: #e2e8f0'
                : 'background: var(--color-primary); color: white'
            "
            @click="wallet.toggleConnect"
          >
            <span v-if="wallet.isConnected">{{ wallet.shortAddress }}</span>
            <span v-else>{{ t('wallet.connect') }}</span>
          </button>
        </div>
      </div>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer
      class="py-6 text-center text-xs text-slate-600 border-t"
      style="border-color: var(--color-border)"
    >
      PolyDemo · Prediction Market DApp · Demo Site
    </footer>
  </div>
</template>
