<template>
  <div class="monitor-view">
    <div class="status-cards">
      <div class="status-card" :class="systemStore.cpuStatus">
        <div class="card-icon-wrap">
          <Cpu class="card-icon" />
        </div>
        <div class="card-info">
          <span class="card-label">CPU使用率</span>
          <span class="card-value">{{ systemStore.systemStatus.cpu }}%</span>
          <div class="card-bar">
            <div class="bar-fill" :style="{ width: systemStore.systemStatus.cpu + '%' }"></div>
          </div>
        </div>
      </div>
      
      <div class="status-card" :class="systemStore.memoryStatus">
        <div class="card-icon-wrap">
          <Box class="card-icon" />
        </div>
        <div class="card-info">
          <span class="card-label">内存使用率</span>
          <span class="card-value">{{ systemStore.systemStatus.memory }}%</span>
          <div class="card-bar">
            <div class="bar-fill" :style="{ width: systemStore.systemStatus.memory + '%' }"></div>
          </div>
        </div>
      </div>
      
      <div class="status-card" :class="systemStore.diskStatus">
        <div class="card-icon-wrap">
          <DataBoard class="card-icon" />
        </div>
        <div class="card-info">
          <span class="card-label">磁盘使用率</span>
          <span class="card-value">{{ systemStore.systemStatus.disk }}%</span>
          <div class="card-bar">
            <div class="bar-fill" :style="{ width: systemStore.systemStatus.disk + '%' }"></div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="charts-section">
      <div class="chart-card">
        <div class="chart-header">
          <h3 class="chart-title">CPU历史趋势</h3>
          <select class="chart-period">
            <option>5分钟</option>
            <option>1小时</option>
            <option>24小时</option>
          </select>
        </div>
        <div ref="cpuChartRef" class="chart-container"></div>
      </div>
      
      <div class="chart-card">
        <div class="chart-header">
          <h3 class="chart-title">内存使用趋势</h3>
          <select class="chart-period">
            <option>5分钟</option>
            <option>1小时</option>
            <option>24小时</option>
          </select>
        </div>
        <div ref="memoryChartRef" class="chart-container"></div>
      </div>
    </div>
    
    <div class="process-section">
      <div class="section-header">
        <h3 class="section-title">进程列表</h3>
        <button class="refresh-btn" @click="refreshProcesses">
          <Refresh class="refresh-icon" />
          刷新
        </button>
      </div>
      <table class="process-table">
        <thead>
          <tr>
            <th>进程名称</th>
            <th>CPU占用</th>
            <th>内存占用</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="process in processes" :key="process.id">
            <td>
              <div class="process-name">
                <component :is="process.icon" class="process-icon" />
                <span>{{ process.name }}</span>
              </div>
            </td>
            <td>
              <div class="process-bar">
                <div class="bar-fill" :style="{ width: process.cpu + '%' }"></div>
              </div>
              <span class="process-value">{{ process.cpu }}%</span>
            </td>
            <td>
              <div class="process-bar">
                <div class="bar-fill" :style="{ width: process.memory + '%' }"></div>
              </div>
              <span class="process-value">{{ process.memory }}%</span>
            </td>
            <td>
              <span :class="['status-tag', process.status]">{{ process.status === 'running' ? '运行中' : '空闲' }}</span>
            </td>
            <td>
              <button class="action-btn" @click="viewProcess(process.id)">查看详情</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useSystemStore } from '@/stores/system'
import { Cpu, Box, DataBoard, Refresh, DataAnalysis, DataLine, Setting } from '@element-plus/icons-vue'
import * as echarts from 'echarts'

const systemStore = useSystemStore()
const cpuChartRef = ref(null)
const memoryChartRef = ref(null)
let cpuChart = null
let memoryChart = null
let updateTimer = null

const processes = ref([
  { id: 1, name: 'yunle Core', cpu: 15, memory: 25, status: 'running', icon: DataAnalysis },
  { id: 2, name: 'Market Pulse Service', cpu: 8, memory: 18, status: 'running', icon: DataLine },
  { id: 3, name: 'Live Record Engine', cpu: 5, memory: 12, status: 'running', icon: DataAnalysis },
  { id: 4, name: 'Offline Model', cpu: 25, memory: 45, status: 'running', icon: Setting },
  { id: 5, name: 'Network Service', cpu: 3, memory: 8, status: 'idle', icon: DataLine },
  { id: 6, name: 'UI Renderer', cpu: 12, memory: 20, status: 'running', icon: DataAnalysis }
])

const cpuHistory = ref([])
const memoryHistory = ref([])

function initCharts() {
  nextTick(() => {
    if (cpuChartRef.value) {
      cpuChart = echarts.init(cpuChartRef.value)
      updateCpuChart()
    }
    if (memoryChartRef.value) {
      memoryChart = echarts.init(memoryChartRef.value)
      updateMemoryChart()
    }
  })
}

