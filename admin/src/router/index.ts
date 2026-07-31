import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: () => import('../views/DashboardView.vue'),
      meta: { titleKey: 'menu.dashboard' },
    },
    {
      path: '/markets',
      name: 'markets',
      component: () => import('../views/MarketsView.vue'),
      meta: { titleKey: 'menu.markets' },
    },
    {
      path: '/users',
      name: 'users',
      component: () => import('../views/UsersView.vue'),
      meta: { titleKey: 'menu.users' },
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('../views/SettingsView.vue'),
      meta: { titleKey: 'menu.settings' },
    },
  ],
})

export default router
