<template>
  <header class="header">
    <div class="header-left">
      <router-link to="/desktop" class="home-btn">
        <HomeFilled class="home-icon" />
      </router-link>
      <div class="breadcrumbs">
        <span v-for="(crumb, index) in breadcrumbs" :key="index" class="breadcrumb-item">
          <router-link v-if="index < breadcrumbs.length - 1" :to="crumb.path">
            {{ crumb.label }}
          </router-link>
          <span v-else>{{ crumb.label }}</span>
          <ArrowRight v-if="index < breadcrumbs.length - 1" class="breadcrumb-arrow" />
        </span>
      </div>
    </div>
    
    <div class="header-center">
      <div class="clock-display">
        <span class="clock-time">{{ currentTime }}</span>
        <span class="clock-date">{{ currentDate }}</span>
      </div>
    </div>
    
    <div class="header-right">
      <button class="voice-btn" @click="toggleVoice" :class="{ active: systemStore.voiceEnabled }">
        <Headset v-if="systemStore.voiceEnabled" class="voice-icon" />
        <Mute v-else class="voice-icon" />
        <span class="voice-text">语音</span>
      </button>
      
      <div class="search-wrapper">
        <button class="search-btn" @click="toggleSearch">
          <Search class="search-icon" />
        </button>
        <Transition name="search-expand">
          <div class="search-panel" v-if="showSearch">
            <input 
              ref="searchInput"
              v-model="searchQuery" 
              type="text" 
              class="search-input" 
              placeholder="搜索功能、文件、设置..."
              @keyup.enter="handleSearch"
            />
            <button class="search-clear" v-if="searchQuery" @click="clearSearch">
              <CircleClose class="clear-icon" />
            </button>
            <div class="search-results" v-if="searchQuery && searchResults.length > 0">
              <div 
                v-for="result in searchResults" 
                :key="result.path"
                class="search-result-item"
                @click="navigateTo(result.path)"
              >
                <component :is="result.icon" class="result-icon" />
                <div class="result-info">
                  <span class="result-title">{{ result.label }}</span>
                  <span class="result-path">{{ result.path }}</span>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </div>
      
      <div class="user-menu" :class="{ open: showUserMenu }" @click="toggleUserMenu">
        <div class="user-avatar">
          <User class="avatar-icon" />
        </div>
        <div class="user-info">
          <span class="user-name">{{ systemStore.username }}</span>
          <span class="user-role">{{ getCurrentUserRole() }}</span>
        </div>
        <CaretBottom class="user-arrow" :class="{ rotate: showUserMenu }" />
        
        <Transition name="dropdown">
          <div class="user-dropdown" v-if="showUserMenu">
            <div class="dropdown-header">
              <span class="dropdown-title">切换用户</span>
              <button class="add-user-btn" @click.stop="showAddUser = true">
                <Plus class="add-icon" />
              </button>
            </div>
            
            <div class="user-list">
              <div 
                v-for="user in systemStore.users" 
                :key="user.id"
                class="user-item"
                :class="{ active: user.id === systemStore.currentUserId }"
                @click.stop="handleSwitchUser(user.id)"
              >
                <div class="user-item-avatar" :style="{ background: user.color }">
                  {{ user.avatar }}
                </div>
                <div class="user-item-info">
                  <span class="user-item-name">{{ user.name }}</span>
                  <span class="user-item-role">{{ user.role }}</span>
                </div>
                <Check class="user-item-check" v-if="user.id === systemStore.currentUserId" />
              </div>
            </div>
            
            <div class="dropdown-divider"></div>
            
            <div class="dropdown-footer">
              <button class="footer-btn logout" @click.stop="handleLogout">
                <TurnOff class="footer-icon" />
                <span>退出登录</span>
              </button>
            </div>
          </div>
        </Transition>
        
        <Transition name="fade">
          <div class="add-user-modal" v-if="showAddUser" @click="showAddUser = false">
            <div class="add-user-panel" @click.stop>
              <div class="modal-header">
                <span class="modal-title">添加新用户</span>
                <button class="modal-close" @click="showAddUser = false">
                  <CircleClose class="close-icon" />
                </button>
              </div>
              <div class="modal-body">
                <input 
                  v-model="newUserName" 
                  type="text" 
                  class="user-input" 
                  placeholder="输入用户名"
                  @keyup.enter="handleAddUser"
                />
              </div>
              <div class="modal-footer">
                <button class="modal-btn cancel" @click="showAddUser = false">取消</button>
                <button class="modal-btn confirm" @click="handleAddUser" :disabled="!newUserName.trim()">添加</button>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick, markRaw } from 'vue'
