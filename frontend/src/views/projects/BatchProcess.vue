<template>
  <div class="batch-process-view">
    <div class="process-options">
      <div class="option-group">
        <span class="option-label">操作类型</span>
        <div class="option-buttons">
          <button v-for="action in actions" :key="action.value" class="option-btn" :class="{ active: selectedAction === action.value }" @click="selectedAction = action.value">
            <component :is="action.icon" class="btn-icon" />
            <span>{{ action.label }}</span>
          </button>
        </div>
      </div>

      <div class="option-group">
        <span class="option-label">目标文件夹</span>
        <el-input v-model="targetFolder" placeholder="选择目标文件夹" />
        <el-button @click="selectFolder">浏览...</el-button>
      </div>
    </div>

    <div class="file-upload">
      <div class="upload-area" @click="triggerFileInput" @drop.prevent="handleDrop" @dragover.prevent>
        <Upload class="upload-icon" />
        <span class="upload-text">拖拽文件到此处或点击选择</span>
        <span class="upload-hint">支持批量选择多个文件</span>
      </div>
      <input type="file" ref="fileInput" multiple class="hidden-input" @change="handleFileSelect" />
    </div>

    <div class="file-list-section">
      <div class="section-header">
        <span class="section-title">待处理文件</span>
        <span class="file-count">{{ selectedFiles.length }} 个文件</span>
      </div>
      <div class="file-list">
        <div v-for="(file, index) in selectedFiles" :key="index" class="file-item">
          <Files class="file-icon" />
          <div class="file-info">
            <span class="file-name">{{ file.name }}</span>
            <span class="file-size">{{ formatSize(file.size) }}</span>
          </div>
          <button class="remove-btn" @click="removeFile(index)">
            <Close class="remove-icon" />
          </button>
        </div>
      </div>
    </div>

    <div class="process-controls">
      <el-button type="primary" :loading="isProcessing" @click="startProcess" :disabled="selectedFiles.length === 0">
        <VideoPlay class="btn-icon" />
        开始处理
      </el-button>
      <el-button @click="clearFiles">
        <Delete class="btn-icon" />
        清空列表
      </el-button>
    </div>

    <div v-if="processResults.length > 0" class="results-section">
      <div class="section-header">
        <span class="section-title">处理结果</span>
        <el-button @click="exportReport">导出报告</el-button>
      </div>
      <div class="results-list">
        <div v-for="(result, index) in processResults" :key="index" class="result-item" :class="result.status">
          <div class="result-icon">
            <CircleCheck v-if="result.status === 'success'" />
            <CircleClose v-else />
          </div>
          <div class="result-info">
            <span class="result-name">{{ result.filename }}</span>
            <span class="result-message">{{ result.message }}</span>
          </div>
          <div class="result-progress">
            <el-progress :percentage="result.progress" :stroke-width="4" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Upload, Files, Close, VideoPlay, Delete, CircleCheck, CircleClose, Edit, Refresh, Box } from '@element-plus/icons-vue'

const actions = [
  { value: 'rename', label: '批量重命名', icon: Edit },
  { value: 'convert', label: '格式转换', icon: Refresh },
  { value: 'compress', label: '压缩', icon: Box },
  { value: 'delete', label: '删除', icon: Delete }
]

const selectedAction = ref('rename')
const targetFolder = ref('')
const selectedFiles = ref([])
const isProcessing = ref(false)
const processResults = ref([])
const fileInput = ref(null)

function triggerFileInput() {
  fileInput.value?.click()
}

function handleFileSelect(event) {
  const files = Array.from(event.target.files)
  selectedFiles.value = [...selectedFiles.value, ...files]
}

function handleDrop(event) {
  const files = Array.from(event.dataTransfer.files)
  selectedFiles.value = [...selectedFiles.value, ...files]
}

function removeFile(index) {
  selectedFiles.value.splice(index, 1)
}

function clearFiles() {
  selectedFiles.value = []
  processResults.value = []
}

function selectFolder() {
  targetFolder.value = '/Users/user/Documents/processed'
}

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

