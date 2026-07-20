<template>
  <div class="dashboard-view" :style="{ '--accent': '#8b5cf6' }">
    <div class="dashboard-bg">
      <div class="bg-radial"></div>
      <div class="bg-dots"></div>
    </div>

    <div class="dashboard-layout">
      <header class="dashboard-header">
        <div class="header-brand">
          <div class="brand-icon">
            <Grid class="icon" />
          </div>
          <div class="brand-text">
            <h1 class="brand-title">数据看板</h1>
            <p class="brand-subtitle">全方位数据洞察与分析</p>
          </div>
        </div>
        
        <nav class="header-tabs">
          <router-link 
            to="/dashboard/stocks" 
            class="tab-item" 
            :class="{ active: $route.path.includes('stocks') }"
          >
            <DataLine class="tab-icon" />
            <span>股票看板</span>
          </router-link>
          <router-link 
            to="/dashboard/earnings" 
            class="tab-item" 
            :class="{ active: $route.path.includes('earnings') }"
          >
            <CreditCard class="tab-icon" />
            <span>收益概览</span>
          </router-link>
          <router-link 
            to="/dashboard/schedule" 
            class="tab-item" 
            :class="{ active: $route.path.includes('schedule') }"
          >
            <Calendar class="tab-icon" />
            <span>日程管理</span>
          </router-link>
          <router-link 
            to="/dashboard/weather" 
            class="tab-item" 
            :class="{ active: $route.path.includes('weather') }"
          >
            <Cloudy class="tab-icon" />
            <span>天气看板</span>
          </router-link>
        </nav>
      </header>

      <main class="dashboard-main">
        <div class="bento-grid">
          <div class="bento-card card-large card-stocks">
            <div class="card-glow"></div>
            <div class="card-header">
              <DataLine class="card-icon" />
              <h3 class="card-title">实时股票</h3>
              <span class="card-badge live">LIVE</span>
            </div>
            <div class="stocks-content">
              <div class="stocks-summary">
                <div class="summary-item">
                  <span class="summary-label">总市值</span>
                  <span class="summary-value">¥ 2,345.6万</span>
                </div>
                <div class="summary-item">
                  <span class="summary-label">今日收益</span>
                  <span class="summary-value positive">+¥ 45,230</span>
                </div>
                <div class="summary-item">
                  <span class="summary-label">收益率</span>
                  <span class="summary-value positive">+1.95%</span>
                </div>
              </div>
              <div class="stocks-chart">
                <div class="chart-bars">
                  <div v-for="(bar, i) in chartBars" :key="i" class="chart-bar" :style="{ height: bar + '%', animationDelay: (i * 0.1) + 's' }"></div>
                </div>
              </div>
            </div>
          </div>

          <div class="bento-card card-medium card-earnings">
            <div class="card-glow purple"></div>
            <div class="card-header">
              <CreditCard class="card-icon" />
              <h3 class="card-title">收益趋势</h3>
            </div>
            <div class="earnings-content">
              <div class="earnings-ring">
                <svg viewBox="0 0 100 100">
                  <circle class="ring-bg" cx="50" cy="50" r="40" />
                  <circle class="ring-fill" cx="50" cy="50" r="40" style="stroke-dasharray: 251; stroke-dashoffset: 75;" />
                </svg>
                <div class="ring-center">
                  <span class="ring-value">70%</span>
                  <span class="ring-label">目标达成</span>
                </div>
              </div>
            </div>
          </div>

          <div class="bento-card card-medium card-weather">
            <div class="card-glow blue"></div>
            <div class="card-header">
              <Cloudy class="card-icon" />
              <h3 class="card-title">今日天气</h3>
            </div>
            <div class="weather-content">
              <div class="weather-main">
                <span class="weather-icon">🌤️</span>
                <div class="weather-info">
                  <span class="weather-temp">26°</span>
                  <span class="weather-city">北京市</span>
                </div>
              </div>
              <div class="weather-details">
                <div class="detail-row">
                  <span class="detail-label">湿度</span>
                  <span class="detail-value">45%</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">风力</span>
                  <span class="detail-value">东北风 3级</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">空气质量</span>
                  <span class="detail-value good">优</span>
                </div>
              </div>
            </div>
          </div>

          <div class="bento-card card-small card-alerts">
            <div class="card-glow red"></div>
            <div class="card-header">
              <Bell class="card-icon" />
              <h3 class="card-title">预警</h3>
              <span class="card-count">3</span>
            </div>
            <div class="alerts-list">
              <div class="alert-item">
                <div class="alert-dot danger"></div>
                <span class="alert-text">贵州茅台 -5.2%</span>
              </div>
              <div class="alert-item">
                <div class="alert-dot warning"></div>
                <span class="alert-text">持仓比例超限</span>
              </div>
              <div class="alert-item">
                <div class="alert-dot info"></div>
                <span class="alert-text">明日财报发布</span>
              </div>
            </div>
          </div>

          <div class="bento-card card-small card-news">
            <div class="card-glow orange"></div>
            <div class="card-header">
              <Document class="card-icon" />
              <h3 class="card-title">财经资讯</h3>
            </div>
            <div class="news-list">
              <div class="news-item">
                <span class="news-time">2分钟前</span>
                <span class="news-title">央行宣布下调存款准备金率</span>
              </div>
              <div class="news-item">
                <span class="news-time">15分钟前</span>
                <span class="news-title">新能源板块集体大涨</span>
              </div>
            </div>
          </div>

          <div class="bento-card card-wide card-portfolio">
            <div class="card-glow green"></div>
            <div class="card-header">
              <PieChart class="card-icon" />
              <h3 class="card-title">投资组合</h3>
            </div>
            <div class="portfolio-content">
              <div class="portfolio-chart">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="35" fill="#10b981" />
                  <circle cx="50" cy="50" r="35" fill="#3b82f6" clip-path="inset(0 50% 0 0)" />
                  <circle cx="50" cy="50" r="35" fill="#f59e0b" clip-path="inset(0 0 50% 50%)" />
                  <circle cx="50" cy="50" r="35" fill="#8b5cf6" clip-path="inset(50% 0 0 50%)" />
                </svg>
              </div>
              <div class="portfolio-legend">
                <div class="legend-item">
                  <div class="legend-dot" style="background: #10b981;"></div>
                  <span class="legend-label">科技股</span>
                  <span class="legend-value">35%</span>
                </div>
                <div class="legend-item">
                  <div class="legend-dot" style="background: #3b82f6;"></div>
                  <span class="legend-label">金融股</span>
                  <span class="legend-value">28%</span>
                </div>
                <div class="legend-item">
                  <div class="legend-dot" style="background: #f59e0b;"></div>
                  <span class="legend-label">消费股</span>
                  <span class="legend-value">22%</span>
                </div>
                <div class="legend-item">
                  <div class="legend-dot" style="background: #8b5cf6;"></div>
                  <span class="legend-label">医药股</span>
                  <span class="legend-value">15%</span>
                </div>
              </div>
            </div>
          </div>

          <div class="bento-card card-medium card-schedule">
            <div class="card-glow cyan"></div>
            <div class="card-header">
              <Calendar class="card-icon" />
              <h3 class="card-title">今日日程</h3>
              <span class="card-date">{{ currentDate }}</span>
            </div>
            <div class="schedule-content">
              <div class="schedule-item">
                <div class="schedule-time">
                  <span class="time-start">09:00</span>
                  <span class="time-line"></span>
                  <span class="time-end">10:30</span>
                </div>
                <div class="schedule-detail">
                  <span class="schedule-title">项目周会</span>
                  <span class="schedule-location">会议室A301</span>
                </div>
              </div>
              <div class="schedule-item active">
                <div class="schedule-time">
                  <span class="time-start">14:00</span>
                  <span class="time-line"></span>
                  <span class="time-end">15:30</span>
                </div>
                <div class="schedule-detail">
                  <span class="schedule-title">客户演示</span>
                  <span class="schedule-location">线上会议</span>
                </div>
              </div>
              <div class="schedule-item">
                <div class="schedule-time">
                  <span class="time-start">16:00</span>
                  <span class="time-line"></span>
                  <span class="time-end">17:00</span>
                </div>
                <div class="schedule-detail">
                  <span class="schedule-title">团队评审</span>
                  <span class="schedule-location">会议室B102</span>
                </div>
              </div>
            </div>
          </div>

          <div class="bento-card card-medium card-market">
            <div class="card-glow gradient"></div>
            <div class="card-header">
              <ArrowUp class="card-icon" />
              <h3 class="card-title">市场指数</h3>
            </div>
            <div class="market-content">
              <div class="market-item">
                <div class="market-info">
                  <span class="market-name">上证指数</span>
                  <span class="market-code">000001</span>
                </div>
                <div class="market-price">
                  <span class="price-value">3,245.67</span>
                  <span class="price-change positive">+1.23%</span>
                </div>
              </div>
              <div class="market-item">
                <div class="market-info">
                  <span class="market-name">深证成指</span>
                  <span class="market-code">399001</span>
                </div>
                <div class="market-price">
                  <span class="price-value">10,876.54</span>
                  <span class="price-change positive">+0.89%</span>
                </div>
              </div>
              <div class="market-item">
                <div class="market-info">
                  <span class="market-name">创业板指</span>
                  <span class="market-code">399006</span>
                </div>
                <div class="market-price">
                  <span class="price-value">2,234.56</span>
                  <span class="price-change negative">-0.45%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <router-view class="dashboard-content" />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { 
  Grid, DataLine, CreditCard, Calendar, Cloudy, 
  Bell, Document, PieChart, ArrowUp 
} from '@element-plus/icons-vue'

