<template>
  <div class="offline-knowledge-view">
    <div class="upload-section">
      <div class="upload-card">
        <div class="card-header">
          <Notebook class="card-icon" />
          <h3 class="card-title">离线知识库</h3>
        </div>

        <div class="card-body">
          <div class="upload-area" @click="triggerUpload" @dragover.prevent @drop.prevent="handleDrop">
            <Upload class="upload-icon" />
            <p class="upload-text">点击或拖拽文件到此处上传</p>
            <p class="upload-hint">支持 PDF, DOC, TXT, Markdown 格式</p>
            <input ref="fileInput" type="file" accept=".pdf,.doc,.docx,.txt,.md" multiple class="file-input" @change="handleFileSelect" />
          </div>

          <div v-if="uploadedFiles.length > 0" class="files-list">
            <div v-for="(file, index) in uploadedFiles" :key="index" class="file-item">
              <Files class="file-icon" />
              <span class="file-name">{{ file.name }}</span>
              <span class="file-size">{{ formatSize(file.size) }}</span>
              <el-button size="small" type="danger" @click="removeFile(index)">
                <Close class="btn-icon" />
              </el-button>
            </div>
          </div>
        </div>

        <div class="card-footer">
          <el-button type="primary" @click="processFiles">
            <Refresh class="btn-icon" />
            处理文件
          </el-button>
          <el-button @click="clearAll">
            <Delete class="btn-icon" />
            清空
          </el-button>
        </div>
      </div>
    </div>

    <div class="stats-section">
      <div class="stats-grid">
        <div class="stat-card">
          <Database class="stat-icon" />
          <span class="stat-value">{{ knowledgeStats.totalFiles }}</span>
          <span class="stat-label">文件总数</span>
        </div>
        <div class="stat-card">
          <Files class="stat-icon" />
          <span class="stat-value">{{ knowledgeStats.totalChunks }}</span>
          <span class="stat-label">数据块</span>
        </div>
        <div class="stat-card">
          <Search class="stat-icon" />
          <span class="stat-value">{{ knowledgeStats.indexStatus }}</span>
          <span class="stat-label">索引状态</span>
        </div>
        <div class="stat-card">
          <Lock class="stat-icon" />
          <span class="stat-value">本地</span>
          <span class="stat-label">数据存储</span>
        </div>
      </div>
    </div>

    <div class="search-section">
      <div class="search-card">
        <div class="card-header">
          <Search class="card-icon" />
          <h3 class="card-title">知识库检索</h3>
        </div>

        <div class="card-body">
          <div class="search-input">
            <el-input v-model="searchQuery" placeholder="输入关键词检索..." clearable @keyup.enter="searchKnowledge" />
            <el-button type="primary" @click="searchKnowledge">
              <Search class="btn-icon" />
              检索
            </el-button>
          </div>

          <div v-if="searchResults.length > 0" class="results-list">
            <div v-for="(result, index) in searchResults" :key="index" class="result-item">
              <div class="result-header">
                <h4 class="result-title">{{ result.title }}</h4>
                <span class="result-score">相似度: {{ result.score }}</span>
              </div>
              <p class="result-summary">{{ result.summary }}</p>
              <div class="result-meta">
                <span class="meta-item">来源: {{ result.source }}</span>
                <span class="meta-item">关键词: {{ result.keywords.join(', ') }}</span>
              </div>
            </div>
          </div>

          <div v-else-if="searchQuery && !isSearching" class="no-results">
            <Search class="no-results-icon" />
            <p class="no-results-text">未找到相关结果</p>
          </div>
        </div>
      </div>
    </div>

    <div class="privacy-info">
      <Lock class="privacy-icon" />
      <span class="privacy-text">所有知识库数据仅存储在本机，断网环境下正常检索</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Notebook, Upload, Files, Close, Refresh, Delete, DataBoard, Search, Lock } from '@element-plus/icons-vue'

const fileInput = ref(null)
const uploadedFiles = ref([])
const searchQuery = ref('')
const isSearching = ref(false)
const searchResults = ref([])

const knowledgeStats = ref({
  totalFiles: 15,
  totalChunks: 1248,
  indexStatus: '已构建'
})

function triggerUpload() {
  fileInput.value.click()
}

function handleFileSelect(e) {
  const files = Array.from(e.target.files)
  uploadedFiles.value = [...uploadedFiles.value, ...files]
}

function handleDrop(e) {
  const files = Array.from(e.dataTransfer.files)
  uploadedFiles.value = [...uploadedFiles.value, ...files]
}

