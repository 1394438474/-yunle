<template>
  <div class="desktop-container">
    <div class="desktop-bg">
      <div class="bg-grid"></div>
      <div class="bg-gradient"></div>
      <div class="bg-particles">
        <div v-for="i in 40" :key="i" class="particle" :style="{ 
          '--x': Math.random() * 100 + '%', 
          '--y': Math.random() * 100 + '%',
          '--size': Math.random() * 4 + 1 + 'px',
          '--duration': Math.random() * 20 + 10 + 's',
          '--delay': Math.random() * 10 + 's',
          '--opacity': Math.random() * 0.4 + 0.05
        }"></div>
      </div>
      <div class="bg-glow-orbs">
        <div class="glow-orb orb-1"></div>
        <div class="glow-orb orb-2"></div>
      </div>
    </div>

    <div class="control-center">
      <button 
        class="control-btn" 
        :class="{ expanded: systemStore.isControlExpanded }"
        @click="toggleExpand"
      >
        <div class="btn-ring btn-ring-1"></div>
        <div class="btn-ring btn-ring-2"></div>
        <div class="btn-core">
          <Grid class="btn-icon" :class="{ spin: systemStore.isControlExpanded }" />
          <span>{{ systemStore.isControlExpanded ? '收回' : '总控' }}</span>
        </div>
        <div class="btn-pulse"></div>
      </button>
    </div>

    <Transition name="modules">
      <div class="modules-container" :class="{ visible: systemStore.isControlExpanded, collapsing: isCollapsing, 'has-expanded': expandedModule }">
        <div 
          v-for="(module, index) in modules" 
          :key="module.id"
          class="module-window"
          :class="{ active: activeModule === module.id }"
          :style="getModuleStyle(index)"
          @click="toggleModuleExpand(module)"
        >
          <div class="module-mini" :style="{ '--accent': module.accent }">
            <component :is="module.icon" class="mini-icon" />
          </div>
        </div>
      </div>
    </Transition>

    <Transition name="popup">
      <div v-if="expandedModule" class="floating-popup" :style="getFloatingPopupStyle()">
        <div class="module-popup" :style="{ '--accent': currentExpandedModule?.accent }">
          <div class="popup-header">
            <div class="popup-icon-wrapper">
              <component :is="currentExpandedModule?.icon" class="popup-icon" />
            </div>
            <span class="popup-title">{{ currentExpandedModule?.name }}</span>
            <button class="popup-close" @click.stop="expandedModule = null">
              <CircleClose class="close-icon" />
            </button>
          </div>
          
          <div class="popup-content">
            <div v-if="currentExpandedModule?.id === 'system'" class="preview-system">
              <div class="system-row" @click.stop="selectItem(currentExpandedModule.id, 'CPU监控')">
                <Cpu class="system-icon" />
                <span class="system-text">CPU: {{ systemStore.systemStatus.cpu || '45%' }}</span>
              </div>
              <div class="system-row" @click.stop="selectItem(currentExpandedModule.id, '内存监控')">
                <DataLine class="system-icon" />
                <span class="system-text">内存: {{ systemStore.systemStatus.memory || '68%' }}</span>
              </div>
              <div class="system-row" @click.stop="selectItem(currentExpandedModule.id, '进程管理')">
                <TurnOff class="system-icon" />
                <span class="system-text">进程: {{ systemStore.processes.length || 12 }}</span>
              </div>
            </div>
            
            <div v-if="currentExpandedModule?.id === 'dashboard'" class="preview-dashboard">
              <div class="stock-list">
                <div v-for="stock in stocksStore.stocks.slice(0, 3)" :key="stock.symbol" class="stock-item" @click.stop="selectItem(currentExpandedModule.id, stock.name)">
                  <span class="stock-name">{{ stock.name }}</span>
                  <span class="stock-price" :class="stock.change >= 0 ? 'up' : 'down'">
                    {{ stock.price }}
                  </span>
                </div>
              </div>
            </div>
            
            <div v-if="currentExpandedModule?.id === 'workflow'" class="preview-workflow">
              <div class="workflow-list">
                <div class="workflow-item" @click.stop="selectItem(currentExpandedModule.id, 'AI写作')">
                  <Edit class="workflow-icon" />
                  <span>AI写作</span>
                </div>
                <div class="workflow-item" @click.stop="selectItem(currentExpandedModule.id, '语音转文字')">
                  <Headset class="workflow-icon" />
                  <span>语音转文字</span>
                </div>
                <div class="workflow-item" @click.stop="selectItem(currentExpandedModule.id, '代码生成')">
                  <Cpu class="workflow-icon" />
                  <span>代码生成</span>
                </div>
              </div>
            </div>
            
            <div v-if="currentExpandedModule?.id === 'projects'" class="preview-projects">
              <div class="project-list">
                <div class="project-item" @click.stop="selectItem(currentExpandedModule.id, '文档管理')">
                  <Files class="project-icon" />
                  <span>文档管理</span>
                </div>
                <div class="project-item" @click.stop="selectItem(currentExpandedModule.id, '知识库')">
                  <Document class="project-icon" />
                  <span>知识库</span>
                </div>
                <div class="project-item" @click.stop="selectItem(currentExpandedModule.id, '批量处理')">
                  <Box class="project-icon" />
                  <span>批量处理</span>
                </div>
              </div>
            </div>
            
            <div v-if="currentExpandedModule?.id === 'design'" class="preview-design">
              <div class="design-list">
                <div class="design-item" @click.stop="selectItem(currentExpandedModule.id, '图片生成')">
                  <Picture class="design-icon" />
                  <span>图片生成</span>
                </div>
                <div class="design-item" @click.stop="selectItem(currentExpandedModule.id, '视频生成')">
                  <Monitor class="design-icon" />
                  <span>视频生成</span>
                </div>
                <div class="design-item" @click.stop="selectItem(currentExpandedModule.id, '创意设计')">
                  <MagicStick class="design-icon" />
                  <span>创意设计</span>
                </div>
              </div>
            </div>
            
            <div v-if="currentExpandedModule?.id === 'dev'" class="preview-dev">
              <div class="dev-list">
                <div class="dev-item" @click.stop="selectItem(currentExpandedModule.id, '代码工具')">
                  <Cpu class="dev-icon" />
                  <span>代码工具</span>
                </div>
                <div class="dev-item" @click.stop="selectItem(currentExpandedModule.id, 'API管理')">
                  <Connection class="dev-icon" />
                  <span>API管理</span>
                </div>
                <div class="dev-item" @click.stop="selectItem(currentExpandedModule.id, '模型管理')">
                  <Setting class="dev-icon" />
                  <span>模型管理</span>
                </div>
              </div>
            </div>
            
            <div v-if="currentExpandedModule?.id === 'productivity'" class="preview-productivity">
              <div class="prod-list">
                <div class="prod-item" @click.stop="selectItem(currentExpandedModule.id, 'SEO文章')">
                  <Document class="prod-icon" />
                  <span>SEO文章</span>
                </div>
                <div class="prod-item" @click.stop="selectItem(currentExpandedModule.id, 'PRD文档')">
                  <Files class="prod-icon" />
                  <span>PRD文档</span>
                </div>
                <div class="prod-item" @click.stop="selectItem(currentExpandedModule.id, '数据分析')">
                  <DataLine class="prod-icon" />
                  <span>数据分析</span>
                </div>
              </div>
            </div>
            
            <div v-if="currentExpandedModule?.id === 'offline'" class="preview-offline">
              <div class="offline-list">
                <div class="offline-item" @click.stop="selectItem(currentExpandedModule.id, '离线模型')">
                  <MagicStick class="offline-icon" />
                  <span>离线模型</span>
                </div>
                <div class="offline-item" @click.stop="selectItem(currentExpandedModule.id, '离线语音')">
                  <Headset class="offline-icon" />
                  <span>离线语音</span>
                </div>
                <div class="offline-item" @click.stop="selectItem(currentExpandedModule.id, '离线知识')">
                  <Document class="offline-icon" />
                  <span>离线知识</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="popup-footer">
            <button class="footer-btn" @click.stop="navigateTo(currentExpandedModule?.route || '/desktop')">
              <ArrowRight class="footer-arrow" />
              <span>进入</span>
            </button>
          </div>
        </div>
      </div>
    </Transition>

    <Transition name="detail">
      <div class="detail-overlay" v-if="showDetail" @click="closeDetail">
        <div class="detail-panel" @click.stop>
          <div class="detail-header">
            <div class="detail-icon-wrapper" :style="{ background: getModuleAccent(selectedItem?.moduleId) }">
              <component :is="getModuleIcon(selectedItem?.moduleId)" class="detail-icon" />
            </div>
            <div class="detail-info">
              <h3 class="detail-title">{{ selectedItem?.itemName }}</h3>
              <span class="detail-module">{{ getModuleName(selectedItem?.moduleId) }}</span>
            </div>
            <button class="detail-close" @click="closeDetail">
              <CircleClose class="close-icon" />
            </button>
          </div>
          <div class="detail-content">
            <MiniAIWriting v-if="selectedItem?.itemName === 'AI写作'" />
            <MiniAIWriting v-else-if="selectedItem?.itemName === 'SEO文章'" />
            <MiniAIWriting v-else-if="selectedItem?.itemName === 'PRD文档'" />
            <MiniImageGen v-else-if="selectedItem?.itemName === '图片生成'" />
            <MiniImageGen v-else-if="selectedItem?.itemName === '视频生成'" />
            <MiniImageGen v-else-if="selectedItem?.itemName === '创意设计'" />
            <MiniStockDetail v-else-if="selectedItem?.moduleId === 'dashboard'" :stockName="selectedItem?.itemName" />
            <MiniCodeGen v-else-if="selectedItem?.itemName === '代码生成'" />
            <MiniCodeGen v-else-if="selectedItem?.itemName === '代码工具'" />
            <MiniCodeGen v-else-if="selectedItem?.itemName === 'API管理'" />
            
            <div v-else-if="selectedItem?.moduleId === 'system'" class="detail-system">
              <div class="detail-card">
                <Cpu class="detail-card-icon" />
                <div class="detail-card-content">
                  <span class="detail-card-title">CPU使用率</span>
                  <span class="detail-card-value">{{ systemStore.systemStatus.cpu || '45%' }}</span>
                </div>
              </div>
              <div class="detail-card">
                <DataLine class="detail-card-icon" />
                <div class="detail-card-content">
                  <span class="detail-card-title">内存使用</span>
                  <span class="detail-card-value">{{ systemStore.systemStatus.memory || '68%' }}</span>
                </div>
              </div>
              <div class="detail-card">
                <TurnOff class="detail-card-icon" />
                <div class="detail-card-content">
                  <span class="detail-card-title">运行进程</span>
                  <span class="detail-card-value">{{ systemStore.processes.length || 12 }}</span>
                </div>
              </div>
            </div>
            
            <div v-else class="detail-default">
              <div class="detail-placeholder">
                <Grid class="placeholder-icon" />
                <span class="placeholder-text">{{ selectedItem?.itemName }} 功能详情</span>
                <span class="placeholder-hint">点击对应功能即可使用</span>
              </div>
            </div>
          </div>
          <div class="detail-footer">
            <button class="detail-btn-secondary" @click="closeDetail">关闭</button>
            <button class="detail-btn-primary" @click="navigateTo(getModuleRoute(selectedItem?.moduleId))">
              <ArrowRight class="btn-arrow" />
              <span>进入完整页面</span>
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, markRaw } from 'vue'
import { useSystemStore } from '@/stores/system'
import { useStocksStore } from '@/stores/stocks'
import { useRouter } from 'vue-router'
import { 
  Grid, DataLine, Headset, TurnOff, Cpu, Box, DataBoard, Files, 
  Document, Cloudy, Calendar, Star, Edit, Monitor, Picture, 
  ArrowRight, Setting, Connection, MagicStick, CircleClose,
  Folder, Briefcase
} from '@element-plus/icons-vue'
import MiniAIWriting from '@/components/mini/MiniAIWriting.vue'
import MiniImageGen from '@/components/mini/MiniImageGen.vue'
import MiniStockDetail from '@/components/mini/MiniStockDetail.vue'
import MiniCodeGen from '@/components/mini/MiniCodeGen.vue'

