<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { TestComponent } from '@polymarket/shared'
import { fetchMarkets } from '../api/markets'
import MarketsTable from '../components/MarketsTable.vue'

const { data: markets, isLoading } = useQuery({
  queryKey: ['markets'],
  queryFn: fetchMarkets,
})
</script>

<template>
  <div>
    <p style="color: #6b7280; font-size: 13px; margin-bottom: 1rem">
      {{ $t('markets.subtitlePrefix') }} <code>@polymarket/shared</code
      >{{ $t('markets.subtitleSuffix') }}
    </p>
    <TestComponent />
    <div style="height: 1rem" />
    <MarketsTable :markets="markets" :loading="isLoading" />
  </div>
</template>
