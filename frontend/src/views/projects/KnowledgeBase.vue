<template>
  <div class="knowledge-view">
    <div class="search-section">
      <el-input v-model="searchQuery" placeholder="搜索知识库..." clearable @keyup.enter="searchKnowledge">
        <template #prefix>
          <Search class="search-icon" />
        </template>
      </el-input>
      <el-button type="primary" @click="uploadFile">
        <Upload class="btn-icon" />
        上传文件
      </el-button>
    </div>

    <div class="filters-section">
      <div class="filter-tags">
        <span class="filter-label">分类:</span>
        <button v-for="category in categories" :key="category" class="filter-tag" :class="{ active: selectedCategory === category }" @click="selectedCategory = category">
          {{ category }}
        </button>
      </div>
    </div>

    <div class="knowledge-grid">
      <div v-for="item in filteredItems" :key="item.id" class="knowledge-card">
        <div class="card-header">
          <component :is="getCategoryIcon(item.category)" class="card-icon" />
          <div class="card-info">
            <span class="card-title">{{ item.title }}</span>
            <span class="card-category">{{ item.category }}</span>
          </div>
          <span class="card-date">{{ item.date }}</span>
        </div>

        <div class="card-summary">
          <p>{{ item.summary }}</p>
        </div>

        <div class="card-keywords">
          <span v-for="keyword in item.keywords" :key="keyword" class="keyword-tag">{{ keyword }}</span>
        </div>

        <div class="card-actions">
          <el-button @click="viewDetail(item)">查看详情</el-button>
          <el-button @click="exportText(item)">导出文本</el-button>
        </div>
      </div>
    </div>

    <div v-if="filteredItems.length === 0" class="empty-state">
      <FolderOpened class="empty-icon" />
      <p class="empty-text">暂无知识库内容</p>
      <p class="empty-hint">上传文件或添加新内容</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Search, Upload, FolderOpened, Files, Picture as Image, VideoCamera as Video, Monitor, Notebook } from '@element-plus/icons-vue'

const searchQuery = ref('')
const selectedCategory = ref('全部')
const categories = ['全部', '文档', '图片', '视频', '代码', '笔记']

const knowledgeBase = ref([
  {
    id: 1,
    title: 'yunle 架构设计',
    category: '文档',
    date: '2024-01-15',
    summary: '本文档详细描述了yunle的系统架构设计，包括核心组件、模块划分、数据流和接口设计。系统采用微服务架构，支持水平扩展和高可用性。',
    keywords: ['架构', '微服务', '设计', '系统']
  },
  {
    id: 2,
    title: '语音交互模块技术文档',
    category: '文档',
    date: '2024-01-14',
    summary: '语音交互模块的技术实现细节，包括STT模型选择、实时录音处理、关键词提取算法和TTS回播机制。',
    keywords: ['语音', 'STT', 'TTS', '交互']
  },
  {
    id: 3,
    title: '系统UI设计规范',
    category: '图片',
    date: '2024-01-13',
    summary: 'yunle的UI设计规范，包含颜色方案、字体规范、间距标准和组件样式指南。',
    keywords: ['UI', '设计', '规范', '颜色']
  },
  {
    id: 4,
    title: '代码生成引擎实现',
    category: '代码',
    date: '2024-01-12',
    summary: 'AI代码生成引擎的核心实现，包括需求解析、语言模型调用、代码优化和错误检测机制。',
    keywords: ['代码', 'AI', '生成', '引擎']
  },
  {
    id: 5,
    title: '离线模型部署指南',
    category: '文档',
    date: '2024-01-11',
    summary: '如何在本地部署和运行离线AI模型，包括模型下载、环境配置、性能优化和故障排查。',
    keywords: ['离线', '模型', '部署', '本地']
  },
  {
    id: 6,
    title: '项目开发笔记',
    category: '笔记',
    date: '2024-01-10',
    summary: '日常开发过程中的重要笔记，包括技术难点、解决方案和经验总结。',
    keywords: ['笔记', '开发', '经验', '技术']
  }
])

const filteredItems = computed(() => {
  let items = knowledgeBase.value
  
  if (selectedCategory.value !== '全部') {
    items = items.filter(item => item.category === selectedCategory.value)
  }
  
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    items = items.filter(item => 
      item.title.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query) ||
      item.keywords.some(k => k.toLowerCase().includes(query))
    )
  }
  
  return items
})

function getCategoryIcon(category) {
  const icons = {
    文档: Files,
    图片: Image,
    视频: Video,
    代码: Monitor,
    笔记: Notebook
  }
  return icons[category] || Files
}

function searchKnowledge() {
}

function uploadFile() {
  const newItem = {
    id: Date.now(),
    title: '新上传的文件',
    category: '文档',
    date: new Date().toISOString().split('T')[0],
    summary: '新上传文件的自动生成摘要内容...',
    keywords: ['新文件', '上传']
  }
  knowledgeBase.value.unshift(newItem)
  alert('文件上传成功！')
}

function viewDetail(item) {
  alert(`查看详情: ${item.title}\n\n${item.summary}`)
}

function exportText(item) {
  const content = `标题: ${item.title}\n分类: ${item.category}\n日期: ${item.date}\n关键词: ${item.keywords.join(', ')}\n\n摘要:\n${item.summary}`
  downloadFile(content, `${item.title}.txt`, 'text/plain')
}

function downloadFile(content, filename, type) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
</script>

<style scoped>
.knowledge-view {
  padding: 20px;
}

.search-section {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}

.search-section .el-input {
  flex: 1;
  max-width: 500px;
}

.search-icon {
  width: 16px;
  height: 16px;
  color: var(--text-muted);
}

.btn-icon {
  margin-right: 5px;
}

.filters-section {
  margin-bottom: 20px;
}

.filter-tags {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-label {
  font-size: 13px;
  color: var(--text-muted);
}

.filter-tag {
  padding: 6px 15px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 20px;
  color: var(--text-secondary);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-tag:hover {
  border-color: var(--accent-primary);
}

.filter-tag.active {
  background: rgba(0, 212, 255, 0.1);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.knowledge-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.knowledge-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
  transition: all 0.3s ease;
}

.knowledge-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
  border-color: var(--accent-primary);
}

.card-header {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 15px;
}

.card-icon {
  width: 28px;
  height: 28px;
  color: var(--accent-primary);
}

.card-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.card-category {
  font-size: 11px;
  color: var(--accent-secondary);
}

.card-date {
  font-size: 11px;
  color: var(--text-muted);
}

.card-summary {
  margin-bottom: 15px;
}

.card-summary p {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 15px;
}

.keyword-tag {
  padding: 3px 10px;
  background: rgba(124, 58, 237, 0.15);
  color: var(--accent-secondary);
  font-size: 11px;
  border-radius: 10px;
}

.card-actions {
  display: flex;
  gap: 10px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-icon {
  width: 64px;
  height: 64px;
  color: var(--text-muted);
  margin-bottom: 20px;
}

.empty-text {
  font-size: 18px;
  color: var(--text-primary);
  margin-bottom: 10px;
}

.empty-hint {
  font-size: 14px;
  color: var(--text-muted);
}

@media (max-width: 1024px) {
  .knowledge-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .knowledge-grid {
    grid-template-columns: 1fr;
  }
}
</style>