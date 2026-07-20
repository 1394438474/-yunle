<template>
  <div class="workflow-view" :style="{ '--accent': '#f59e0b' }">
    <div class="workflow-bg">
      <div class="bg-radial"></div>
      <div class="bg-lines"></div>
    </div>

    <div class="workflow-layout">
      <header class="workflow-header">
        <div class="header-content">
          <div class="header-icon">
            <Connection class="icon" />
          </div>
          <div class="header-text">
            <h1 class="header-title">AI工作流</h1>
            <p class="header-subtitle">智能助手与自动化任务管理</p>
          </div>
        </div>
        
        <nav class="header-nav">
          <router-link 
            to="/workflow/writing" 
            class="nav-item" 
            :class="{ active: $route.path.includes('writing') }"
          >
            <Edit class="nav-icon" />
            <span>AI写作</span>
          </router-link>
          <router-link 
            to="/workflow/speech-to-text" 
            class="nav-item" 
            :class="{ active: $route.path.includes('speech-to-text') }"
          >
            <Headset class="nav-icon" />
            <span>语音转写</span>
          </router-link>
          <router-link 
            to="/workflow/code-gen" 
            class="nav-item" 
            :class="{ active: $route.path.includes('code-gen') }"
          >
            <Document class="nav-icon" />
            <span>代码生成</span>
          </router-link>
          <router-link 
            to="/workflow/creative" 
            class="nav-item" 
            :class="{ active: $route.path.includes('creative') }"
          >
            <Brush class="nav-icon" />
            <span>创意生成</span>
          </router-link>
        </nav>
      </header>

      <main class="workflow-main">
        <div class="timeline-container">
          <div class="timeline-header">
            <h2 class="timeline-title">任务时间轴</h2>
            <div class="timeline-filters">
              <button class="filter-btn active" @click="activeFilter = 'all'">全部</button>
              <button class="filter-btn" @click="activeFilter = 'writing'">写作</button>
              <button class="filter-btn" @click="activeFilter = 'code'">代码</button>
              <button class="filter-btn" @click="activeFilter = 'creative'">创意</button>
            </div>
          </div>

          <div class="timeline">
            <div class="timeline-line"></div>
            
            <TransitionGroup name="timeline-item" tag="div" class="timeline-items">
              <div 
                v-for="(task, index) in filteredTasks" 
                :key="task.id"
                class="timeline-card"
                :class="[task.type, { active: task.status === 'active' }]"
                :style="{ '--delay': (index * 0.15) + 's' }"
              >
                <div class="card-glow"></div>
                
                <div class="timeline-dot">
                  <div class="dot-inner" :class="task.type"></div>
                  <div class="dot-pulse" :class="task.type"></div>
                </div>

                <div class="timeline-content">
                  <div class="content-header">
                    <div class="task-meta">
                      <span class="task-time">{{ task.time }}</span>
                      <span class="task-tag" :class="task.type">{{ task.tag }}</span>
                    </div>
                    <span class="task-status" :class="task.status">
                      <span class="status-dot"></span>
                      {{ task.status === 'active' ? '运行中' : task.status === 'completed' ? '已完成' : '待处理' }}
                    </span>
                  </div>

                  <h3 class="task-title">{{ task.title }}</h3>
                  <p class="task-desc">{{ task.description }}</p>

                  <div class="content-footer">
                    <div class="task-stats">
                      <div class="stat">
                        <Star class="stat-icon" />
                        <span>{{ task.duration }}</span>
                      </div>
                      <div class="stat">
                        <Cpu class="stat-icon" />
                        <span>{{ task.tokens }} tokens</span>
                      </div>
                    </div>
                    <button class="task-action" @click="viewTask(task)">
                      <ArrowRight class="action-icon" />
                    </button>
                  </div>
                </div>

                <div class="card-border"></div>
              </div>
            </TransitionGroup>
          </div>
        </div>

        <div class="quick-actions">
          <div class="section-title">
            <MagicStick class="title-icon" />
            <span>快速启动</span>
          </div>
          
          <div class="action-grid">
            <div class="action-card writing" @click="$router.push('/workflow/writing')">
              <div class="action-icon-wrapper">
                <Edit class="action-icon" />
              </div>
              <div class="action-info">
                <h4 class="action-title">AI写作</h4>
                <p class="action-desc">智能文章生成与编辑</p>
              </div>
              <div class="action-arrow">
                <ArrowRight class="arrow" />
              </div>
            </div>

            <div class="action-card code" @click="$router.push('/workflow/code-gen')">
              <div class="action-icon-wrapper">
                <Document class="action-icon" />
              </div>
              <div class="action-info">
                <h4 class="action-title">代码生成</h4>
                <p class="action-desc">自动代码编写与优化</p>
              </div>
              <div class="action-arrow">
                <ArrowRight class="arrow" />
              </div>
            </div>

            <div class="action-card creative" @click="$router.push('/workflow/creative')">
              <div class="action-icon-wrapper">
                <Brush class="action-icon" />
              </div>
              <div class="action-info">
                <h4 class="action-title">创意生成</h4>
                <p class="action-desc">图像与内容创作</p>
              </div>
              <div class="action-arrow">
                <ArrowRight class="arrow" />
              </div>
            </div>

            <div class="action-card speech" @click="$router.push('/workflow/speech-to-text')">
              <div class="action-icon-wrapper">
                <Headset class="action-icon" />
              </div>
              <div class="action-info">
                <h4 class="action-title">语音转写</h4>
                <p class="action-desc">实时语音识别转换</p>
              </div>
              <div class="action-arrow">
                <ArrowRight class="arrow" />
              </div>
            </div>
          </div>
        </div>

        <div class="stats-panel">
          <div class="panel-header">
            <DataBoard class="panel-icon" />
            <h3 class="panel-title">工作流统计</h3>
          </div>
          
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-value-wrap">
                <span class="stat-value">2,456</span>
                <span class="stat-unit">次</span>
              </div>
              <span class="stat-label">本月任务</span>
              <div class="stat-trend positive">
                <DataLine class="trend-icon" />
                <span>+23.5%</span>
              </div>
            </div>

            <div class="stat-card">
              <div class="stat-value-wrap">
                <span class="stat-value">98.2</span>
                <span class="stat-unit">%</span>
              </div>
              <span class="stat-label">完成率</span>
              <div class="stat-trend positive">
                <DataLine class="trend-icon" />
                <span>+1.8%</span>
              </div>
            </div>

            <div class="stat-card">
              <div class="stat-value-wrap">
                <span class="stat-value">3.2</span>
                <span class="stat-unit">秒</span>
              </div>
              <span class="stat-label">平均响应</span>
              <div class="stat-trend negative">
                <DataLine class="trend-icon" />
                <span>-0.5s</span>
              </div>
            </div>

            <div class="stat-card">
              <div class="stat-value-wrap">
                <span class="stat-value">156万</span>
                <span class="stat-unit">tokens</span>
              </div>
              <span class="stat-label">处理量</span>
              <div class="stat-trend positive">
                <DataLine class="trend-icon" />
                <span>+45%</span>
              </div>
            </div>
          </div>
        </div>

        <router-view class="workflow-content" />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { 
  Connection, Edit, Headset, Document, Brush, 
  Star, Cpu, ArrowRight, MagicStick, DataBoard, DataLine 
} from '@element-plus/icons-vue'