function removeFile(index) {
  uploadedFiles.value.splice(index, 1)
}

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
}

function processFiles() {
  if (uploadedFiles.value.length === 0) {
    alert('请先上传文件')
    return
  }
  alert('文件处理完成')
  uploadedFiles.value = []
}

function clearAll() {
  uploadedFiles.value = []
}

function searchKnowledge() {
  if (!searchQuery.value.trim()) return
  
  isSearching.value = true
  
  setTimeout(() => {
    searchResults.value = [
      {
        title: '相关文档标题一',
        summary: '这是根据您的关键词检索到的相关内容摘要。文档内容涉及多个方面的知识，包括技术实现、业务逻辑等。',
        source: '文档1.pdf',
        score: '92%',
        keywords: ['关键词1', '关键词2']
      },
      {
        title: '相关文档标题二',
        summary: '这是另一个相关文档的摘要内容，包含了详细的技术说明和实践经验。',
        source: '文档2.md',
        score: '85%',
        keywords: ['关键词3']
      },
      {
        title: '相关文档标题三',
        summary: '第三个相关结果，提供了补充信息和案例分析。',
        source: '文档3.docx',
        score: '78%',
        keywords: ['关键词1', '关键词4']
      }
    ]
    isSearching.value = false
  }, 1500)
}
</script>

<style scoped>
.offline-knowledge-view {
  padding: 20px;
}

.upload-section {
  margin-bottom: 20px;
}

.upload-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px 20px;
  border-bottom: 1px solid var(--border-color);
}

.card-icon {
  width: 24px;
  height: 24px;
  color: var(--accent-primary);
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.card-body {
  padding: 20px;
}

.upload-area {
  border: 2px dashed var(--border-color);
  border-radius: var(--radius-md);
  padding: 30px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.upload-area:hover {
  border-color: var(--accent-primary);
  background: rgba(0, 212, 255, 0.05);
}

.upload-icon {
  width: 40px;
  height: 40px;
  color: var(--accent-primary);
  margin-bottom: 12px;
}

.upload-text {
  font-size: 15px;
  color: var(--text-primary);
  margin: 0 0 6px 0;
}

.upload-hint {
  font-size: 13px;
  color: var(--text-muted);
  margin: 0;
}

.file-input {
  display: none;
}

.files-list {
  margin-top: 15px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  overflow: hidden;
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
  width: 20px;
  height: 20px;
  color: var(--accent-primary);
}

.file-name {
  flex: 1;
  font-size: 14px;
  color: var(--text-primary);
}

.file-size {
  font-size: 13px;
  color: var(--text-muted);
}

.card-footer {
  padding: 15px 20px;
  border-top: 1px solid var(--border-color);
  background: var(--bg-secondary);
  display: flex;
  gap: 10px;
}

.btn-icon {
  margin-right: 5px;
}

.stats-section {
  margin-bottom: 20px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

.stat-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
  text-align: center;
}

.stat-icon {
  width: 32px;
  height: 32px;
  color: var(--accent-primary);
  margin-bottom: 10px;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  display: block;
}

.stat-label {
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 5px;
}

.search-section {
  margin-bottom: 20px;
}

.search-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.search-input {
  display: flex;
  gap: 10px;
}

.search-input .el-input {
  flex: 1;
}

.results-list {
  margin-top: 20px;
}

.result-item {
  padding: 15px;
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  margin-bottom: 10px;
}

.result-item:last-child {
  margin-bottom: 0;
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.result-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.result-score {
  font-size: 12px;
  color: var(--accent-success);
}

.result-summary {
  font-size: 14px;
  color: var(--text-secondary);
  margin: 0 0 10px 0;
  line-height: 1.6;
}

.result-meta {
  display: flex;
  gap: 20px;
}

.meta-item {
  font-size: 12px;
  color: var(--text-muted);
}

.no-results {
  text-align: center;
  padding: 40px;
}

.no-results-icon {
  width: 48px;
  height: 48px;
  color: var(--text-muted);
  margin-bottom: 15px;
}

.no-results-text {
  font-size: 14px;
  color: var(--text-muted);
  margin: 0;
}

.privacy-info {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px;
  background: rgba(34, 197, 94, 0.05);
  border: 1px solid rgba(34, 197, 94, 0.2);
  border-radius: var(--radius-sm);
}

.privacy-icon {
  width: 20px;
  height: 20px;
  color: var(--accent-success);
}

.privacy-text {
  font-size: 13px;
  color: var(--text-secondary);
}

@media (max-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
  .search-input {
    flex-direction: column;
  }
}
</style>