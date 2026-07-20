<template>
  <div class="sidebar-wrapper">
    <button 
      class="sidebar-toggle" 
      :class="{ expanded: isExpanded }"
      @click="toggleSidebar"
    >
      <div class="toggle-icon-wrapper">
        <Grid class="toggle-icon" :class="{ spin: isExpanded }" />
      </div>
      <span class="toggle-label">{{ isExpanded ? '收起' : '菜单' }}</span>
    </button>

    <Transition name="slide">
      <aside class="sidebar" :class="{ expanded: isExpanded }" v-if="isExpanded">
        <div class="sidebar-header">
          <div class="logo-mini">
            <div class="logo-ring"></div>
            <div class="logo-core"></div>
          </div>
          <span class="logo-text">yunle</span>
        </div>
        
        <nav class="sidebar-nav">
          <router-link 
            v-for="item in menuItems" 
            :key="item.path"
            :to="item.path"
            class="nav-item"
            :class="{ active: $route.path.startsWith(item.path) }"
            @click="isExpanded = false"
          >
            <component :is="item.icon" class="nav-icon" />
            <span class="nav-text">{{ item.label }}</span>
            <span class="nav-badge" v-if="item.badge">{{ item.badge }}</span>
          </router-link>
        </nav>
        
        <div class="sidebar-footer">
          <div class="footer-info">
            <span class="info-text">v2.0.0</span>
            <span class="info-dot"></span>
            <span class="info-text">系统就绪</span>
          </div>
        </div>
      </aside>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { 
  Monitor, 
  Grid, 
  Connection, 
  Folder, 
  Brush, 
  Cpu, 
  Briefcase, 
  TurnOff,
  Setting
} from '@element-plus/icons-vue'

const isExpanded = ref(false)

const menuItems = [
  { path: '/desktop', label: '桌面', icon: Monitor },
  { path: '/system', label: '系统', icon: Setting },
  { path: '/dashboard', label: '数据看板', icon: Grid },
  { path: '/workflow', label: 'AI工作流', icon: Connection },
  { path: '/projects', label: '项目管理', icon: Folder },
  { path: '/design', label: '创意设计', icon: Brush },
  { path: '/dev', label: '技术开发', icon: Cpu },
  { path: '/productivity', label: '办公效率', icon: Briefcase },
  { path: '/offline', label: '离线模式', icon: TurnOff, badge: 'NEW' }
]

function toggleSidebar() {
  isExpanded.value = !isExpanded.value
}
</script>

<style scoped>
.sidebar-wrapper {
  position: fixed;
  top: 50%;
  right: 0;
  transform: translateY(-50%);
  z-index: 1000;
  display: flex;
  flex-direction: row-reverse;
  align-items: center;
}

.sidebar-toggle {
  position: relative;
  width: 48px;
  height: 120px;
  background: rgba(20, 20, 30, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-right: none;
  border-radius: 12px 0 0 12px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s ease;
  box-shadow: -10px 0 30px rgba(0, 0, 0, 0.3);
}

.sidebar-toggle:hover {
  width: 56px;
  background: rgba(30, 30, 45, 0.9);
  border-color: var(--accent-primary);
  box-shadow: -15px 0 40px rgba(0, 212, 255, 0.2);
}

.sidebar-toggle.expanded {
  border-radius: 12px 0 0 12px;
}

.toggle-icon-wrapper {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.toggle-icon {
  width: 24px;
  height: 24px;
  color: var(--accent-primary);
  transition: transform 0.4s ease;
}

.toggle-icon.spin {
  animation: toggleSpin 0.4s ease-out;
}

@keyframes toggleSpin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(90deg); }
}

.toggle-label {
  font-size: 11px;
  color: var(--text-secondary);
  writing-mode: vertical-rl;
  text-orientation: mixed;
  letter-spacing: 2px;
}

.sidebar {
  position: absolute;
  top: 50%;
  right: 48px;
  transform: translateY(-50%);
  width: 240px;
  height: 500px;
  background: rgba(20, 20, 30, 0.9);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-right: none;
  border-radius: 16px 0 0 16px;
  display: flex;
  flex-direction: column;
  box-shadow: -20px 0 60px rgba(0, 0, 0, 0.4);
}

.sidebar-header {
  height: 60px;
  display: flex;
  align-items: center;
  padding: 0 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.logo-mini {
  position: relative;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
}

.logo-ring {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: 2px solid var(--accent-primary);
  border-radius: 50%;
}

.logo-ring::before {
  content: '';
  position: absolute;
  top: -3px;
  left: 50%;
  width: 6px;
  height: 6px;
  background: var(--accent-primary);
  border-radius: 50%;
  transform: translateX(-50%);
}

.logo-core {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 20px;
  height: 20px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.logo-text {
  margin-left: 12px;
  font-size: 16px;
  font-weight: 600;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  white-space: nowrap;
}

.sidebar-nav {
  flex: 1;
  padding: 15px 0;
  overflow-y: auto;
}

.nav-item {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.3s ease;
  border-left: 3px solid transparent;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.03);
  color: var(--text-primary);
}

.nav-item.active {
  background: rgba(0, 212, 255, 0.1);
  color: var(--accent-primary);
  border-left-color: var(--accent-primary);
}

.nav-icon {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}

.nav-text {
  margin-left: 14px;
  font-size: 14px;
  white-space: nowrap;
}

.nav-badge {
  margin-left: auto;
  padding: 2px 8px;
  background: var(--accent-danger);
  color: white;
  font-size: 10px;
  font-weight: 600;
  border-radius: 10px;
}

.sidebar-footer {
  padding: 15px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.footer-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.info-text {
  font-size: 11px;
  color: var(--text-muted);
}

.info-dot {
  width: 4px;
  height: 4px;
  background: #10b981;
  border-radius: 50%;
  animation: dotPulse 2s ease-in-out infinite;
}

@keyframes dotPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.slide-enter-from {
  opacity: 0;
  transform: translateY(-50%) translateX(100%);
}

.slide-leave-to {
  opacity: 0;
  transform: translateY(-50%) translateX(100%);
}

.sidebar-nav::-webkit-scrollbar {
  width: 4px;
}

.sidebar-nav::-webkit-scrollbar-track {
  background: transparent;
}

.sidebar-nav::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
}

.sidebar-nav::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.2);
}
</style>