const systemStore = useSystemStore()
const stocksStore = useStocksStore()
const router = useRouter()

const isCollapsing = ref(false)
const activeModule = ref(null)
const selectedItem = ref(null)
const showDetail = ref(false)
const expandedModule = ref(null)

const modules = reactive([
  { id: 'system', name: '系统监控', icon: markRaw(Cpu), route: '/system', x: 0, y: 0, accent: '#10b981' },
  { id: 'dashboard', name: '数据看板', icon: markRaw(Grid), route: '/dashboard', x: 0, y: 0, accent: '#8b5cf6' },
  { id: 'workflow', name: 'AI工作流', icon: markRaw(Connection), route: '/workflow', x: 0, y: 0, accent: '#f59e0b' },
  { id: 'projects', name: '项目管理', icon: markRaw(Folder), route: '/projects', x: 0, y: 0, accent: '#ef4444' },
  { id: 'design', name: '创意设计', icon: markRaw(Picture), route: '/design', x: 0, y: 0, accent: '#ec4899' },
  { id: 'dev', name: '技术开发', icon: markRaw(Setting), route: '/dev', x: 0, y: 0, accent: '#3b82f6' },
  { id: 'productivity', name: '办公效率', icon: markRaw(Briefcase), route: '/productivity', x: 0, y: 0, accent: '#14b8a6' },
  { id: 'offline', name: '离线模式', icon: markRaw(Cloudy), route: '/offline', x: 0, y: 0, accent: '#6366f1' }
])

