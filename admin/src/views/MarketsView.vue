<script setup lang="ts">
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { TestComponent, type Market } from '@polymarket/shared'
import { fetchMarkets, reopenMarket, resolveMarket } from '../api/markets'
import MarketsTable from '../components/MarketsTable.vue'

const queryClient = useQueryClient()

const { data: markets, isLoading } = useQuery({
  queryKey: ['markets'],
  queryFn: fetchMarkets,
})

function patchMarket(updated: Market) {
  queryClient.setQueryData<Market[]>(['markets'], (old) =>
    old?.map((m) => (m.id === updated.id ? updated : m)),
  )
}

const { mutate: doResolve } = useMutation({
  mutationFn: ({ id, outcome }: { id: string; outcome: 'YES' | 'NO' }) =>
    resolveMarket(id, outcome),
  onSuccess: patchMarket,
})

const { mutate: doReopen } = useMutation({
  mutationFn: (id: string) => reopenMarket(id),
  onSuccess: patchMarket,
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
    <MarketsTable
      :markets="markets"
      :loading="isLoading"
      @resolve="(id, outcome) => doResolve({ id, outcome })"
      @reopen="(id) => doReopen(id)"
    />
  </div>
</template>