const router = useRouter()
const activeFilter = ref('all')

const tasks = ref([
  {
    id: 1,
    type: 'writing',
    tag: '文章生成',
    time: '刚刚',
    title: '撰写产品发布公告',
    description: '为新产品发布撰写官方公告，包含产品特性介绍和使用指南...',
    duration: '2m 35s',
    tokens: '2,845',
    status: 'completed'
  },
  {
    id: 2,
    type: 'code',
    tag: '代码生成',
    time: '5分钟前',
    title: '实现用户认证API',
    description: '使用Node.js和Express创建用户注册、登录和JWT认证接口...',
    duration: '4m 12s',
    tokens: '1,567',
    status: 'active'
  },
  {
    id: 3,
    type: 'creative',
    tag: '图像生成',
    time: '15分钟前',
    title: '生成产品宣传海报',
    description: '为新产品生成科技感风格的宣传海报，尺寸1920x1080...',
    duration: '1m 45s',
    tokens: '512',
    status: 'completed'
  },
  {
    id: 4,
    type: 'writing',
    tag: 'SEO优化',
    time: '30分钟前',
    title: 'SEO文章优化',
    description: '优化现有博客文章，提升搜索引擎排名，增加关键词密度...',
    duration: '3m 22s',
    tokens: '3,245',
    status: 'pending'
  },
  {
    id: 5,
    type: 'code',
    tag: '代码审查',
    time: '1小时前',
    title: '审查前端组件代码',
    description: '审查Vue3组件代码，检查性能问题和代码规范...',
    duration: '5m 18s',
    tokens: '2,108',
    status: 'completed'
  },
  {
    id: 6,
    type: 'speech',
    tag: '语音转写',
    time: '2小时前',
    title: '会议记录转写',
    description: '将团队周会录音转换为文字记录，包含会议要点和决策...',
    duration: '8m 45s',
    tokens: '4,567',
    status: 'completed'
  }
])

const filteredTasks = computed(() => {
  if (activeFilter.value === 'all') return tasks.value
  return tasks.value.filter(task => task.type === activeFilter.value)
})