const dragState = reactive({
  dragging: false,
  moduleId: null,
  offsetX: 0,
  offsetY: 0
})

const positions = computed(() => {
  const radius = 180
  return modules.map((_, index) => {
    const angle = (index * 360 / modules.length) * (Math.PI / 180)
    return {
      x: Math.round(radius * Math.cos(angle)),
      y: Math.round(radius * Math.sin(angle))
    }
  })
})

const currentExpandedModule = computed(() => {
  return modules.find(m => m.id === expandedModule.value)
})

function getFloatingPopupStyle() {
  const module = currentExpandedModule.value
  if (!module) return {}
  
  const index = modules.findIndex(m => m.id === module.id)
  const pos = positions.value[index]
  
  return {
    left: `calc(50% + ${pos.x}px)`,
    top: `calc(50% + ${pos.y}px)`,
    '--accent': module.accent
  }
}

function getModuleStyle(index) {
  const module = modules[index]
  const savedPos = systemStore.getModulePosition(module.id)
  const pos = savedPos || positions.value[index]
  return {
    '--target-x': pos.x + 'px',
    '--target-y': pos.y + 'px',
    '--accent': module.accent,
    '--delay': index * 0.12 + 's',
    '--reverse-delay': (modules.length - 1 - index) * 0.1 + 's'
  }
}