function updateCpuChart() {
  if (!cpuChart) return
  
  const option = {
    backgroundColor: 'transparent',
    grid: { top: 40, right: 20, bottom: 40, left: 60 },
    xAxis: {
      type: 'category',
      data: cpuHistory.value.map((_, i) => `${i * 3}s`),
      axisLine: { lineStyle: { color: '#2a2a3a' } },
      axisLabel: { color: '#6a6a7a' }
    },
    yAxis: {
      type: 'value',
      max: 100,
      axisLine: { lineStyle: { color: '#2a2a3a' } },
      axisLabel: { color: '#6a6a7a' }
    },
    series: [{
      type: 'line',
      data: cpuHistory.value,
      smooth: true,
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(0, 212, 255, 0.3)' },
          { offset: 1, color: 'rgba(0, 212, 255, 0.05)' }
        ])
      },
      lineStyle: { color: '#00d4ff', width: 2 },
      itemStyle: { color: '#00d4ff' }
    }]
  }
  
  cpuChart.setOption(option)
}

function updateMemoryChart() {
  if (!memoryChart) return
  
  const option = {
    backgroundColor: 'transparent',
    grid: { top: 40, right: 20, bottom: 40, left: 60 },
    xAxis: {
      type: 'category',
      data: memoryHistory.value.map((_, i) => `${i * 3}s`),
      axisLine: { lineStyle: { color: '#2a2a3a' } },
      axisLabel: { color: '#6a6a7a' }
    },
    yAxis: {
      type: 'value',
      max: 100,
      axisLine: { lineStyle: { color: '#2a2a3a' } },
      axisLabel: { color: '#6a6a7a' }
    },
    series: [{
      type: 'line',
      data: memoryHistory.value,
      smooth: true,
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(124, 58, 237, 0.3)' },
          { offset: 1, color: 'rgba(124, 58, 237, 0.05)' }
        ])
      },
      lineStyle: { color: '#7c3aed', width: 2 },
      itemStyle: { color: '#7c3aed' }
    }]
  }
  
  memoryChart.setOption(option)
}

function updateData() {
  systemStore.updateSystemStatus({
    cpu: Math.floor(20 + Math.random() * 60),
    memory: Math.floor(30 + Math.random() * 50),
    disk: Math.floor(40 + Math.random() * 40)
  })
  
  cpuHistory.value.push(systemStore.systemStatus.cpu)
  memoryHistory.value.push(systemStore.systemStatus.memory)
  
  if (cpuHistory.value.length > 20) {
    cpuHistory.value.shift()
    memoryHistory.value.shift()
  }
  
  updateCpuChart()
  updateMemoryChart()
}

function refreshProcesses() {
  processes.value.forEach(p => {
    p.cpu = Math.floor(5 + Math.random() * 25)
    p.memory = Math.floor(10 + Math.random() * 35)
  })
}

function viewProcess(id) {
  console.log('查看进程:', id)
}

onMounted(() => {
  for (let i = 0; i < 10; i++) {
    cpuHistory.value.push(Math.floor(20 + Math.random() * 60))
    memoryHistory.value.push(Math.floor(30 + Math.random() * 50))
  }
  
  initCharts()
  updateTimer = setInterval(updateData, 3000)
  
  window.addEventListener('resize', () => {
    cpuChart?.resize()
    memoryChart?.resize()
  })
})

onUnmounted(() => {
  if (updateTimer) clearInterval(updateTimer)
  cpuChart?.dispose()
  memoryChart?.dispose()
})
</script>

<style scoped>
.monitor-view {
  padding: 20px;
}

.status-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 30px;
}

.status-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 25px;
  display: flex;
  align-items: center;
  gap: 20px;
  transition: all 0.3s ease;
}

.status-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.status-card.normal {
  border-color: var(--accent-success);
}

.status-card.warning {
  border-color: var(--accent-warning);
}

.status-card.danger {
  border-color: var(--accent-danger);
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
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  display: block;
  margin-bottom: 10px;
}

.card-bar {
  height: 8px;
  background: var(--bg-secondary);
  border-radius: 4px;
  overflow: hidden;
}

.card-bar .bar-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.5s ease;
}

.status-card.normal .card-bar .bar-fill {
  background: var(--accent-success);
}

.status-card.warning .card-bar .bar-fill {
  background: var(--accent-warning);
}

.status-card.danger .card-bar .bar-fill {
  background: var(--accent-danger);
}

.charts-section {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 30px;
}

.chart-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.chart-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.chart-period {
  padding: 6px 12px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 13px;
  cursor: pointer;
}

.chart-period:focus {
  outline: none;
  border-color: var(--accent-primary);
}

.chart-container {
  height: 250px;
}

.process-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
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

.refresh-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.refresh-btn:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.refresh-icon {
  width: 16px;
  height: 16px;
}

.process-table {
  width: 100%;
  border-collapse: collapse;
}

.process-table th,
.process-table td {
  padding: 15px;
  text-align: left;
  border-bottom: 1px solid var(--border-color);
}

.process-table th {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.process-table td {
  font-size: 14px;
  color: var(--text-primary);
}

.process-name {
  display: flex;
  align-items: center;
  gap: 10px;
}

.process-icon {
  width: 20px;
  height: 20px;
  color: var(--accent-primary);
}

.process-bar {
  height: 6px;
  background: var(--bg-secondary);
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 5px;
}

.process-bar .bar-fill {
  height: 100%;
  background: var(--accent-primary);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.process-value {
  font-size: 12px;
  color: var(--text-muted);
}

.status-tag {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.status-tag.running {
  background: rgba(16, 185, 129, 0.1);
  color: var(--accent-success);
}

.status-tag.idle {
  background: rgba(245, 158, 11, 0.1);
  color: var(--accent-warning);
}

.action-btn {
  padding: 6px 14px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-btn:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}
</style>