const chartBars = ref([])

onMounted(() => {
  chartBars.value = Array.from({ length: 20 }, () => Math.floor(Math.random() * 60) + 30)
  
  const today = new Date()
  const options = { month: 'long', day: 'numeric', weekday: 'long' }
})

const currentDate = new Date().toLocaleDateString('zh-CN', { 
  month: 'long', 
  day: 'numeric', 
  weekday: 'long' 
})
</script>

<style scoped>
.dashboard-view {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

.dashboard-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.bg-radial {
  background: 
    radial-gradient(ellipse at 30% 20%, rgba(139, 92, 246, 0.12) 0%, transparent 50%),
    radial-gradient(ellipse at 70% 60%, rgba(99, 102, 241, 0.1) 0%, transparent 50%);
}

.bg-dots {
  background-image: radial-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px);
  background-size: 40px 40px;
}

.dashboard-layout {
  position: relative;
  z-index: 1;
}

.dashboard-header {
  padding: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  animation: slideDown 0.5s ease-out;
}

@keyframes slideDown {
  from { transform: translateY(-100%); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.header-brand {
  display: flex;
  align-items: center;
  gap: 15px;
}

.brand-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--accent), #6366f1);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.3);
}

.brand-icon .icon {
  width: 28px;
  height: 28px;
  color: white;
}

