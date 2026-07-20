<template>
  <div class="system-view" :style="{ '--accent': '#10b981' }">
    <div class="system-bg">
      <div class="bg-radial"></div>
      <div class="bg-grid"></div>
    </div>

    <div class="system-layout">
      <aside class="system-sidebar">
        <div class="sidebar-header">
          <div class="sidebar-logo">
            <Setting class="logo-icon" />
            <span>系统管理</span>
          </div>
        </div>
        
        <nav class="sidebar-nav">
          <router-link 
            to="/system/monitor" 
            class="nav-item" 
            :class="{ active: $route.path.includes('monitor') }"
          >
            <Monitor class="nav-icon" />
            <span>系统监控</span>
            <div v-if="$route.path.includes('monitor')" class="nav-indicator"></div>
          </router-link>
          <router-link 
            to="/system/voice" 
            class="nav-item" 
            :class="{ active: $route.path.includes('voice') }"
          >
            <Headset class="nav-icon" />
            <span>语音配置</span>
            <div v-if="$route.path.includes('voice')" class="nav-indicator"></div>
          </router-link>
        </nav>

        <div class="sidebar-footer">
          <div class="status-indicator">
            <div class="status-dot active"></div>
            <span>系统运行中</span>
          </div>
        </div>
      </aside>

      <main class="system-main">
        <header class="main-header">
          <div class="header-info">
            <h1 class="main-title">系统监控中心</h1>
            <p class="main-subtitle">实时监控系统状态与性能指标</p>
          </div>
          <div class="header-actions">
            <button class="refresh-btn" @click="refreshData">
              <Refresh class="refresh-icon" :class="{ spinning: isRefreshing }" />
            </button>
          </div>
        </header>

        <div class="dashboard-overview">
          <div class="gauge-section">
            <div class="gauge-card">
              <div class="gauge-container">
                <svg class="gauge-svg" viewBox="0 0 100 100">
                  <circle class="gauge-bg" cx="50" cy="50" r="42" />
                  <circle 
                    class="gauge-fill" 
                    cx="50" cy="50" r="42"
                    :style="{ strokeDasharray: `264`, strokeDashoffset: cpuOffset }"
                  />
                </svg>
                <div class="gauge-content">
                  <span class="gauge-value">{{ systemStore.systemStatus.cpu }}%</span>
                  <span class="gauge-label">CPU使用率</span>
                </div>
              </div>
              <div class="gauge-trend positive">
                <DataLine class="trend-icon" />
                <span>+2.3%</span>
              </div>
            </div>

            <div class="gauge-card">
              <div class="gauge-container">
                <svg class="gauge-svg" viewBox="0 0 100 100">
                  <circle class="gauge-bg" cx="50" cy="50" r="42" />
                  <circle 
                    class="gauge-fill memory" 
                    cx="50" cy="50" r="42"
                    :style="{ strokeDasharray: `264`, strokeDashoffset: memoryOffset }"
                  />
                </svg>
                <div class="gauge-content">
                  <span class="gauge-value">{{ systemStore.systemStatus.memory }}%</span>
                  <span class="gauge-label">内存使用率</span>
                </div>
              </div>
              <div class="gauge-trend negative">
                <DataLine class="trend-icon" />
                <span>-1.8%</span>
              </div>
            </div>

            <div class="gauge-card">
              <div class="gauge-container">
                <svg class="gauge-svg" viewBox="0 0 100 100">
                  <circle class="gauge-bg" cx="50" cy="50" r="42" />
                  <circle 
                    class="gauge-fill disk" 
                    cx="50" cy="50" r="42"
                    :style="{ strokeDasharray: `264`, strokeDashoffset: diskOffset }"
                  />
                </svg>
                <div class="gauge-content">
                  <span class="gauge-value">{{ systemStore.systemStatus.disk }}%</span>
                  <span class="gauge-label">磁盘使用率</span>
                </div>
              </div>
              <div class="gauge-trend warning">
                <DataLine class="trend-icon" />
                <span>+0.5%</span>
              </div>
            </div>

            <div class="gauge-card">
              <div class="gauge-container">
                <svg class="gauge-svg" viewBox="0 0 100 100">
                  <circle class="gauge-bg" cx="50" cy="50" r="42" />
                  <circle 
                    class="gauge-fill network" 
                    cx="50" cy="50" r="42"
                    :style="{ strokeDasharray: `264`, strokeDashoffset: networkOffset }"
                  />
                </svg>
                <div class="gauge-content">
                  <span class="gauge-value">{{ systemStore.systemStatus.network }}%</span>
                  <span class="gauge-label">网络负载</span>
                </div>
              </div>
              <div class="gauge-trend positive">
                <DataLine class="trend-icon" />
                <span>-3.2%</span>
              </div>
            </div>
          </div>

          <div class="details-section">
            <div class="detail-card processes-card">
              <div class="card-header">
                <Cpu class="card-icon" />
                <h3 class="card-title">进程管理</h3>
                <span class="card-badge">{{ processCount }} 个进程</span>
              </div>
              <div class="process-list">
                <div v-for="proc in topProcesses" :key="proc.name" class="process-item">
                  <div class="process-info">
                    <div class="process-icon-wrapper" :style="{ background: proc.color }">
                      <Cpu class="process-icon" />
                    </div>
                    <div class="process-details">
                      <span class="process-name">{{ proc.name }}</span>
                      <span class="process-pid">PID: {{ proc.pid }}</span>
                    </div>
                  </div>
                  <div class="process-usage">
                    <div class="process-bar">
                      <div class="process-bar-fill" :style="{ width: proc.cpu + '%' }"></div>
                    </div>
                    <span class="process-percent">{{ proc.cpu }}%</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="detail-card services-card">
              <div class="card-header">
                <Box class="card-icon" />
                <h3 class="card-title">服务状态</h3>
              </div>
              <div class="service-list">
                <div v-for="service in services" :key="service.name" class="service-item">
                  <div class="service-info">
                    <div class="service-status" :class="service.status"></div>
                    <div class="service-details">
                      <span class="service-name">{{ service.name }}</span>
                      <span class="service-desc">{{ service.description }}</span>
                    </div>
                  </div>
                  <span class="service-time">{{ service.uptime }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <router-view class="system-content" />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { 
  Setting, Monitor, Headset, Refresh, DataLine, 
  Cpu, Box 
} from '@element-plus/icons-vue'
import { useSystemStore } from '@/stores/system'

const systemStore = useSystemStore()
const isRefreshing = ref(false)

const cpuOffset = computed(() => 264 - (264 * systemStore.systemStatus.cpu / 100))
const memoryOffset = computed(() => 264 - (264 * systemStore.systemStatus.memory / 100))
const diskOffset = computed(() => 264 - (264 * systemStore.systemStatus.disk / 100))
const networkOffset = computed(() => 264 - (264 * systemStore.systemStatus.network / 100))

const processCount = ref(47)

const topProcesses = ref([
  { name: 'nginx', pid: '1234', cpu: 23, color: 'rgba(16, 185, 129, 0.2)' },
  { name: 'node', pid: '5678', cpu: 18, color: 'rgba(59, 130, 246, 0.2)' },
  { name: 'redis', pid: '9012', cpu: 12, color: 'rgba(139, 92, 246, 0.2)' },
  { name: 'mysql', pid: '3456', cpu: 8, color: 'rgba(245, 158, 11, 0.2)' },
  { name: 'python', pid: '7890', cpu: 5, color: 'rgba(239, 68, 68, 0.2)' }
])

const services = ref([
  { name: 'API Gateway', description: 'RESTful API服务', status: 'running', uptime: '7d 3h' },
  { name: 'Database', description: 'PostgreSQL数据库', status: 'running', uptime: '7d 3h' },
  { name: 'Cache', description: 'Redis缓存服务', status: 'running', uptime: '7d 2h' },
  { name: 'Message Queue', description: 'RabbitMQ消息队列', status: 'running', uptime: '7d 1h' },
  { name: 'Scheduler', description: '定时任务调度', status: 'warning', uptime: '6d 18h' }
])

function refreshData() {
  isRefreshing.value = true
  setTimeout(() => {
    isRefreshing.value = false
  }, 1000)
}
</script>

<style scoped>
.system-view {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

.system-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.bg-radial {
  background: 
    radial-gradient(ellipse at 20% 50%, rgba(16, 185, 129, 0.08) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 80%, rgba(16, 185, 129, 0.05) 0%, transparent 50%);
}

.bg-grid {
  background-image: 
    linear-gradient(rgba(16, 185, 129, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(16, 185, 129, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
}

.system-layout {
  position: relative;
  z-index: 1;
  display: flex;
  min-height: 100vh;
}

.system-sidebar {
  width: 280px;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  animation: slideLeft 0.5s ease-out;
}

@keyframes slideLeft {
  from { transform: translateX(-100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

.sidebar-header {
  padding: 30px 25px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  width: 32px;
  height: 32px;
  color: var(--accent);
}

.sidebar-logo span {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
}

.sidebar-nav {
  flex: 1;
  padding: 20px 15px;
}

.nav-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px 20px;
  margin-bottom: 5px;
  border-radius: var(--radius-lg);
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 15px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.nav-item:hover {
  background: rgba(16, 185, 129, 0.1);
  color: var(--accent);
}

.nav-item.active {
  background: rgba(16, 185, 129, 0.15);
  color: var(--accent);
}

.nav-icon {
  width: 22px;
  height: 22px;
}

.nav-indicator {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 60%;
  background: var(--accent);
  border-radius: 0 4px 4px 0;
}

.sidebar-footer {
  padding: 20px 25px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.status-indicator {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: var(--text-muted);
}

.status-dot {
  width: 10px;
  height: 10px;
  background: var(--text-muted);
  border-radius: 50%;
}

.status-dot.active {
  background: var(--accent-success);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.4); }
  50% { box-shadow: 0 0 0 10px rgba(34, 197, 94, 0); }
}

.system-main {
  flex: 1;
  padding: 30px;
  overflow-y: auto;
}

.main-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 40px;
  animation: slideUp 0.5s ease-out 0.1s forwards;
  opacity: 0;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.main-title {
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.main-subtitle {
  font-size: 15px;
  color: var(--text-muted);
}

.header-actions {
  display: flex;
  gap: 15px;
}

.refresh-btn {
  width: 50px;
  height: 50px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-lg);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.refresh-btn:hover {
  background: rgba(16, 185, 129, 0.15);
  border-color: var(--accent);
}

.refresh-icon {
  width: 22px;
  height: 22px;
  color: var(--text-secondary);
}

.refresh-icon.spinning {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.dashboard-overview {
  display: grid;
  grid-template-columns: repeat(4, 1fr) 2fr;
  gap: 25px;
  animation: fadeIn 0.5s ease-out 0.2s forwards;
  opacity: 0;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.gauge-section {
  grid-column: span 4;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.gauge-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-xl);
  padding: 25px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  transition: all 0.3s ease;
}

.gauge-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
}

.gauge-container {
  position: relative;
  width: 120px;
  height: 120px;
}

.gauge-svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.gauge-bg {
  fill: none;
  stroke: rgba(255, 255, 255, 0.1);
  stroke-width: 8;
}

.gauge-fill {
  fill: none;
  stroke: var(--accent);
  stroke-width: 8;
  stroke-linecap: round;
  transition: stroke-dashoffset 1s ease;
  filter: drop-shadow(0 0 10px var(--accent));
}

.gauge-fill.memory {
  stroke: #3b82f6;
  filter: drop-shadow(0 0 10px #3b82f6);
}

.gauge-fill.disk {
  stroke: #f59e0b;
  filter: drop-shadow(0 0 10px #f59e0b);
}

.gauge-fill.network {
  stroke: #8b5cf6;
  filter: drop-shadow(0 0 10px #8b5cf6);
}

.gauge-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.gauge-value {
  display: block;
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}

.gauge-label {
  display: block;
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 2px;
}

.gauge-trend {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  font-weight: 600;
}

.gauge-trend.positive {
  color: var(--accent-success);
}

.gauge-trend.negative {
  color: var(--accent-success);
}

.gauge-trend.warning {
  color: var(--accent-warning);
}

.trend-icon {
  width: 16px;
  height: 16px;
}

.details-section {
  grid-column: span 2;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.detail-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-xl);
  padding: 25px;
}

.card-header {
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
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.card-badge {
  margin-left: auto;
  padding: 4px 12px;
  background: rgba(16, 185, 129, 0.15);
  color: var(--accent);
  font-size: 12px;
  font-weight: 600;
  border-radius: 20px;
}

.process-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.process-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 15px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: var(--radius-md);
  transition: all 0.3s ease;
}

.process-item:hover {
  background: rgba(255, 255, 255, 0.06);
}

.process-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.process-icon-wrapper {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.process-icon {
  width: 20px;
  height: 20px;
  color: var(--accent);
}

.process-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.process-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.process-pid {
  font-size: 12px;
  color: var(--text-muted);
}

.process-usage {
  display: flex;
  align-items: center;
  gap: 15px;
}

.process-bar {
  flex: 1;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
}

.process-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), #34d399);
  border-radius: 4px;
  transition: width 0.8s ease;
}

.process-percent {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-primary);
  min-width: 40px;
  text-align: right;
}

.service-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.service-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: var(--radius-md);
  transition: all 0.3s ease;
}

.service-item:hover {
  background: rgba(255, 255, 255, 0.06);
}

.service-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.service-status {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.service-status.running {
  background: var(--accent-success);
  box-shadow: 0 0 10px var(--accent-success);
}

.service-status.warning {
  background: var(--accent-warning);
  box-shadow: 0 0 10px var(--accent-warning);
}

.service-status.stopped {
  background: var(--accent-danger);
}

.service-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.service-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.service-desc {
  font-size: 12px;
  color: var(--text-muted);
}

.service-time {
  font-size: 13px;
  color: var(--text-secondary);
  font-family: monospace;
}

.system-content {
  margin-top: 30px;
}

@media (max-width: 1400px) {
  .gauge-section {
    grid-template-columns: repeat(2, 1fr);
  }
  .dashboard-overview {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .system-sidebar {
    width: 100%;
    position: fixed;
    z-index: 100;
    left: -100%;
    transition: left 0.3s ease;
  }
  .system-sidebar.open {
    left: 0;
  }
  .system-main {
    padding: 20px;
  }
  .main-title {
    font-size: 24px;
  }
}
</style>