function toggleExpand() {
  if (systemStore.isControlExpanded) {
    isCollapsing.value = true
    expandedModule.value = null
    setTimeout(() => {
      systemStore.setControlExpanded(false)
      isCollapsing.value = false
    }, 600)
  } else {
    systemStore.setControlExpanded(true)
    expandedModule.value = null
  }
}

function toggleModuleExpand(module) {
  if (expandedModule.value === module.id) {
    expandedModule.value = null
  } else {
    expandedModule.value = module.id
  }
}

function selectItem(moduleId, itemName) {
  selectedItem.value = { moduleId, itemName }
  showDetail.value = true
}

function closeDetail() {
  showDetail.value = false
  selectedItem.value = null
}

function getModuleAccent(moduleId) {
  const module = modules.find(m => m.id === moduleId)
  return module?.accent || '#6366f1'
}

function getModuleIcon(moduleId) {
  const module = modules.find(m => m.id === moduleId)
  return module?.icon || Grid
}

function getModuleName(moduleId) {
  const module = modules.find(m => m.id === moduleId)
  return module?.name || ''
}

function getModuleRoute(moduleId) {
  const module = modules.find(m => m.id === moduleId)
  return module?.route || '/desktop'
}



function navigateTo(route) {
  router.push(route)
}

function startDrag(event, module) {
  dragState.dragging = true
  dragState.moduleId = module.id
  dragState.offsetX = event.clientX - module.x
  dragState.offsetY = event.clientY - module.y
  activeModule.value = module.id
  
  document.addEventListener('mousemove', onDrag)
  document.addEventListener('mouseup', stopDrag)
}