function startProcess() {
  if (selectedFiles.value.length === 0) return
  
  isProcessing.value = true
  processResults.value = selectedFiles.value.map(file => ({
    filename: file.name,
    status: 'processing',
    progress: 0,
    message: '正在处理...'
  }))

  selectedFiles.value.forEach((file, index) => {
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 20) + 10
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
        setTimeout(() => {
          processResults.value[index] = {
            filename: file.name,
            status: Math.random() > 0.1 ? 'success' : 'error',
            progress: 100,
            message: Math.random() > 0.1 ? '处理成功' : '处理失败'
          }
          if (index === selectedFiles.value.length - 1) {
            isProcessing.value = false
          }
        }, 500)
      }
      processResults.value[index].progress = progress
    }, 200)
  })
}

function exportReport() {
  const report = processResults.value.map((r, i) => `${i + 1}. ${r.filename} - ${r.message}`).join('\n')
  downloadFile(report, 'process_report.txt', 'text/plain')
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
.batch-process-view {
  padding: 20px;
}

.process-options {
  display: flex;
  gap: 30px;
  margin-bottom: 30px;
}

.option-group {
  flex: 1;
}

.option-label {
  font-size: 13px;
  color: var(--text-muted);
  display: block;
  margin-bottom: 10px;
}

.option-buttons {
  display: flex;
  gap: 10px;
}

.option-btn {
  padding: 12px 20px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
}

.option-btn:hover {
  border-color: var(--accent-primary);
}

.option-btn.active {
  background: rgba(0, 212, 255, 0.1);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.btn-icon {
  width: 16px;
  height: 16px;
}

.file-upload {
  margin-bottom: 30px;
}

.upload-area {
  border: 2px dashed var(--border-color);
  border-radius: var(--radius-md);
  padding: 40px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.upload-area:hover {
  border-color: var(--accent-primary);
  background: rgba(0, 212, 255, 0.05);
}

.upload-icon {
  width: 48px;
  height: 48px;
  color: var(--accent-primary);
  margin-bottom: 15px;
}

.upload-text {
  font-size: 16px;
  color: var(--text-primary);
  display: block;
  margin-bottom: 8px;
}

.upload-hint {
  font-size: 13px;
  color: var(--text-muted);
}

.hidden-input {
  display: none;
}

.file-list-section {
  margin-bottom: 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.file-count {
  font-size: 13px;
  color: var(--accent-secondary);
}

.file-list {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  max-height: 300px;
  overflow-y: auto;
}

.file-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 15px;
  border-bottom: 1px solid var(--border-color);
}

.file-item:last-child {
  border-bottom: none;
}

.file-icon {
  width: 24px;
  height: 24px;
  color: var(--accent-primary);
}

.file-info {
  flex: 1;
  display: flex;
  justify-content: space-between;
}

.file-name {
  font-size: 13px;
  color: var(--text-primary);
}

.file-size {
  font-size: 12px;
  color: var(--text-muted);
}

.remove-btn {
  padding: 6px;
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.3s ease;
}

.remove-btn:hover {
  background: rgba(239, 68, 68, 0.1);
}

.remove-icon {
  width: 16px;
  height: 16px;
  color: var(--text-muted);
}

.remove-btn:hover .remove-icon {
  color: var(--accent-danger);
}

.process-controls {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
}

.results-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
}

.results-list {
  margin-top: 15px;
}

.result-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  margin-bottom: 10px;
  border-radius: var(--radius-sm);
}

.result-item:last-child {
  margin-bottom: 0;
}

.result-item.success {
  background: rgba(16, 185, 129, 0.1);
}

.result-item.error {
  background: rgba(239, 68, 68, 0.1);
}

.result-icon {
  width: 24px;
  height: 24px;
}

.result-item.success .result-icon {
  color: var(--accent-success);
}

.result-item.error .result-icon {
  color: var(--accent-danger);
}

.result-info {
  flex: 1;
  display: flex;
  justify-content: space-between;
}

.result-name {
  font-size: 14px;
  color: var(--text-primary);
}

.result-message {
  font-size: 13px;
  color: var(--text-secondary);
}

.result-progress {
  width: 150px;
}

@media (max-width: 768px) {
  .process-options {
    flex-direction: column;
  }
  
  .option-buttons {
    flex-wrap: wrap;
  }
  
  .result-info {
    flex-direction: column;
    gap: 5px;
  }
  
  .result-progress {
    width: 100%;
    margin-top: 10px;
  }
}
</style>