.brand-title {
  font-size: 28px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--accent), #a78bfa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 4px;
}

.brand-subtitle {
  font-size: 14px;
  color: var(--text-muted);
}

.header-tabs {
  display: flex;
  gap: 5px;
  background: rgba(255, 255, 255, 0.05);
  padding: 5px;
  border-radius: var(--radius-xl);
}

.tab-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 25px;
  border-radius: var(--radius-lg);
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.tab-item:hover {
  background: rgba(255, 255, 255, 0.05);
}

.tab-item.active {
  background: var(--accent);
  color: white;
}

.tab-icon {
  width: 18px;
  height: 18px;
}

.dashboard-main {
  padding: 30px;
}

.bento-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-auto-rows: minmax(150px, auto);
  gap: 20px;
  animation: fadeIn 0.5s ease-out 0.1s forwards;
  opacity: 0;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.bento-card {
  position: relative;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-xl);
  padding: 25px;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.bento-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
}

.card-glow {
  position: absolute;
  top: -50%;
  right: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%);
  transition: opacity 0.3s ease;
}

.card-glow.purple {
  background: radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%);
}

.card-glow.blue {
  background: radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%);
}

.card-glow.red {
  background: radial-gradient(circle, rgba(239, 68, 68, 0.15) 0%, transparent 70%);
}