function onDrag(event) {
  if (dragState.dragging && dragState.moduleId) {
    const module = modules.find(m => m.id === dragState.moduleId)
    if (module) {
      module.x = event.clientX - dragState.offsetX
      module.y = event.clientY - dragState.offsetY
      systemStore.saveModulePosition(module.id, module.x, module.y)
    }
  }
}

function stopDrag() {
  dragState.dragging = false
  dragState.moduleId = null
  activeModule.value = null
  
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
}

onMounted(() => {
  systemStore.fetchSystemStatus()
  systemStore.fetchProcesses()
  stocksStore.fetchStocks()
})

onUnmounted(() => {
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
})
</script>

<style scoped>
.desktop-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.desktop-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.bg-grid {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px);
  background-size: 60px 60px;
  animation: gridMove 30s linear infinite;
}

@keyframes gridMove {
  0% { transform: translate(0, 0); }
  100% { transform: translate(60px, 60px); }
}

.bg-gradient {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: 
    radial-gradient(ellipse at 10% 10%, rgba(0, 212, 255, 0.15) 0%, transparent 40%),
    radial-gradient(ellipse at 90% 90%, rgba(124, 58, 237, 0.15) 0%, transparent 40%),
    radial-gradient(ellipse at 50% 50%, rgba(0, 212, 255, 0.05) 0%, transparent 60%);
}

.bg-particles .particle {
  position: absolute;
  left: var(--x);
  top: var(--y);
  width: var(--size);
  height: var(--size);
  background: var(--accent-primary);
  border-radius: 50%;
  opacity: var(--opacity);
  animation: float var(--duration) ease-in-out var(--delay) infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0) translateX(0); opacity: var(--opacity); }
  50% { transform: translateY(-100px) translateX(40px); opacity: calc(var(--opacity) * 1.5); }
}

.bg-glow-orbs {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.glow-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(150px);
  opacity: 0.25;
}

.orb-1 {
  width: 700px;
  height: 700px;
  top: -250px;
  left: -250px;
  background: var(--accent-primary);
  animation: orbMove1 25s ease-in-out infinite;
}

.orb-2 {
  width: 600px;
  height: 600px;
  bottom: -200px;
  right: -200px;
  background: var(--accent-secondary);
  animation: orbMove2 30s ease-in-out infinite;
}

@keyframes orbMove1 {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(120px, 80px); }
}

@keyframes orbMove2 {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(-100px, -80px); }
}

.control-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 100;
}

.control-btn {
  position: relative;
  width: 140px;
  height: 140px;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.control-btn:hover {
  transform: scale(1.08);
}

.btn-ring {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: 2px solid var(--accent-primary);
  border-radius: 50%;
}

.btn-ring-1 {
  animation: btnRingPulse1 2s ease-out infinite;
}

.btn-ring-2 {
  animation: btnRingPulse2 2.5s ease-out infinite;
}

@keyframes btnRingPulse1 {
  0% { transform: scale(1); opacity: 1; }
  100% { transform: scale(1.5); opacity: 0; }
}

@keyframes btnRingPulse2 {
  0% { transform: scale(1); opacity: 1; }
  100% { transform: scale(1.7); opacity: 0; }
}

.btn-core {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border-radius: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  box-shadow: 0 15px 60px rgba(0, 212, 255, 0.4);
  transition: all 0.3s ease;
}

.control-btn:hover .btn-core {
  box-shadow: 0 20px 80px rgba(0, 212, 255, 0.6);
}

.btn-icon {
  width: 32px;
  height: 32px;
  color: white;
  transition: transform 0.5s ease;
}

.btn-icon.spin {
  animation: iconSpin 0.5s ease-out;
}

@keyframes iconSpin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(180deg); }
}

.btn-core span {
  font-size: 18px;
  font-weight: 700;
  color: white;
  letter-spacing: 2px;
}

