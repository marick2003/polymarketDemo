<script setup lang="ts">
import { useWalletStore } from '~/stores/wallet'
const wallet = useWalletStore()
const { locale, locales } = useI18n()
const { t } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const router = useRouter()
const route = useRoute()

const menuOpen = ref(false)

function changeLocale(code: string) {
  router.push(switchLocalePath(code))
}

const navLinks = computed(() => [
  { to: '/', label: t('nav.markets'), icon: '📊' },
  { to: '/portfolio', label: t('nav.portfolio'), icon: '💼' },
  { to: '/leaderboard', label: t('nav.leaderboard'), icon: '🏆' },
  { to: '/voting', label: t('nav.voting'), icon: '🗳️' },
])

watch(route, () => {
  menuOpen.value = false
})
</script>

<template>
  <div class="layout-root">
    <!-- Navbar -->
    <header class="navbar">
      <div class="navbar-inner">
        <!-- Logo -->
        <NuxtLink to="/" class="logo">
          <span>🔮</span>
          <span>PolyDemo</span>
        </NuxtLink>

        <!-- Desktop Nav -->
        <nav class="desktop-nav">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="desktop-nav-link"
            :class="{
              active: route.path === link.to || (link.to !== '/' && route.path.startsWith(link.to)),
            }"
          >
            <span>{{ link.icon }}</span>
            {{ link.label }}
          </NuxtLink>
        </nav>

        <!-- Right side -->
        <div class="navbar-right">
          <!-- Lang Switcher -->
          <select
            :value="locale"
            class="lang-select"
            @change="changeLocale(($event.target as HTMLSelectElement).value)"
          >
            <option v-for="l in locales" :key="l.code" :value="l.code">{{ l.name }}</option>
          </select>

          <!-- Wallet Button (desktop) -->
          <button
            class="wallet-btn desktop-wallet"
            :class="wallet.isConnected ? 'connected' : 'disconnected'"
            @click="wallet.toggleConnect"
          >
            <span v-if="wallet.isConnected">{{ wallet.shortAddress }}</span>
            <span v-else>{{ t('wallet.connect') }}</span>
          </button>

          <!-- Hamburger (mobile only) -->
          <button
            class="hamburger"
            :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
            @click="menuOpen = !menuOpen"
          >
            {{ menuOpen ? '✕' : '☰' }}
          </button>
        </div>
      </div>

      <!-- Mobile Menu Dropdown -->
      <div class="mobile-menu" :class="{ open: menuOpen }">
        <nav class="mobile-nav">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="mobile-nav-link"
            :class="{
              active: route.path === link.to || (link.to !== '/' && route.path.startsWith(link.to)),
            }"
          >
            <span class="mobile-nav-icon">{{ link.icon }}</span>
            {{ link.label }}
          </NuxtLink>

          <!-- Wallet button in mobile menu -->
          <div class="mobile-wallet-wrap">
            <button
              class="wallet-btn w-full"
              :class="wallet.isConnected ? 'connected' : 'disconnected'"
              @click="wallet.toggleConnect"
            >
              <span v-if="wallet.isConnected">{{ wallet.shortAddress }}</span>
              <span v-else>{{ t('wallet.connect') }}</span>
            </button>
          </div>
        </nav>
      </div>
    </header>

    <main class="layout-main">
      <slot />
    </main>

    <footer class="layout-footer">PolyDemo · Prediction Market DApp · Demo Site</footer>
  </div>
</template>

<style scoped>
/* ── Layout ─────────────────────────────── */
.layout-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-bg);
}
.layout-main {
  flex: 1;
}
.layout-footer {
  padding: 24px 0;
  text-align: center;
  font-size: 12px;
  color: #475569;
  border-top: 1px solid var(--color-border);
}

/* ── Navbar ─────────────────────────────── */
.navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}
.navbar-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 16px;
  height: 64px;
  display: flex;
  align-items: center;
  gap: 16px;
}

/* ── Logo ────────────────────────────────── */
.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 20px;
  color: white;
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
}

/* ── Desktop Nav ─────────────────────────── */
.desktop-nav {
  display: none; /* mobile: hidden */
  flex: 1;
  align-items: stretch;
  height: 100%;
  gap: 4px;
}
.desktop-nav-link {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 16px;
  height: 100%;
  font-size: 14px;
  font-weight: 500;
  color: #94a3b8;
  text-decoration: none;
  white-space: nowrap;
  position: relative;
  transition: color 0.2s;
}
.desktop-nav-link:hover {
  color: white;
}
.desktop-nav-link.active {
  color: white;
}
.desktop-nav-link.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 16px;
  right: 16px;
  height: 2px;
  background: var(--color-primary);
  border-radius: 2px 2px 0 0;
}

/* ── Right side ─────────────────────────── */
.navbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
  margin-left: auto;
}

/* ── Lang Select ─────────────────────────── */
.lang-select {
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 6px;
  cursor: pointer;
  color: #cbd5e1;
  background: var(--color-border);
  border: none;
  outline: none;
}

/* ── Wallet Button ───────────────────────── */
.wallet-btn {
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: opacity 0.2s;
  white-space: nowrap;
}
.wallet-btn:hover {
  opacity: 0.85;
}
.wallet-btn.disconnected {
  background: var(--color-primary);
  color: white;
}
.wallet-btn.connected {
  background: var(--color-border);
  color: #e2e8f0;
}

/* ── Hamburger ───────────────────────────── */
.hamburger {
  display: flex; /* mobile: show */
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: none;
  background: var(--color-border);
  color: #cbd5e1;
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;
  transition: color 0.2s;
}
.hamburger:hover {
  color: white;
}

/* ── Desktop wallet hidden on mobile ─────── */
.desktop-wallet {
  display: none;
}

/* ── Mobile Menu ─────────────────────────── */
.mobile-menu {
  overflow: hidden;
  max-height: 0;
  opacity: 0;
  transition:
    max-height 0.3s ease,
    opacity 0.3s ease;
  border-top: 1px solid var(--color-border);
}
.mobile-menu.open {
  max-height: 400px;
  opacity: 1;
}
.mobile-nav {
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mobile-nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  color: #94a3b8;
  text-decoration: none;
  transition:
    background 0.2s,
    color 0.2s;
}
.mobile-nav-link:hover {
  color: white;
}
.mobile-nav-link.active {
  background: rgba(108, 99, 255, 0.15);
  color: white;
}
.mobile-nav-icon {
  font-size: 18px;
}
.mobile-wallet-wrap {
  padding: 8px 0 4px;
}
.w-full {
  width: 100%;
}

/* ── ≥ 768px: switch to desktop layout ──── */
@media (min-width: 768px) {
  .desktop-nav {
    display: flex !important;
  }
  .desktop-wallet {
    display: flex !important;
  }
  .hamburger {
    display: none !important;
  }
  .mobile-menu {
    display: none !important;
  }
}
</style>