function viewTask(task) {
  const routeMap = {
    writing: '/workflow/writing',
    code: '/workflow/code-gen',
    creative: '/workflow/creative',
    speech: '/workflow/speech-to-text'
  }
  router.push(routeMap[task.type] || '/workflow/writing')
}
</script>

<style scoped>
.workflow-view {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

.workflow-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.bg-radial {
  background: 
    radial-gradient(ellipse at 20% 30%, rgba(245, 158, 11, 0.1) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 70%, rgba(249, 115, 22, 0.08) 0%, transparent 50%);
}

.bg-lines {
  background-image: 
    linear-gradient(rgba(245, 158, 11, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(245, 158, 11, 0.02) 1px, transparent 1px);
  background-size: 80px 80px;
}

.workflow-layout {
  position: relative;
  z-index: 1;
}

.workflow-header {
  padding: 30px;
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  justify-content: space-between;
  align-items: center;
  animation: slideDown 0.5s ease-out;
}

@keyframes slideDown {
  from { transform: translateY(-100%); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.header-content {
  display: flex;
  align-items: center;
  gap: 15px;
}

.header-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--accent), #f97316);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 30px rgba(245, 158, 11, 0.3);
}

.header-icon .icon {
  width: 28px;
  height: 28px;
  color: white;
}

.header-title {
  font-size: 28px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--accent), #fcd34d);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 4px;
}

.header-subtitle {
  font-size: 14px;
  color: var(--text-muted);
}

.header-nav {
  display: flex;
  gap: 10px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 22px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: var(--radius-lg);
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.nav-item:hover {
  background: rgba(245, 158, 11, 0.1);
  color: var(--accent);
}

.nav-item.active {
  background: var(--accent);
  color: white;
}

.nav-icon {
  width: 18px;
  height: 18px;
}

.workflow-main {
  padding: 30px;
  max-width: 1400px;
  margin: 0 auto;
}

.timeline-container {
  margin-bottom: 40px;
}

.timeline-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.timeline-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}

.timeline-filters {
  display: flex;
  gap: 8px;
}

.filter-btn {
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.filter-btn.active {
  background: var(--accent);
  border-color: var(--accent);
  color: white;
}

.timeline {
  position: relative;
  padding-left: 40px;
}

.timeline-line {
  position: absolute;
  left: 10px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(180deg, var(--accent) 0%, rgba(245, 158, 11, 0.2) 100%);
}

.timeline-items {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.timeline-card {
  position: relative;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-xl);
  padding: 25px;
  overflow: hidden;
  animation: cardSlideIn 0.6s ease-out forwards;
  opacity: 0;
}

@keyframes cardSlideIn {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.card-glow {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, transparent 70%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.timeline-card:hover .card-glow {
  opacity: 1;
}

.timeline-card.writing .card-glow {
  background: radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%);
}

.timeline-card.code .card-glow {
  background: radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%);
}

.timeline-card.creative .card-glow {
  background: radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, transparent 70%);
}

.timeline-card.speech .card-glow {
  background: radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%);
}

.timeline-dot {
  position: absolute;
  left: -34px;
  top: 30px;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dot-inner {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--accent);
  z-index: 2;
}

.dot-inner.writing {
  background: #8b5cf6;
  box-shadow: 0 0 15px rgba(139, 92, 246, 0.5);
}

.dot-inner.code {
  background: #3b82f6;
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.5);
}

.dot-inner.creative {
  background: #ec4899;
  box-shadow: 0 0 15px rgba(236, 72, 153, 0.5);
}

.dot-inner.speech {
  background: #10b981;
  box-shadow: 0 0 15px rgba(16, 185, 129, 0.5);
}

.dot-pulse {
  position: absolute;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid var(--accent);
  animation: dotPulse 2s ease-out infinite;
}

.dot-pulse.writing {
  border-color: #8b5cf6;
}

.dot-pulse.code {
  border-color: #3b82f6;
}

.dot-pulse.creative {
  border-color: #ec4899;
}

.dot-pulse.speech {
  border-color: #10b981;
}

@keyframes dotPulse {
  0% { transform: scale(0.5); opacity: 1; }
  100% { transform: scale(1.5); opacity: 0; }
}

.timeline-content {
  position: relative;
}

.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.task-meta {
  display: flex;
  align-items: center;
  gap: 12px;
}

.task-time {
  font-size: 12px;
  color: var(--text-muted);
}

.task-tag {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  background: rgba(245, 158, 11, 0.15);
  color: var(--accent);
}

.task-tag.writing {
  background: rgba(139, 92, 246, 0.15);
  color: #8b5cf6;
}

.task-tag.code {
  background: rgba(59, 130, 246, 0.15);
  color: #3b82f6;
}

.task-tag.creative {
  background: rgba(236, 72, 153, 0.15);
  color: #ec4899;
}