.btn-pulse {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 120px;
  height: 120px;
  background: radial-gradient(circle, rgba(0, 212, 255, 0.3) 0%, transparent 70%);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  animation: btnPulse 2s ease-in-out infinite;
}

@keyframes btnPulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
  50% { transform: translate(-50%, -50%) scale(1.4); opacity: 0; }
}

.modules-container {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 500px;
  height: 500px;
  transform: translate(-50%, -50%);
  pointer-events: none;
  animation: containerRotate 30s linear infinite;
}

.modules-container.visible {
  pointer-events: auto;
}

.modules-container:hover,
.modules-container.has-expanded {
  animation-play-state: paused;
}

.module-window {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 56px;
  height: 56px;
  cursor: pointer;
  transform: translate(calc(-50% + var(--target-x)), calc(-50% + var(--target-y))) scale(0);
  opacity: 0;
  transition: transform 0.3s ease;
}

.modules-container.visible .module-window {
  animation: iconExpand 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  animation-delay: var(--delay);
}

.modules-container.collapsing .module-window {
  animation: iconCollapse 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  animation-delay: var(--reverse-delay);
}

.module-window:hover {
  transform: translate(calc(-50% + var(--target-x)), calc(-50% + var(--target-y))) scale(1.2);
}

.module-mini {
  width: 56px;
  height: 56px;
  background: rgba(20, 20, 30, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 50%;
  border: 2px solid var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), 0 0 20px var(--accent);
  transition: all 0.3s ease;
}

.module-window:hover .module-mini {
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.6), 0 0 30px var(--accent);
}

.module-window.expanded .module-mini {
  border-color: var(--accent);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.6), 0 0 40px var(--accent);
}

.mini-icon {
  width: 24px;
  height: 24px;
  color: var(--accent);
}

.floating-popup {
  position: absolute;
  transform: translate(-50%, -50%);
  z-index: 200;
}

.module-popup {
  width: 280px;
  background: rgba(20, 20, 30, 0.95);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  pointer-events: auto;
  z-index: 300;
}