import { useSystemStore } from '@/stores/system'
import { useRouter } from 'vue-router'
import { HomeFilled, ArrowRight, Headset, Mute, Search, User, CaretBottom, CircleClose, Monitor, Grid, Connection, Folder, Brush, Cpu, Briefcase, TurnOff, Setting, Edit, DataLine, Files, Document, Picture, Plus, Check } from '@element-plus/icons-vue'

const systemStore = useSystemStore()
const router = useRouter()
const currentTime = ref('')
const currentDate = ref('')
const showSearch = ref(false)
const searchQuery = ref('')
const searchInput = ref(null)
const showUserMenu = ref(false)
const showAddUser = ref(false)
const newUserName = ref('')
let timer = null

function getCurrentUserRole() {
  const user = systemStore.users.find(u => u.id === systemStore.currentUserId)
  return user?.role || '用户'
}

function toggleUserMenu() {
  showUserMenu.value = !showUserMenu.value
}

function handleSwitchUser(userId) {
  if (userId !== systemStore.currentUserId) {
    systemStore.switchUser(userId)
    showUserMenu.value = false
    router.push('/desktop')
  }
}

function handleAddUser() {
  if (newUserName.value.trim()) {
    systemStore.addUser(newUserName.value.trim())
    newUserName.value = ''
    showAddUser.value = false
  }
}

function handleLogout() {
  systemStore.resetSystem()
  localStorage.removeItem('sequence_username')
  showUserMenu.value = false
}

const searchableItems = [
  { label: '桌面', path: '/desktop', icon: markRaw(Monitor) },
  { label: '系统监控', path: '/system/monitor', icon: markRaw(Setting) },
  { label: '数据看板', path: '/dashboard', icon: markRaw(Grid) },
  { label: 'AI写作', path: '/workflow/writing', icon: markRaw(Edit) },
  { label: '代码生成', path: '/workflow/code-gen', icon: markRaw(Cpu) },
  { label: '项目管理', path: '/projects', icon: markRaw(Folder) },
  { label: '图片生成', path: '/design/image-gen', icon: markRaw(Picture) },
  { label: '办公效率', path: '/productivity', icon: markRaw(Briefcase) },
  { label: '离线模式', path: '/offline', icon: markRaw(TurnOff) },
  { label: '文档管理', path: '/projects/files', icon: markRaw(Files) },
  { label: '知识库', path: '/projects/knowledge', icon: markRaw(Document) },
  { label: '数据分析', path: '/dashboard/earnings', icon: markRaw(DataLine) }
]

const searchResults = computed(() => {
  if (!searchQuery.value.trim()) return []
  const query = searchQuery.value.toLowerCase()
  return searchableItems.filter(item => 
    item.label.toLowerCase().includes(query) ||
    item.path.toLowerCase().includes(query)
  ).slice(0, 6)
})

function toggleSearch() {
  showSearch.value = !showSearch.value
  if (showSearch.value) {
    nextTick(() => {
      searchInput.value?.focus()
    })
  }
}

function handleSearch() {
  if (searchResults.value.length > 0) {
    navigateTo(searchResults.value[0].path)
  }
}

function navigateTo(path) {
  router.push(path)
  showSearch.value = false
  searchQuery.value = ''
}

function clearSearch() {
  searchQuery.value = ''
  nextTick(() => {
    searchInput.value?.focus()
  })
}

function handleOutsideClick(event) {
  const searchWrapper = document.querySelector('.search-wrapper')
  if (searchWrapper && !searchWrapper.contains(event.target)) {
    showSearch.value = false
  }
  
  const userMenu = document.querySelector('.user-menu')
  if (userMenu && !userMenu.contains(event.target)) {
    showUserMenu.value = false
  }
}

