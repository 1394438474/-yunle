<template>
  <div class="mini-stock-detail">
    <div class="stock-header">
      <div class="stock-info">
        <h3 class="stock-name">{{ stock?.name || stockName }}</h3>
        <span class="stock-symbol">{{ stock?.symbol }}</span>
      </div>
      <div class="stock-price-section">
        <span class="stock-price" :class="stock?.change >= 0 ? 'up' : 'down'">
          {{ stock?.price || '--' }}
        </span>
        <span class="stock-change" :class="stock?.change >= 0 ? 'up' : 'down'">
          {{ stock?.change >= 0 ? '+' : '' }}{{ stock?.change || '--' }}%
        </span>
      </div>
    </div>

    <div class="stock-chart">
      <div class="chart-header">
        <span class="chart-title">今日走势</span>
        <div class="chart-tabs">
          <button 
            v-for="tab in chartTabs" 
            :key="tab.value"
            class="chart-tab"
            :class="{ active: activeTab === tab.value }"
            @click="activeTab = tab.value"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>
      <div class="chart-body">
        <div class="candlestick-chart">
          <svg viewBox="0 0 400 150" class="chart-svg">
            <defs>
              <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" :style="{ stopColor: stock?.change >= 0 ? '#10b981' : '#ef4444', stopOpacity: 0.3 }" />
                <stop offset="100%" :style="{ stopColor: stock?.change >= 0 ? '#10b981' : '#ef4444', stopOpacity: 0 }" />
              </linearGradient>
            </defs>
            <path :d="chartPath" fill="url(#chartGradient)" />
            <path :d="chartPath" fill="none" :stroke="stock?.change >= 0 ? '#10b981' : '#ef4444'" stroke-width="2" />
            <circle :cx="380" :cy="chartPoints[chartPoints.length - 1]" r="4" :fill="stock?.change >= 0 ? '#10b981' : '#ef4444'" />
          </svg>
        </div>
      </div>
    </div>

    <div class="stock-metrics">
      <div class="metric-item">
        <span class="metric-label">开盘</span>
        <span class="metric-value">{{ stock?.open || '--' }}</span>
      </div>
      <div class="metric-item">
        <span class="metric-label">最高</span>
        <span class="metric-value up">{{ stock?.high || '--' }}</span>
      </div>
      <div class="metric-item">
        <span class="metric-label">最低</span>
        <span class="metric-value down">{{ stock?.low || '--' }}</span>
      </div>
      <div class="metric-item">
        <span class="metric-label">成交量</span>
        <span class="metric-value">{{ stock?.volume || '--' }}</span>
      </div>
    </div>

    <div class="stock-news">
      <div class="news-header">
        <span class="news-title">相关资讯</span>
      </div>
      <div class="news-list">
        <div v-for="(news, index) in newsList" :key="index" class="news-item">
          <span class="news-dot" :class="index === 0 ? 'hot' : ''"></span>
          <span class="news-text">{{ news }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useStocksStore } from '@/stores/stocks'

const props = defineProps({
  stockName: String
})

const stocksStore = useStocksStore()
const activeTab = ref('day')

const chartTabs = [
  { value: 'day', label: '日' },
  { value: 'week', label: '周' },
  { value: 'month', label: '月' }
]

const stock = computed(() => {
  if (!props.stockName) return null
  return stocksStore.stocks.find(s => s.name === props.stockName)
})

const chartPoints = computed(() => {
  const baseY = 75
  const volatility = stock.value?.change || 5
  return Array.from({ length: 20 }, (_, i) => {
    const noise = (Math.random() - 0.5) * volatility * 8
    const trend = (i / 20) * (stock.value?.change || 0) * 3
    return Math.max(20, Math.min(130, baseY + noise + trend))
  })
})

const chartPath = computed(() => {
  const points = chartPoints.value
  if (points.length === 0) return ''
  
  let path = `M 0 ${points[0]}`
  for (let i = 1; i < points.length; i++) {
    const x = (i / (points.length - 1)) * 400
    path += ` L ${x} ${points[i]}`
  }
  path += ' L 400 150 L 0 150 Z'
  return path
})

const newsList = computed(() => {
  const baseNews = [
    '公司发布季度财报，净利润同比增长25%',
    '分析师上调目标价至100元',
    '行业政策利好，板块集体上涨',
    '公司宣布回购计划，提振市场信心'
  ]
  return baseNews
})
</script>

<style scoped>
.mini-stock-detail {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.stock-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 16px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
}

.stock-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stock-name {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
}

.stock-symbol {
  font-size: 12px;
  color: var(--text-muted);
}

.stock-price-section {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.stock-price {
  font-size: 28px;
  font-weight: 700;
}

.stock-price.up {
  color: #10b981;
}

.stock-price.down {
  color: #ef4444;
}

.stock-change {
  font-size: 14px;
  font-weight: 600;
}

.stock-change.up {
  color: #10b981;
}

.stock-change.down {
  color: #ef4444;
}

.stock-chart {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  overflow: hidden;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.chart-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.chart-tabs {
  display: flex;
  gap: 8px;
}

.chart-tab {
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  color: var(--text-secondary);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.chart-tab:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.chart-tab.active {
  background: rgba(0, 212, 255, 0.1);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.chart-body {
  padding: 16px;
}

.candlestick-chart {
  width: 100%;
  height: 150px;
}

.chart-svg {
  width: 100%;
  height: 100%;
}

.stock-metrics {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.metric-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
}

.metric-label {
  font-size: 11px;
  color: var(--text-muted);
}

.metric-value {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.metric-value.up {
  color: #10b981;
}

.metric-value.down {
  color: #ef4444;
}

.stock-news {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  overflow: hidden;
}

.news-header {
  padding: 12px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.news-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.news-list {
  padding: 12px 16px;
}

.news-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 8px 0;
}

.news-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--text-muted);
  margin-top: 8px;
  flex-shrink: 0;
}

.news-dot.hot {
  background: #ef4444;
}

.news-text {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.5;
}
</style>