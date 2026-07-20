<template>
  <div class="stocks-view">
    <div class="stocks-grid">
      <div v-for="stock in stocksStore.stocks" :key="stock.symbol" class="stock-card" @click="showKline(stock)">
        <div class="card-header">
          <span class="stock-name">{{ stock.name }}</span>
          <span class="stock-symbol">{{ stock.symbol }}</span>
        </div>
        <div class="card-body">
          <div class="price-section">
            <span class="current-price">{{ stock.price }}</span>
            <span :class="['price-change', stock.change >= 0 ? 'positive' : 'negative']">
              {{ stock.change >= 0 ? '+' : '' }}{{ stock.change }}%
            </span>
          </div>
          <div class="info-section">
            <div class="info-item">
              <span class="info-label">行业</span>
              <span class="info-value">{{ stock.industry }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">排名</span>
              <span class="info-value">#{{ stock.rank }}</span>
            </div>
          </div>
        </div>
        <div class="card-footer">
          <span class="update-time">数据更新于 {{ lastUpdate }}</span>
          <span class="view-detail">查看K线 →</span>
        </div>
      </div>
    </div>
    
    <div class="kline-section" v-if="selectedStock">
      <div class="section-header">
        <h3 class="section-title">{{ selectedStock.name }} K线图</h3>
        <button class="close-btn" @click="selectedStock = null">
          <Close class="close-icon" />
        </button>
      </div>
      <div ref="klineChartRef" class="kline-chart"></div>
    </div>
    
    <div class="market-overview">
      <div class="overview-header">
        <h3 class="overview-title">市场概览</h3>
      </div>
      <div class="overview-cards">
        <div class="overview-card">
          <span class="overview-label">上证指数</span>
          <span class="overview-value">3,256.80</span>
          <span class="overview-change positive">+0.52%</span>
        </div>
        <div class="overview-card">
          <span class="overview-label">深证成指</span>
          <span class="overview-value">10,892.45</span>
          <span class="overview-change negative">-0.18%</span>
        </div>
        <div class="overview-card">
          <span class="overview-label">创业板指</span>
          <span class="overview-value">2,215.67</span>
          <span class="overview-change positive">+1.23%</span>
        </div>
        <div class="overview-card">
          <span class="overview-label">沪深300</span>
          <span class="overview-value">4,128.90</span>
          <span class="overview-change positive">+0.35%</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { useStocksStore } from '@/stores/stocks'
import { Close } from '@element-plus/icons-vue'
import * as echarts from 'echarts'

const stocksStore = useStocksStore()
const selectedStock = ref(null)
const klineChartRef = ref(null)
let klineChart = null
let updateTimer = null

const lastUpdate = ref('刚刚')

function showKline(stock) {
  selectedStock.value = stock
  nextTick(() => {
    if (klineChartRef.value) {
      klineChart = echarts.init(klineChartRef.value)
      updateKlineChart()
    }
  })
}

function updateKlineChart() {
  if (!klineChart || !selectedStock.value) return
  
  const data = stocksStore.getKlineData(selectedStock.value.symbol)
  
  const option = {
    backgroundColor: 'transparent',
    grid: { top: 40, right: 20, bottom: 60, left: 60 },
    xAxis: {
      type: 'category',
      data: data.map(item => new Date(item.time).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })),
      axisLine: { lineStyle: { color: '#2a2a3a' } },
      axisLabel: { color: '#6a6a7a', rotate: 45 }
    },
    yAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: '#2a2a3a' } },
      axisLabel: { color: '#6a6a7a' }
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: '#1a1a24',
      borderColor: '#2a2a3a',
      textStyle: { color: '#ffffff' }
    },
    series: [{
      type: 'candlestick',
      data: data.map(item => [item.open, item.close, item.low, item.high]),
      itemStyle: {
        color: '#10b981',
        color0: '#ef4444',
        borderColor: '#10b981',
        borderColor0: '#ef4444'
      }
    }]
  }
  
  klineChart.setOption(option)
}

function updateStocks() {
  stocksStore.stocks.forEach(stock => {
    stock.price = parseFloat((stock.price * (1 + (Math.random() - 0.5) * 0.02)).toFixed(2))
    stock.change = parseFloat((stock.change + (Math.random() - 0.5) * 0.5).toFixed(2))
  })
  lastUpdate.value = new Date().toLocaleTimeString('zh-CN')
}

watch(selectedStock, (newVal) => {
  if (newVal) {
    nextTick(() => {
      if (klineChartRef.value) {
        klineChart = echarts.init(klineChartRef.value)
        updateKlineChart()
      }
    })
  } else {
    klineChart?.dispose()
    klineChart = null
  }
})

onMounted(() => {
  updateTimer = setInterval(updateStocks, 5000)
})

onUnmounted(() => {
  if (updateTimer) clearInterval(updateTimer)
  klineChart?.dispose()
})
</script>

<style scoped>
.stocks-view {
  padding: 20px;
}

.stocks-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 30px;
}

.stock-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.stock-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
  border-color: var(--accent-primary);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.stock-name {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.stock-symbol {
  font-size: 12px;
  color: var(--text-muted);
  padding: 4px 10px;
  background: var(--bg-secondary);
  border-radius: 4px;
}

.card-body {
  margin-bottom: 20px;
}

.price-section {
  display: flex;
  align-items: baseline;
  gap: 15px;
  margin-bottom: 20px;
}

.current-price {
  font-size: 36px;
  font-weight: 700;
  color: var(--text-primary);
}

.price-change {
  font-size: 18px;
  font-weight: 600;
}

.price-change.positive {
  color: var(--accent-success);
}

.price-change.negative {
  color: var(--accent-danger);
}

.info-section {
  display: flex;
  gap: 30px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.info-label {
  font-size: 12px;
  color: var(--text-muted);
}

.info-value {
  font-size: 14px;
  color: var(--text-secondary);
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 15px;
  border-top: 1px solid var(--border-color);
}

.update-time {
  font-size: 12px;
  color: var(--text-muted);
}

.view-detail {
  font-size: 13px;
  color: var(--accent-primary);
}

.kline-section {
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

.close-btn {
  width: 32px;
  height: 32px;
  background: var(--bg-secondary);
  border: none;
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  color: var(--text-primary);
}

.close-icon {
  width: 18px;
  height: 18px;
}

.kline-chart {
  height: 400px;
}

.market-overview {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
}

.overview-header {
  margin-bottom: 20px;
}

.overview-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.overview-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.overview-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 15px;
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
}

.overview-label {
  font-size: 13px;
  color: var(--text-muted);
}

.overview-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}

.overview-change {
  font-size: 14px;
  font-weight: 600;
}

.overview-change.positive {
  color: var(--accent-success);
}

.overview-change.negative {
  color: var(--accent-danger);
}
</style>