const breadcrumbs = computed(() => {
  const path = window.location.pathname
  const crumbs = []
  
  if (path === '/') {
    crumbs.push({ label: '桌面', path: '/' })
  } else if (path.startsWith('/system')) {
    crumbs.push({ label: '系统', path: '/system' })
    if (path.includes('monitor')) crumbs.push({ label: '系统监控', path: '/system/monitor' })
    if (path.includes('voice')) crumbs.push({ label: '语音配置', path: '/system/voice' })
  } else if (path.startsWith('/dashboard')) {
    crumbs.push({ label: '数据看板', path: '/dashboard' })
    if (path.includes('stocks')) crumbs.push({ label: '股票看板', path: '/dashboard/stocks' })
    if (path.includes('earnings')) crumbs.push({ label: '收益概览', path: '/dashboard/earnings' })
    if (path.includes('schedule')) crumbs.push({ label: '日程管理', path: '/dashboard/schedule' })
    if (path.includes('weather')) crumbs.push({ label: '天气看板', path: '/dashboard/weather' })
  } else if (path.startsWith('/workflow')) {
    crumbs.push({ label: 'AI工作流', path: '/workflow' })
    if (path.includes('writing')) crumbs.push({ label: 'AI写作', path: '/workflow/writing' })
    if (path.includes('speech')) crumbs.push({ label: '语音转文字', path: '/workflow/speech-to-text' })
    if (path.includes('code')) crumbs.push({ label: '代码生成', path: '/workflow/code-gen' })
    if (path.includes('creative')) crumbs.push({ label: '创意生成', path: '/workflow/creative' })
  } else if (path.startsWith('/projects')) {
    crumbs.push({ label: '项目管理', path: '/projects' })
    if (path.includes('files')) crumbs.push({ label: '文件管理', path: '/projects/files' })
    if (path.includes('progress')) crumbs.push({ label: '进度监控', path: '/projects/progress' })
    if (path.includes('batch')) crumbs.push({ label: '批量处理', path: '/projects/batch' })
    if (path.includes('knowledge')) crumbs.push({ label: '知识库', path: '/projects/knowledge' })
  } else if (path.startsWith('/design')) {
    crumbs.push({ label: '创意设计', path: '/design' })
    if (path.includes('assets')) crumbs.push({ label: '资产库', path: '/design/assets' })
    if (path.includes('system')) crumbs.push({ label: '设计系统', path: '/design/system' })
    if (path.includes('image')) crumbs.push({ label: '图像生成', path: '/design/image-gen' })
    if (path.includes('video')) crumbs.push({ label: '视频生成', path: '/design/video-gen' })
  } else if (path.startsWith('/dev')) {
    crumbs.push({ label: '技术开发', path: '/dev' })
    if (path.includes('code')) crumbs.push({ label: '代码工具', path: '/dev/code' })
    if (path.includes('api')) crumbs.push({ label: 'API管理', path: '/dev/api' })
    if (path.includes('architecture')) crumbs.push({ label: '架构设计', path: '/dev/architecture' })
    if (path.includes('models')) crumbs.push({ label: '模型管理', path: '/dev/models' })
  } else if (path.startsWith('/productivity')) {
    crumbs.push({ label: '办公效率', path: '/productivity' })
    if (path.includes('seo')) crumbs.push({ label: 'SEO文章', path: '/productivity/seo' })
    if (path.includes('prd')) crumbs.push({ label: 'PRD生成', path: '/productivity/prd' })
    if (path.includes('react')) crumbs.push({ label: 'React组件', path: '/productivity/react' })
    if (path.includes('analysis')) crumbs.push({ label: '数据分析', path: '/productivity/analysis' })
  } else if (path.startsWith('/offline')) {
    crumbs.push({ label: '离线模式', path: '/offline' })
    if (path.includes('model')) crumbs.push({ label: '离线模型', path: '/offline/model' })
    if (path.includes('voice')) crumbs.push({ label: '离线语音', path: '/offline/voice' })
    if (path.includes('knowledge')) crumbs.push({ label: '离线知识库', path: '/offline/knowledge' })
    if (path.includes('code')) crumbs.push({ label: '离线代码', path: '/offline/code' })
  }
  
  return crumbs
})

function updateTime() {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  currentDate.value = now.toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' })
}

function toggleVoice() {
  systemStore.toggleVoice()
}

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
  document.addEventListener('click', handleOutsideClick)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
  document.removeEventListener('click', handleOutsideClick)
})
</script>

<style scoped>
.header {
  height: 60px;
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  position: sticky;
  top: 0;
  z-index: 50;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.home-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-card);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  transition: all 0.3s ease;
}

.home-btn:hover {
  background: var(--bg-card-hover);
  color: var(--accent-primary);
}

.home-icon {
  width: 20px;
  height: 20px;
}

.breadcrumbs {
  display: flex;
  align-items: center;
  gap: 5px;
}

.breadcrumb-item {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: var(--text-secondary);
}

.breadcrumb-item a {
  color: var(--text-secondary);
  text-decoration: none;
  transition: color 0.3s ease;
}

.breadcrumb-item a:hover {
  color: var(--accent-primary);
}

.breadcrumb-arrow {
  margin: 0 5px;
  width: 16px;
  height: 16px;
}

.header-center {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}

.clock-display {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.clock-time {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  font-family: 'SF Mono', 'Monaco', monospace;
}

.clock-date {
  font-size: 12px;
  color: var(--text-muted);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 15px;
}

.voice-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 15px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
}

.voice-btn:hover {
  border-color: var(--accent-primary);
}

.voice-btn.active {
  background: rgba(0, 212, 255, 0.1);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.voice-icon {
  width: 18px;
  height: 18px;
}

.voice-text {
  font-size: 13px;
}

.search-wrapper {
  position: relative;
}

.search-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-card);
  border: none;
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
}

.search-btn:hover {
  background: var(--bg-card-hover);
  color: var(--text-primary);
}

.search-btn.active {
  background: rgba(0, 212, 255, 0.1);
  color: var(--accent-primary);
}

.search-icon {
  width: 20px;
  height: 20px;
}

