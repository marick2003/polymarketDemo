<template>
  <div class="q-pa-md max-w-7xl mx-auto py-8">
    <div class="text-h4 q-mb-md text-white">Quasar UI Components Demo</div>
    <p class="text-slate-400 q-mb-xl">
      Here is a showcase of different Quasar components integrated into this Nuxt project.
    </p>

    <div class="q-col-gutter-md row">
      <!-- Buttons & Notifications -->
      <div class="col-12 col-md-6">
        <q-card
          class="bg-dark text-white q-mb-md"
          bordered
          flat
          style="border-color: var(--color-border)"
        >
          <q-card-section>
            <div class="text-h6">Buttons & Notifications</div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn
              color="primary"
              label="Primary Button"
              @click="showNotification('Primary clicked!')"
            />
            <q-btn
              color="secondary"
              label="Secondary"
              @click="showNotification('Secondary clicked!', 'secondary')"
            />
            <q-btn
              outline
              color="positive"
              label="Outline Positive"
              @click="showNotification('Success!', 'positive')"
            />
            <q-btn
              flat
              color="negative"
              label="Flat Negative"
              icon="delete"
              @click="showNotification('Deleted!', 'negative')"
            />
            <q-btn
              round
              color="info"
              icon="info"
              @click="showNotification('Info button clicked', 'info')"
            />
          </q-card-section>
        </q-card>
      </div>

      <!-- Form Inputs -->
      <div class="col-12 col-md-6">
        <q-card
          class="bg-dark text-white q-mb-md"
          bordered
          flat
          style="border-color: var(--color-border)"
        >
          <q-card-section>
            <div class="text-h6">Form Inputs</div>
          </q-card-section>
          <q-card-section class="q-gutter-md">
            <q-input
              v-model="text"
              outlined
              dark
              label="Standard Input"
              placeholder="Type something..."
              color="primary"
            />
            <q-select
              v-model="selectedOption"
              :options="['Option 1', 'Option 2', 'Option 3']"
              outlined
              dark
              label="Select Option"
            />
            <div class="row q-gutter-sm items-center">
              <q-toggle v-model="toggle" color="primary" label="Toggle Me" dark />
              <q-checkbox v-model="checkbox" color="secondary" label="Checkbox" dark />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Card & Badges & Progress -->
      <div class="col-12 col-md-6">
        <q-card
          class="bg-dark text-white q-mb-md"
          bordered
          flat
          style="border-color: var(--color-border)"
        >
          <q-card-section>
            <div class="row items-center justify-between">
              <div class="text-h6">Market Card Example</div>
              <q-badge color="primary" class="q-pa-xs">Politics</q-badge>
            </div>
            <div class="text-subtitle2 text-slate-400 q-mt-sm">Will this demo work flawlessly?</div>
          </q-card-section>

          <q-card-section>
            <div class="q-mb-sm flex justify-between text-caption">
              <span>YES</span>
              <span class="text-positive font-bold">75%</span>
            </div>
            <q-linear-progress
              :value="0.75"
              color="positive"
              track-color="grey-8"
              size="8px"
              class="rounded-borders"
            />

            <div class="q-mt-md q-mb-sm flex justify-between text-caption">
              <span>NO</span>
              <span class="text-negative font-bold">25%</span>
            </div>
            <q-linear-progress
              :value="0.25"
              color="negative"
              track-color="grey-8"
              size="8px"
              class="rounded-borders"
            />
          </q-card-section>

          <q-card-actions align="right">
            <q-btn flat label="View Market" color="primary" />
            <q-btn label="Trade" color="primary" @click="tradeDialog = true" />
          </q-card-actions>
        </q-card>
      </div>

      <!-- Loading State & Spinners -->
      <div class="col-12 col-md-6">
        <q-card
          class="bg-dark text-white q-mb-md"
          bordered
          flat
          style="border-color: var(--color-border)"
        >
          <q-card-section>
            <div class="text-h6">Spinners & Loading</div>
          </q-card-section>
          <q-card-section class="q-gutter-md flex items-center">
            <q-spinner color="primary" size="3em" />
            <q-spinner-dots color="secondary" size="3em" />
            <q-spinner-pie color="positive" size="3em" />
            <q-btn :loading="loading" color="primary" @click="simulateLoading">
              Click to load
              <template v-slot:loading>
                <q-spinner-facebook />
              </template>
            </q-btn>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <!-- Dialog / Modal Example -->
    <q-dialog v-model="tradeDialog" persistent>
      <q-card
        class="bg-dark text-white"
        style="min-width: 350px; border: 1px solid var(--color-border)"
      >
        <q-card-section>
          <div class="text-h6">Place Order</div>
        </q-card-section>

        <q-card-section class="q-pt-none">
          <q-input
            v-model="amount"
            type="number"
            outlined
            dark
            label="Amount (USD)"
            autofocus
            @keyup.enter="tradeDialog = false"
          />
        </q-card-section>

        <q-card-actions align="right" class="text-primary">
          <q-btn flat label="Cancel" v-close-popup />
          <q-btn label="Confirm" color="primary" @click="confirmTrade" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()

// State variables
const text = ref('')
const selectedOption = ref(null)
const toggle = ref(false)
const checkbox = ref(true)
const tradeDialog = ref(false)
const amount = ref('')
const loading = ref(false)

useHead({
  title: 'Quasar Demo',
})

// Methods
const showNotification = (message: string, type = 'primary') => {
  $q.notify({
    message,
    color: type,
    position: 'top-right',
    icon: type === 'positive' ? 'check_circle' : type === 'negative' ? 'warning' : 'info',
  })
}

const simulateLoading = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 2000)
}

const confirmTrade = () => {
  if (!amount.value) return
  $q.notify({
    message: `Successfully placed order for $${amount.value}`,
    color: 'positive',
    icon: 'check',
  })
  amount.value = ''
}
</script>

<style scoped>
/* Scoped styles to ensure dark theme cards match the app's look */
.bg-dark {
  background-color: var(--color-surface) !important;
}
</style>