.card-glow.orange {
  background: radial-gradient(circle, rgba(245, 158, 11, 0.15) 0%, transparent 70%);
}

.card-glow.green {
  background: radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%);
}

.card-glow.cyan {
  background: radial-gradient(circle, rgba(0, 212, 255, 0.15) 0%, transparent 70%);
}

.card-glow.gradient {
  background: radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, rgba(59, 130, 246, 0.1) 50%, transparent 70%);
}

.bento-card:hover .card-glow {
  opacity: 1;
}

.card-header {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.card-icon {
  width: 26px;
  height: 26px;
  color: var(--accent);
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.card-badge {
  margin-left: auto;
  padding: 4px 12px;
  background: rgba(239, 68, 68, 0.15);
  color: var(--accent-danger);
  font-size: 11px;
  font-weight: 700;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.card-badge.live {
  background: rgba(34, 197, 94, 0.15);
  color: var(--accent-success);
  animation: badgePulse 2s ease-in-out infinite;
}

@keyframes badgePulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.card-count {
  margin-left: auto;
  width: 24px;
  height: 24px;
  background: var(--accent-danger);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: white;
}

.card-large {
  grid-column: span 5;
  grid-row: span 2;
}

.card-medium {
  grid-column: span 3;
  grid-row: span 1;
}

.card-small {
  grid-column: span 2;
  grid-row: span 1;
}

.card-wide {
  grid-column: span 7;
  grid-row: span 1;
}

.stocks-content {
  position: relative;
  height: calc(100% - 60px);
}

.stocks-summary {
  display: flex;
  gap: 30px;
  margin-bottom: 30px;
}

.summary-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.summary-label {
  font-size: 13px;
  color: var(--text-muted);
}

.summary-value {
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
}

.summary-value.positive {
  color: var(--accent-success);
}

.summary-value.negative {
  color: var(--accent-danger);
}

.stocks-chart {
  height: calc(100% - 80px);
}

.chart-bars {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  height: 100%;
  gap: 8px;
}

.chart-bar {
  flex: 1;
  background: linear-gradient(180deg, var(--accent) 0%, rgba(139, 92, 246, 0.3) 100%);
  border-radius: 4px 4px 0 0;
  animation: barGrow 0.8s ease-out forwards;
  opacity: 0;
}

@keyframes barGrow {
  from { height: 0; opacity: 0; }
  to { opacity: 1; }
}

.earnings-ring {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 120px;
}

.earnings-ring svg {
  width: 100px;
  height: 100px;
  transform: rotate(-90deg);
}

.ring-bg {
  fill: none;
  stroke: rgba(255, 255, 255, 0.1);
  stroke-width: 12;
}

.ring-fill {
  fill: none;
  stroke: var(--accent);
  stroke-width: 12;
  stroke-linecap: round;
  filter: drop-shadow(0 0 10px var(--accent));
}

.ring-center {
  position: absolute;
  text-align: center;
}

.ring-value {
  display: block;
  font-size: 28px;
  font-weight: 700;
  color: var(--accent);
}

.ring-label {
  display: block;
  font-size: 12px;
  color: var(--text-muted);
}

.weather-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.weather-main {
  display: flex;
  align-items: center;
  gap: 15px;
}

.weather-icon {
  font-size: 48px;
}

.weather-info {
  display: flex;
  flex-direction: column;
}

.weather-temp {
  font-size: 36px;
  font-weight: 700;
  color: var(--text-primary);
}

.weather-city {
  font-size: 14px;
  color: var(--text-secondary);
}

.weather-details {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
}

.detail-label {
  font-size: 13px;
  color: var(--text-muted);
}

.detail-value {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.detail-value.good {
  color: var(--accent-success);
}

.alerts-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.alert-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: var(--radius-md);
}

.alert-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.alert-dot.danger {
  background: var(--accent-danger);
  animation: pulse 2s ease-in-out infinite;
}

.alert-dot.warning {
  background: var(--accent-warning);
}

.alert-dot.info {
  background: var(--accent-primary);
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
  50% { box-shadow: 0 0 0 6px rgba(239, 68, 68, 0); }
}

.alert-text {
  font-size: 13px;
  color: var(--text-primary);
}

.news-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.news-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.news-time {
  font-size: 11px;
  color: var(--text-muted);
}

.news-title {
  font-size: 13px;
  color: var(--text-primary);
  line-height: 1.5;
}

.portfolio-content {
  display: flex;
  align-items: center;
  gap: 40px;
}

.portfolio-chart {
  width: 100px;
  height: 100px;
}

.portfolio-chart svg {
  width: 100%;
  height: 100%;
}

.portfolio-legend {
  flex: 1;
  display: flex;
  justify-content: space-around;
}

.legend-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.legend-label {
  font-size: 13px;
  color: var(--text-secondary);
}

.legend-value {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
}

.card-date {
  margin-left: auto;
  font-size: 12px;
  color: var(--text-muted);
}

.schedule-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.schedule-item {
  display: flex;
  gap: 15px;
}

.schedule-time {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 50px;
}

.time-start, .time-end {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  font-family: monospace;
}

.time-line {
  flex: 1;
  width: 2px;
  background: rgba(255, 255, 255, 0.1);
  margin: 5px 0;
}

.schedule-item.active .time-line {
  background: var(--accent-primary);
}

.schedule-detail {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.schedule-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.schedule-location {
  font-size: 12px;
  color: var(--text-muted);
}

.market-content {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.market-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: var(--radius-md);
  transition: all 0.3s ease;
}

.market-item:hover {
  background: rgba(255, 255, 255, 0.06);
}

.market-info {
  display: flex;
  flex-direction: column;
}

.market-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.market-code {
  font-size: 11px;
  color: var(--text-muted);
}

.market-price {
  display: flex;
  align-items: center;
  gap: 10px;
}

.price-value {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
}

.price-change {
  font-size: 13px;
  font-weight: 600;
}

.price-change.positive {
  color: var(--accent-success);
}

.price-change.negative {
  color: var(--accent-danger);
}

.dashboard-content {
  margin-top: 30px;
}

@media (max-width: 1400px) {
  .card-large {
    grid-column: span 6;
  }
  .card-wide {
    grid-column: span 8;
  }
}

@media (max-width: 1200px) {
  .bento-grid {
    grid-template-columns: repeat(6, 1fr);
  }
  .card-large {
    grid-column: span 6;
  }
  .card-medium {
    grid-column: span 3;
  }
  .card-small {
    grid-column: span 3;
  }
  .card-wide {
    grid-column: span 6;
  }
  .dashboard-header {
    flex-direction: column;
    gap: 20px;
    align-items: flex-start;
  }
}

@media (max-width: 768px) {
  .bento-grid {
    grid-template-columns: 1fr;
  }
  .card-large, .card-medium, .card-small, .card-wide {
    grid-column: span 1;
    grid-row: span 1;
  }
  .header-tabs {
    flex-wrap: wrap;
  }
}
</style>