.search-panel {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 320px;
  background: rgba(20, 20, 30, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  z-index: 1000;
}

.search-input {
  width: 100%;
  padding: 10px 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: var(--text-primary);
  font-size: 14px;
  outline: none;
  transition: all 0.2s ease;
}

.search-input:focus {
  border-color: var(--accent-primary);
  box-shadow: 0 0 15px rgba(0, 212, 255, 0.2);
}

.search-input::placeholder {
  color: var(--text-muted);
}

.search-clear {
  position: absolute;
  right: 20px;
  top: 20px;
  width: 24px;
  height: 24px;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.search-clear:hover {
  background: rgba(239, 68, 68, 0.2);
}

.clear-icon {
  width: 12px;
  height: 12px;
  color: var(--text-secondary);
}

.search-results {
  margin-top: 12px;
  max-height: 200px;
  overflow-y: auto;
}

.search-result-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.search-result-item:hover {
  background: rgba(0, 212, 255, 0.1);
}

.result-icon {
  width: 18px;
  height: 18px;
  color: var(--accent-primary);
}

.result-info {
  flex: 1;
}

.result-title {
  display: block;
  font-size: 13px;
  color: var(--text-primary);
}

.result-path {
  display: block;
  font-size: 11px;
  color: var(--text-muted);
}

.search-expand-enter-active,
.search-expand-leave-active {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.search-expand-enter-from,
.search-expand-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.95);
}

.user-menu {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 15px;
  background: var(--bg-card);
  border-radius: var(--radius-sm);
  cursor: default;
}

.user-avatar {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.avatar-icon {
  width: 20px;
  height: 20px;
  color: white;
}

.user-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  white-space: nowrap;
}

.user-role {
  font-size: 11px;
  color: var(--text-muted);
  white-space: nowrap;
}

.user-arrow {
  width: 16px;
  height: 16px;
  color: var(--text-muted);
  transition: transform 0.3s ease;
}

.user-arrow.rotate {
  transform: rotate(180deg);
}

.user-menu {
  position: relative;
  cursor: pointer;
}

.user-menu:hover {
  background: var(--bg-card-hover);
}

.user-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 260px;
  background: rgba(20, 20, 30, 0.98);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  z-index: 1000;
  overflow: hidden;
}

.dropdown-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 15px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.dropdown-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
}

.add-user-btn {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 212, 255, 0.1);
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.add-user-btn:hover {
  background: rgba(0, 212, 255, 0.2);
}

.add-icon {
  width: 14px;
  height: 14px;
  color: var(--accent-primary);
}

.user-list {
  max-height: 200px;
  overflow-y: auto;
}

.user-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 15px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.user-item:hover {
  background: rgba(255, 255, 255, 0.03);
}

.user-item.active {
  background: rgba(0, 212, 255, 0.1);
}

.user-item-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: white;
}

.user-item-info {
  flex: 1;
}

.user-item-name {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
}

.user-item-role {
  display: block;
  font-size: 11px;
  color: var(--text-muted);
}

.user-item-check {
  width: 16px;
  height: 16px;
  color: var(--accent-primary);
}

.dropdown-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.05);
  margin: 8px 0;
}

.dropdown-footer {
  padding: 8px 12px;
}

.footer-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px;
  background: transparent;
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.footer-btn.logout:hover {
  background: rgba(239, 68, 68, 0.1);
  border-color: rgba(239, 68, 68, 0.5);
}

.footer-btn span {
  font-size: 13px;
  color: #ef4444;
}

.footer-icon {
  width: 14px;
  height: 14px;
  color: #ef4444;
}

.add-user-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}

.add-user-panel {
  width: 360px;
  background: rgba(20, 20, 30, 0.98);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  overflow: hidden;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.modal-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.modal-close {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.05);
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.modal-close:hover {
  background: rgba(255, 255, 255, 0.1);
}

.close-icon {
  width: 16px;
  height: 16px;
  color: var(--text-secondary);
}

.modal-body {
  padding: 20px;
}

.user-input {
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  color: var(--text-primary);
  font-size: 14px;
  outline: none;
  transition: all 0.2s ease;
}

.user-input:focus {
  border-color: var(--accent-primary);
  box-shadow: 0 0 15px rgba(0, 212, 255, 0.2);
}

.user-input::placeholder {
  color: var(--text-muted);
}

.modal-footer {
  display: flex;
  gap: 12px;
  padding: 16px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.modal-btn {
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.modal-btn.cancel {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-secondary);
}

.modal-btn.cancel:hover {
  background: rgba(255, 255, 255, 0.1);
}

.modal-btn.confirm {
  background: var(--accent-primary);
  color: white;
}

.modal-btn.confirm:hover:not(:disabled) {
  background: rgba(0, 212, 255, 0.8);
}

.modal-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.95);
}
</style>
