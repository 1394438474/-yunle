<template>
  <div class="files-view">
    <div class="files-grid">
      <div class="file-category">
        <div class="category-header">
          <ChatSquare class="category-icon" />
          <span class="category-title">Incoming Files</span>
          <span class="category-count">{{ incomingFiles.length }}</span>
        </div>
        <div class="file-list">
          <div v-for="file in incomingFiles" :key="file.id" class="file-item">
            <component :is="getFileIcon(file.type)" class="file-icon" />
            <div class="file-info">
              <span class="file-name">{{ file.name }}</span>
              <span class="file-meta">{{ file.size }} · {{ file.modified }}</span>
            </div>
            <div class="file-actions">
              <Button class="action-btn" @click="openFile(file)">
                <Open class="action-icon" />
              </Button>
              <Button class="action-btn" @click="deleteFile(file)">
                <Delete class="action-icon" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div class="file-category">
        <div class="category-header">
          <TakeawayBox class="category-icon" />
          <span class="category-title">Capability Modules</span>
          <span class="category-count">{{ capabilityModules.length }}</span>
        </div>
        <div class="file-list">
          <div v-for="file in capabilityModules" :key="file.id" class="file-item">
            <component :is="getFileIcon(file.type)" class="file-icon" />
            <div class="file-info">
              <span class="file-name">{{ file.name }}</span>
              <span class="file-meta">{{ file.size }} · {{ file.modified }}</span>
            </div>
            <div class="file-actions">
              <Button class="action-btn" @click="openFile(file)">
                <Open class="action-icon" />
              </Button>
              <Button class="action-btn" @click="deleteFile(file)">
                <Delete class="action-icon" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div class="file-category">
        <div class="category-header">
          <Workspace class="category-icon" />
          <span class="category-title">Active Workspace</span>
          <span class="category-count">{{ activeWorkspace.length }}</span>
        </div>
        <div class="file-list">
          <div v-for="file in activeWorkspace" :key="file.id" class="file-item">
            <component :is="getFileIcon(file.type)" class="file-icon" />
            <div class="file-info">
              <span class="file-name">{{ file.name }}</span>
              <span class="file-meta">{{ file.size }} · {{ file.modified }}</span>
            </div>
            <div class="file-actions">
              <Button class="action-btn" @click="openFile(file)">
                <Open class="action-icon" />
              </Button>
              <Button class="action-btn" @click="deleteFile(file)">
                <Delete class="action-icon" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ChatSquare, TakeawayBox, Box as Workspace, Open, Delete, Box as Button, Files, Picture as Image, VideoCamera as Video, Monitor, Folder } from '@element-plus/icons-vue'

const incomingFiles = ref([
  { id: 1, name: '项目需求文档.docx', type: 'docx', size: '2.4MB', modified: '今天 10:30' },
  { id: 2, name: '设计稿.png', type: 'image', size: '15.8MB', modified: '今天 09:15' },
  { id: 3, name: '会议记录.txt', type: 'txt', size: '45KB', modified: '昨天 18:45' },
  { id: 4, name: '数据分析报告.pdf', type: 'pdf', size: '3.2MB', modified: '昨天 16:20' }
])

const capabilityModules = ref([
  { id: 5, name: '语音识别模块.py', type: 'code', size: '128KB', modified: '今天 14:00' },
  { id: 6, name: '数据处理工具.js', type: 'code', size: '89KB', modified: '今天 11:30' },
  { id: 7, name: 'AI模型封装.py', type: 'code', size: '256KB', modified: '昨天 20:15' },
  { id: 8, name: 'API接口定义.json', type: 'json', size: '12KB', modified: '昨天 15:40' }
])

const activeWorkspace = ref([
  { id: 9, name: 'main.py', type: 'code', size: '45KB', modified: '今天 15:30' },
  { id: 10, name: 'README.md', type: 'md', size: '8KB', modified: '今天 14:20' },
  { id: 11, name: 'requirements.txt', type: 'txt', size: '2KB', modified: '今天 10:00' },
  { id: 12, name: 'assets/', type: 'folder', size: '128MB', modified: '昨天 19:00' }
])

function getFileIcon(type) {
  const icons = {
    docx: Files,
    pdf: Files,
    txt: Files,
    md: Files,
    image: Image,
    video: Video,
    code: Monitor,
    json: Monitor,
    folder: Folder
  }
  return icons[type] || Files
}

function openFile(file) {
  alert(`打开文件: ${file.name}`)
}

function deleteFile(file) {
  if (confirm(`确定删除文件: ${file.name}?`)) {
    incomingFiles.value = incomingFiles.value.filter(f => f.id !== file.id)
    capabilityModules.value = capabilityModules.value.filter(f => f.id !== file.id)
    activeWorkspace.value = activeWorkspace.value.filter(f => f.id !== file.id)
  }
}
</script>

<style scoped>
.files-view {
  padding: 20px;
}

.files-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.file-category {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
}

.category-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid var(--border-color);
}

.category-icon {
  width: 24px;
  height: 24px;
  color: var(--accent-primary);
}

.category-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.category-count {
  margin-left: auto;
  padding: 2px 10px;
  background: var(--accent-secondary);
  color: white;
  font-size: 12px;
  border-radius: 10px;
}

.file-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.file-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  transition: all 0.3s ease;
}

.file-item:hover {
  background: var(--bg-card-hover);
}

.file-icon {
  width: 24px;
  height: 24px;
  color: var(--accent-primary);
}

.file-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.file-name {
  font-size: 13px;
  color: var(--text-primary);
}

.file-meta {
  font-size: 11px;
  color: var(--text-muted);
}

.file-actions {
  display: flex;
  gap: 5px;
}

.action-btn {
  padding: 6px;
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-btn:hover {
  background: var(--bg-card-hover);
}

.action-icon {
  width: 16px;
  height: 16px;
  color: var(--text-muted);
}

.action-btn:hover .action-icon {
  color: var(--text-secondary);
}

@media (max-width: 1024px) {
  .files-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .files-grid {
    grid-template-columns: 1fr;
  }
}
</style>