.task-tag.speech {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

.task-status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
}

.task-status.completed {
  color: var(--accent-success);
}

.task-status.active {
  color: var(--accent-primary);
}

.task-status.pending {
  color: var(--text-muted);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.task-status.completed .status-dot {
  background: var(--accent-success);
}

.task-status.active .status-dot {
  background: var(--accent-primary);
  animation: pulse 2s ease-in-out infinite;
}

.task-status.pending .status-dot {
  background: var(--text-muted);
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.task-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.task-desc {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 20px;
}

.content-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.task-stats {
  display: flex;
  gap: 25px;
}

.stat {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--text-muted);
}

.stat-icon {
  width: 16px;
  height: 16px;
}

.task-action {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-md);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.task-action:hover {
  background: var(--accent);
  border-color: var(--accent);
  transform: translateX(5px);
}

.action-icon {
  width: 18px;
  height: 18px;
  color: var(--text-secondary);
}

.task-action:hover .action-icon {
  color: white;
}

.card-border {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: var(--accent);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.timeline-card:hover .card-border {
  transform: scaleX(1);
}

.timeline-card.writing .card-border {
  background: #8b5cf6;
}

.timeline-card.code .card-border {
  background: #3b82f6;
}

.timeline-card.creative .card-border {
  background: #ec4899;
}

.timeline-card.speech .card-border {
  background: #10b981;
}

.timeline-item-enter-active,
.timeline-item-leave-active {
  transition: all 0.5s ease;
}

.timeline-item-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.timeline-item-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

.timeline-item-move {
  transition: transform 0.5s ease;
}

.quick-actions {
  margin-bottom: 40px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 25px;
}

.title-icon {
  width: 24px;
  height: 24px;
  color: var(--accent);
}

.section-title span {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.action-card {
  position: relative;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-xl);
  padding: 25px;
  cursor: pointer;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.action-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.action-card.writing:hover {
  border-color: #8b5cf6;
  box-shadow: 0 20px 40px rgba(139, 92, 246, 0.2);
}

.action-card.code:hover {
  border-color: #3b82f6;
  box-shadow: 0 20px 40px rgba(59, 130, 246, 0.2);
}

.action-card.creative:hover {
  border-color: #ec4899;
  box-shadow: 0 20px 40px rgba(236, 72, 153, 0.2);
}

.action-card.speech:hover {
  border-color: #10b981;
  box-shadow: 0 20px 40px rgba(16, 185, 129, 0.2);
}

.action-icon-wrapper {
  width: 50px;
  height: 50px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 15px;
  transition: all 0.3s ease;
}

.action-card:hover .action-icon-wrapper {
  background: var(--accent);
}

.action-card.writing:hover .action-icon-wrapper {
  background: #8b5cf6;
}

.action-card.code:hover .action-icon-wrapper {
  background: #3b82f6;
}

.action-card.creative:hover .action-icon-wrapper {
  background: #ec4899;
}

.action-card.speech:hover .action-icon-wrapper {
  background: #10b981;
}

.action-icon {
  width: 26px;
  height: 26px;
  color: var(--accent);
  transition: color 0.3s ease;
}

.action-card:hover .action-icon {
  color: white;
}

.action-info {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.action-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.action-desc {
  font-size: 13px;
  color: var(--text-muted);
}

.action-arrow {
  position: absolute;
  top: 25px;
  right: 25px;
  opacity: 0;
  transition: all 0.3s ease;
}

.action-card:hover .action-arrow {
  opacity: 1;
  transform: translateX(5px);
}

.arrow {
  width: 18px;
  height: 18px;
  color: var(--accent);
}

.stats-panel {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-xl);
  padding: 25px;
}

.panel-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 25px;
}

.panel-icon {
  width: 26px;
  height: 26px;
  color: var(--accent);
}

.panel-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 25px;
}

.stat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: var(--radius-lg);
  transition: all 0.3s ease;
}

.stat-card:hover {
  background: rgba(255, 255, 255, 0.06);
  transform: translateY(-5px);
}

.stat-value-wrap {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--accent), #fcd34d);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.stat-unit {
  font-size: 14px;
  color: var(--text-muted);
}

.stat-label {
  font-size: 13px;
  color: var(--text-secondary);
}

.stat-trend {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 600;
}

.stat-trend.positive {
  color: var(--accent-success);
}

.stat-trend.negative {
  color: var(--accent-danger);
}

.trend-icon {
  width: 14px;
  height: 14px;
}

.workflow-content {
  margin-top: 30px;
}

@media (max-width: 1200px) {
  .action-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .workflow-header {
    flex-direction: column;
    gap: 20px;
    align-items: flex-start;
  }
  .header-nav {
    flex-wrap: wrap;
  }
  .action-grid {
    grid-template-columns: 1fr;
  }
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>