<template>
  <div class="earnings-view">
    <div class="earnings-cards">
      <div class="earnings-card">
        <div class="card-icon-wrap">
          <Calendar class="card-icon" />
        </div>
        <div class="card-info">
          <span class="card-label">今日收益</span>
          <span class="card-value">¥{{ earningsStore.todayEarnings.toLocaleString() }}</span>
          <span :class="['card-change', earningsStore.todayChange >= 0 ? 'positive' : 'negative']">
            {{ earningsStore.todayChange >= 0 ? '+' : '' }}{{ earningsStore.todayChange }}%
          </span>
        </div>
      </div>
      
      <div class="earnings-card">
        <div class="card-icon-wrap">
          <Calendar class="card-icon" />
        </div>
        <div class="card-info">
          <span class="card-label">本周收益</span>
          <span class="card-value">¥{{ earningsStore.weekEarnings.toLocaleString() }}</span>
          <span :class="['card-change', earningsStore.weekChange >= 0 ? 'positive' : 'negative']">
            {{ earningsStore.weekChange >= 0 ? '+' : '' }}{{ earningsStore.weekChange }}%
          </span>
        </div>
      </div>
      
      <div class="earnings-card">
        <div class="card-icon-wrap">
          <Calendar class="card-icon" />
        </div>
        <div class="card-info">
          <span class="card-label">本月收益</span>
          <span class="card-value">¥{{ earningsStore.monthEarnings.toLocaleString() }}</span>
          <span :class="['card-change', earningsStore.monthChange >= 0 ? 'positive' : 'negative']">
            {{ earningsStore.monthChange >= 0 ? '+' : '' }}{{ earningsStore.monthChange }}%
          </span>
        </div>
      </div>
    </div>
    
    <div class="chart-section">
      <div class="section-header">
        <h3 class="section-title">收益趋势</h3>
        <div class="view-tabs">
          <button 
            v-for="mode in viewModes" 
            :key="mode.value" 
            class="tab-item"
            :class="{ active: earningsStore.viewMode === mode.value }"
            @click="earningsStore.setViewMode(mode.value)"
          >
            {{ mode.label }}
          </button>
        </div>
      </div>
      <div ref="chartRef" class="chart-container"></div>
    </div>
    
    <div class="details-section">
      <div class="section-header">
        <h3 class="section-title">收益详情</h3>
      </div>
      <table class="details-table">
        <thead>
          <tr>
            <th>日期</th>
            <th>收入</th>
            <th>支出</th>
            <th>净利润</th>
            <th>收益率</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in details" :key="index">
            <td>{{ item.date }}</td>
            <td class="positive">+¥{{ item.income.toLocaleString() }}</td>
            <td class="negative">-¥{{ item.expense.toLocaleString() }}</td>
            <td :class="item.profit >= 0 ? 'positive' : 'negative'">
              {{ item.profit >= 0 ? '+' : '' }}¥{{ item.profit.toLocaleString() }}
            </td>
            <td :class="item.rate >= 0 ? 'positive' : 'negative'">
              {{ item.rate >= 0 ? '+' : '' }}{{ item.rate }}%
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { useEarningsStore } from '@/stores/earnings'
import { Calendar } from '@element-plus/icons-vue'
import * as echarts from 'echarts'

const earningsStore = useEarningsStore()
const chartRef = ref(null)
let chart = null
let updateTimer = null

const viewModes = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month' }
]

const details = ref([
  { date: '07-12', income: 15000, expense: 3000, profit: 12000, rate: 2.5 },
  { date: '07-13', income: 18000, expense: 4500, profit: 13500, rate: 3.2 },
  { date: '07-14', income: 12000, expense: 2000, profit: 10000, rate: 1.8 },
  { date: '07-15', income: 22000, expense: 5000, profit: 17000, rate: 4.1 },
  { date: '07-16', income: 16000, expense: 3500, profit: 12500, rate: 2.8 },
  { date: '07-17', income: 19000, expense: 4000, profit: 15000, rate: 3.5 },
  { date: '07-18', income: 12580, expense: 2500, profit: 10080, rate: 2.35 }
])

function initChart() {
  nextTick(() => {
    if (chartRef.value) {
      chart = echarts.init(chartRef.value)
      updateChart()
    }
  })
}

function updateChart() {
  if (!chart) return
  
  const data = earningsStore.currentData
  const xAxisData = data.map(item => item.time || item.day || item.week)
  const seriesData = data.map(item => item.value)
  
  const isPositive = earningsStore.currentChange >= 0
  
  const option = {
    backgroundColor: 'transparent',
    grid: { top: 40, right: 20, bottom: 40, left: 60 },
    xAxis: {
      type: 'category',
      data: xAxisData,
      axisLine: { lineStyle: { color: '#2a2a3a' } },
      axisLabel: { color: '#6a6a7a' }
    },
    yAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: '#2a2a3a' } },
      axisLabel: { color: '#6a6a7a', formatter: (value) => '¥' + value.toLocaleString() }
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#1a1a24',
      borderColor: '#2a2a3a',
      textStyle: { color: '#ffffff' },
      formatter: (params) => {
        const item = params[0]
        return `${item.name}<br/>收益: ¥${item.value.toLocaleString()}`
      }
    },
    series: [{
      type: 'line',
      data: seriesData,
      smooth: true,
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: isPositive ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)' },
          { offset: 1, color: isPositive ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)' }
        ])
      },
      lineStyle: { color: isPositive ? '#10b981' : '#ef4444', width: 3 },
      itemStyle: { color: isPositive ? '#10b981' : '#ef4444' },
      symbol: 'circle',
      symbolSize: 8
    }]
  }
  
  chart.setOption(option)
}

watch(() => earningsStore.viewMode, () => {
  updateChart()
})

onMounted(() => {
  initChart()
  updateTimer = setInterval(() => {
    earningsStore.updateEarnings()
    updateChart()
  }, 5000)
  
  window.addEventListener('resize', () => chart?.resize())
})

onUnmounted(() => {
  if (updateTimer) clearInterval(updateTimer)
  chart?.dispose()
})
</script>

<style scoped>
.earnings-view {
  padding: 20px;
}

.earnings-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 30px;
}

.earnings-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 25px;
  display: flex;
  align-items: center;
  gap: 20px;
  transition: all 0.3s ease;
}

.earnings-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.card-icon-wrap {
  width: 60px;
  height: 60px;
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-icon {
  width: 32px;
  height: 32px;
  color: var(--accent-primary);
}

.card-info {
  flex: 1;
}

.card-label {
  font-size: 14px;
  color: var(--text-muted);
  display: block;
  margin-bottom: 10px;
}

.card-value {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  display: block;
  margin-bottom: 5px;
}

.card-change {
  font-size: 14px;
  font-weight: 600;
}

.card-change.positive {
  color: var(--accent-success);
}

.card-change.negative {
  color: var(--accent-danger);
}

.chart-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
  margin-bottom: 30px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.view-tabs {
  display: flex;
  gap: 10px;
}

.tab-item {
  padding: 8px 16px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tab-item:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.tab-item.active {
  background: rgba(0, 212, 255, 0.1);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.chart-container {
  height: 300px;
}

.details-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
}

.details-table {
  width: 100%;
  border-collapse: collapse;
}

.details-table th,
.details-table td {
  padding: 15px;
  text-align: left;
  border-bottom: 1px solid var(--border-color);
}

.details-table th {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.details-table td {
  font-size: 14px;
  color: var(--text-primary);
}

.details-table .positive {
  color: var(--accent-success);
}

.details-table .negative {
  color: var(--accent-danger);
}
</style>