.popup-enter-active {
  animation: popupExpand 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.popup-leave-active {
  animation: popupCollapse 0.2s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

@keyframes iconExpand {
  0% {
    transform: translate(calc(-50% + var(--target-x)), calc(-50% + var(--target-y))) scale(0) rotate(-180deg);
    opacity: 0;
  }
  100% {
    transform: translate(calc(-50% + var(--target-x)), calc(-50% + var(--target-y))) scale(1) rotate(0deg);
    opacity: 1;
  }
}

@keyframes iconCollapse {
  0% {
    transform: translate(calc(-50% + var(--target-x)), calc(-50% + var(--target-y))) scale(1) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translate(calc(-50% + var(--target-x)), calc(-50% + var(--target-y))) scale(0) rotate(180deg);
    opacity: 0;
  }
}

@keyframes popupExpand {
  0% {
    transform: scale(0.8);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes popupCollapse {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(0.8);
    opacity: 0;
  }
}

@keyframes containerRotate {
  0% {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  100% {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}

.module-window.active {
  cursor: grabbing;
  z-index: 200;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6), 0 0 40px var(--accent);
}

.module-window:hover {
  border-color: var(--accent);
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.5), 0 0 30px var(--accent);
}

.popup-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.popup-icon-wrapper {
  width: 36px;
  height: 36px;
  background: var(--accent);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.popup-icon {
  width: 18px;
  height: 18px;
  color: white;
}

.popup-title {
  flex: 1;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.popup-close {
  width: 28px;
  height: 28px;
  border: none;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.popup-close:hover {
  background: rgba(239, 68, 68, 0.2);
}

.close-icon {
  width: 14px;
  height: 14px;
  color: var(--text-secondary);
}

.popup-content {
  padding: 16px;
  max-height: 200px;
  overflow-y: auto;
}

.content-preview {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.preview-system {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.system-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
}

.system-icon {
  width: 18px;
  height: 18px;
  color: var(--accent-primary);
}

.system-text {
  font-size: 13px;
  color: var(--text-secondary);
}

.preview-dashboard {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stock-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.stock-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
}

.stock-name {
  font-size: 12px;
  color: var(--text-secondary);
}

.stock-price {
  font-size: 13px;
  font-weight: 600;
}

.stock-price.up {
  color: #10b981;
}

.stock-price.down {
  color: #ef4444;
}

.preview-workflow,
.preview-projects,
.preview-design,
.preview-dev,
.preview-productivity,
.preview-offline {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.workflow-list,
.project-list,
.design-list,
.dev-list,
.prod-list,
.offline-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.workflow-item,
.project-item,
.design-item,
.dev-item,
.prod-item,
.offline-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
}

.workflow-icon,
.project-icon,
.design-icon,
.dev-icon,
.prod-icon,
.offline-icon {
  width: 16px;
  height: 16px;
  color: var(--accent-primary);
}

.workflow-item span,
.project-item span,
.design-item span,
.dev-item span,
.prod-item span,
.offline-item span {
  font-size: 12px;
  color: var(--text-secondary);
}

.popup-footer {
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.03);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.footer-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 20px;
  background: var(--accent);
  border: none;
  border-radius: 8px;
  color: white;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.footer-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.footer-arrow {
  width: 14px;
  height: 14px;
}

.modules-enter-active,
.modules-leave-active {
  transition: opacity 0.4s ease;
}

.modules-enter-from,
.modules-leave-to {
  opacity: 0;
}

.detail-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.detail-panel {
  width: 480px;
  background: rgba(20, 20, 30, 0.95);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  overflow: hidden;
  box-shadow: 0 40px 120px rgba(0, 0, 0, 0.6);
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.detail-icon-wrapper {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.detail-icon {
  width: 24px;
  height: 24px;
  color: white;
}

.detail-info {
  flex: 1;
}

.detail-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.detail-module {
  font-size: 12px;
  color: var(--text-muted);
}

.detail-close {
  width: 36px;
  height: 36px;
  border: none;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.detail-close:hover {
  background: rgba(239, 68, 68, 0.2);
}

.detail-content {
  padding: 24px;
}

.detail-system {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.detail-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
}

.detail-card-icon {
  width: 28px;
  height: 28px;
  color: var(--accent-primary);
}

.detail-card-content {
  text-align: center;
}

.detail-card-title {
  display: block;
  font-size: 11px;
  color: var(--text-muted);
}

.detail-card-value {
  display: block;
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
}

.detail-dashboard {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.detail-stock-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.detail-stock-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 10px;
}

.detail-stock-name {
  font-size: 13px;
  color: var(--text-secondary);
}

.detail-stock-price {
  font-size: 16px;
  font-weight: 600;
}

.detail-stock-price.up {
  color: #10b981;
}

.detail-stock-price.down {
  color: #ef4444;
}

.detail-stock-change {
  font-size: 12px;
  font-weight: 500;
}

.detail-stock-change.up {
  color: #10b981;
}

.detail-stock-change.down {
  color: #ef4444;
}

.detail-default {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.detail-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.placeholder-icon {
  width: 48px;
  height: 48px;
  color: var(--accent-primary);
  opacity: 0.5;
}

.placeholder-text {
  font-size: 16px;
  color: var(--text-secondary);
}

.placeholder-hint {
  font-size: 12px;
  color: var(--text-muted);
}

.detail-footer {
  display: flex;
  gap: 12px;
  padding: 20px 24px;
  background: rgba(255, 255, 255, 0.03);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.detail-btn-secondary {
  flex: 1;
  padding: 12px 20px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.detail-btn-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
}

.detail-btn-primary {
  flex: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 20px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border: none;
  border-radius: 10px;
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.detail-btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
}

.btn-arrow {
  width: 14px;
  height: 14px;
}

.detail-enter-active,
.detail-leave-active {
  transition: all 0.3s ease;
}

.detail-enter-from {
  opacity: 0;
  transform: scale(0.9);
}

.detail-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

.system-row:hover,
.stock-item:hover,
.workflow-item:hover,
.project-item:hover,
.design-item:hover,
.dev-item:hover,
.prod-item:hover,
.offline-item:hover {
  cursor: pointer;
  background: rgba(255, 255, 255, 0.08);
  transform: translateX(4px);
}
</style>