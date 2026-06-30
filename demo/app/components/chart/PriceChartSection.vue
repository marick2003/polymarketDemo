<script setup lang="ts">
import { use } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, MarkPointComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import VChart from 'vue-echarts'
import type { Market } from '#shared/types/market'

use([LineChart, GridComponent, TooltipComponent, MarkPointComponent, CanvasRenderer])

defineProps<{ market: Market }>()

type TimeRange = '1H' | '6H' | '1D' | 'MAX'
const activeRange = ref<TimeRange>('MAX')
const ranges: TimeRange[] = ['1H', '6H', '1D', 'MAX']

// Generate mock intraday tick data (30 points)
function genTicks(count = 30, baseProb = 0.42): { time: string; val: number }[] {
  const now = Date.now()
  const result = []
  let p = baseProb - 0.12
  for (let i = count; i >= 0; i--) {
    const ts = new Date(now - i * 30000) // 30s intervals
    const hh = String(ts.getHours()).padStart(2, '0')
    const mm = String(ts.getMinutes()).padStart(2, '0')
    const ss = String(ts.getSeconds()).padStart(2, '0')
    p = Math.max(0.2, Math.min(0.68, p + (Math.random() - 0.47) * 0.03))
    result.push({ time: `${hh}:${mm}:${ss}`, val: +(p * 100).toFixed(1) })
  }
  return result
}

const ticks = ref(genTicks())

const chartOption = computed(() => {
  const times = ticks.value.map((t) => t.time)
  const vals = ticks.value.map((t) => t.val)
  const lastVal = vals[vals.length - 1]

  return {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#fff',
      borderColor: '#e8e8e8',
      textStyle: { color: '#1a1a1a', fontSize: 12 },
      formatter: (p: { value: number }[]) => `${p[0].value}%`,
    },
    grid: { left: 0, right: 46, top: 10, bottom: 28, containLabel: false },
    xAxis: {
      type: 'category',
      data: times,
      boundaryGap: false,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: '#bbbbbb',
        fontSize: 10,
        showMinLabel: true,
        showMaxLabel: true,
        interval: Math.floor(times.length / 2),
      },
      splitLine: { show: false },
    },
    yAxis: {
      type: 'value',
      position: 'right',
      min: 20,
      max: 70,
      interval: 10,
      axisLabel: { color: '#bbbbbb', fontSize: 10, formatter: (v: number) => `${v}%` },
      splitLine: { lineStyle: { color: '#f0f0f0', type: 'solid' } },
      axisLine: { show: false },
      axisTick: { show: false },
    },
    series: [
      {
        type: 'line',
        data: vals,
        smooth: true,
        showSymbol: false,
        lineStyle: { color: '#4a9eff', width: 2 },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(74,158,255,0.15)' },
              { offset: 1, color: 'rgba(74,158,255,0)' },
            ],
          },
        },
        markPoint: {
          symbol: 'circle',
          symbolSize: 8,
          data: [{ coord: [times.length - 1, lastVal], itemStyle: { color: '#4a9eff', borderColor: '#fff', borderWidth: 2 } }],
        },
      },
    ],
  }
})

const mockVolume = '$134,921'
</script>

<template>
  <div>
    <!-- Chart -->
    <VChart :option="chartOption" style="height: 180px; width: 100%;" autoresize />

    <!-- Toolbar -->
    <div class="flex items-center justify-between px-4 pb-3">
      <span class="text-sm font-semibold text-gray-700">{{ mockVolume }}</span>
      <div class="flex items-center gap-1">
        <button
          v-for="r in ranges"
          :key="r"
          :class="[
            'px-2 py-0.5 text-xs rounded font-medium transition-colors',
            activeRange === r ? 'text-gray-900 font-bold' : 'text-gray-400',
          ]"
          @click="activeRange = r"
        >{{ r }}</button>
        <!-- Shuffle icon -->
        <button class="ml-1 w-7 h-7 flex items-center justify-center rounded text-gray-400 hover:bg-gray-100">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/>
            <polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/>
          </svg>
        </button>
        <!-- Settings icon -->
        <button class="w-7 h-7 flex items-center justify-center rounded text-gray-400 hover:bg-gray-100">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>
