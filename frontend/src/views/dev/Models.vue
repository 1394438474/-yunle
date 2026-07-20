<template>
  <div class="models-view">
    <div class="toolbar-section">
      <el-button type="primary" @click="showDownloadModal = true">
        <Download class="btn-icon" />
        下载模型
      </el-button>
    </div>

    <div class="models-grid">
      <div v-for="model in models" :key="model.id" class="model-card" :class="{ loading: model.status === 'downloading', running: model.status === 'running' }">
        <div class="card-header">
          <div class="model-icon-wrapper">
            <Cpu class="model-icon" />
          </div>
          <div class="model-info">
            <h3 class="model-name">{{ model.name }}</h3>
            <span class="model-version">v{{ model.version }}</span>
          </div>
          <div class="model-status" :class="model.status">
            <span v-if="model.status === 'downloading'">
              <Loading class="status-icon" />
              {{ model.progress }}%
            </span>
            <span v-else-if="model.status === 'running'">
              <CircleCheckFilled class="status-icon" />
              运行中
            </span>
            <span v-else-if="model.status === 'loaded'">
              <Checked class="status-icon" />
              已加载
            </span>
            <span v-else>
              <CircleClose class="status-icon" />
              未安装
            </span>
          </div>
        </div>

        <div class="card-body">
          <p class="model-description">{{ model.description }}</p>
          
          <div class="model-metrics">
            <div class="metric">
              <span class="metric-label">大小</span>
              <span class="metric-value">{{ model.size }}</span>
            </div>
            <div class="metric">
              <span class="metric-label">上下文</span>
              <span class="metric-value">{{ model.context }}</span>
            </div>
            <div class="metric">
              <span class="metric-label">类型</span>
              <span class="metric-value">{{ model.type }}</span>
            </div>
          </div>

          <div class="model-progress" v-if="model.status === 'downloading'">
            <el-progress :percentage="model.progress" :stroke-width="4" />
          </div>
        </div>

        <div class="card-footer">
          <div class="action-buttons">
            <el-button v-if="model.status === 'installed'" size="small" @click="loadModel(model)">
              <Download class="btn-icon" />
              加载
            </el-button>
            <el-button v-if="model.status === 'loaded'" size="small" type="primary" @click="runModel(model)">
              <VideoPlay class="btn-icon" />
              运行
            </el-button>
            <el-button v-if="model.status === 'running'" size="small" type="danger" @click="stopModel(model)">
              <Stopwatch class="btn-icon" />
              停止
            </el-button>
            <el-button v-if="model.status === 'installed' || model.status === 'loaded'" size="small" @click="unloadModel(model)">
              <Delete class="btn-icon" />
              卸载
            </el-button>
            <el-button v-if="model.status === 'installed' || model.status === 'loaded' || model.status === 'running'" size="small" @click="testModel(model)">
              <Aim class="btn-icon" />
              测试
            </el-button>
          </div>
        </div>
      </div>
    </div>

    <el-dialog v-model="showDownloadModal" title="下载模型" width="500px">
      <div class="download-list">
        <div v-for="model in availableModels" :key="model.id" class="download-item">
          <div class="download-info">
            <Cpu class="download-icon" />
            <div class="download-details">
              <span class="download-name">{{ model.name }}</span>
              <span class="download-size">{{ model.size }}</span>
            </div>
          </div>
          <el-button size="small" type="primary" @click="startDownload(model)">
            <Download class="btn-icon" />
            下载
          </el-button>
        </div>
      </div>
      <template #footer>
        <el-button @click="showDownloadModal = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="showTestModal" title="模型测试" width="600px">
      <div v-if="testingModel" class="test-content">
        <div class="test-header">
          <Cpu class="test-icon" />
          <span class="test-model-name">{{ testingModel.name }}</span>
        </div>
        
        <el-input v-model="testPrompt" placeholder="输入测试提示词..." :rows="3" type="textarea" />
        
        <div v-if="testResult" class="test-result">
          <div class="result-header">
            <span class="result-label">测试结果</span>
            <span class="result-time">响应时间: {{ testResult.time }}</span>
          </div>
          <pre class="result-content">{{ testResult.response }}</pre>
        </div>
        
        <div v-if="testMetrics" class="test-metrics">
          <div class="metric-card">
            <span class="metric-value">{{ testMetrics.tokens }}</span>
            <span class="metric-label">Tokens</span>
          </div>
          <div class="metric-card">
            <span class="metric-value">{{ testMetrics.latency }}ms</span>
            <span class="metric-label">延迟</span>
          </div>
          <div class="metric-card">
            <span class="metric-value">{{ testMetrics.throughput }}</span>
            <span class="metric-label">吞吐量</span>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="showTestModal = false">关闭</el-button>
        <el-button type="primary" :loading="isTesting" @click="executeTest">执行测试</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Download, Cpu, Loading, CircleCheck, VideoPlay, CircleClose, Delete, Aim } from '@element-plus/icons-vue'

const showDownloadModal = ref(false)
const showTestModal = ref(false)
const testingModel = ref(null)
const isTesting = ref(false)
const testPrompt = ref('')
const testResult = ref(null)
const testMetrics = ref(null)

const models = ref([
  { id: 1, name: 'Qwen2.5-Coder', version: '1.0', description: '代码生成与调试模型，支持多种编程语言', size: '7B', context: '2M tokens', type: '代码模型', status: 'running', progress: 0 },
  { id: 2, name: 'Qwen2.5-Text', version: '1.0', description: '通用文本生成模型，适用于写作、问答等场景', size: '14B', context: '1M tokens', type: '文本模型', status: 'loaded', progress: 0 },
  { id: 3, name: 'Stable Diffusion', version: '3.0', description: '图像生成模型，支持多种风格', size: '4GB', context: '-', type: '图像模型', status: 'installed', progress: 0 },
  { id: 4, name: 'Whisper', version: 'large', description: '语音识别模型，支持多语言', size: '3GB', context: '-', type: '语音模型', status: 'installed', progress: 0 },
  { id: 5, name: 'Mistral-7B', version: '0.3', description: '轻量级语言模型，适合边缘部署', size: '7B', context: '32K tokens', type: '文本模型', status: 'downloading', progress: 45 },
  { id: 6, name: 'CodeLlama', version: '7B', description: '代码专用模型，擅长代码补全和理解', size: '7B', context: '100K tokens', type: '代码模型', status: 'not-installed', progress: 0 }
])

const availableModels = ref([
  { id: 101, name: 'Qwen2.5-32B', size: '32B / 60GB' },
  { id: 102, name: 'Mixtral-8x7B', size: '8x7B / 40GB' },
  { id: 103, name: 'Llama-3.1-8B', size: '8B / 15GB' },
  { id: 104, name: 'Phi-3-mini', size: '3B / 6GB' },
  { id: 105, name: 'Gemini-1.5-flash', size: '1.5B / 3GB' }
])

function startDownload(model) {
  models.value.push({
    id: model.id,
    name: model.name,
    version: '1.0',
    description: '新下载的模型',
    size: model.size.split(' / ')[0],
    context: '-',
    type: '文本模型',
    status: 'downloading',
    progress: 0
  })
  
  const addedModel = models.value.find(m => m.id === model.id)
  let progress = 0
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 10) + 5
    if (progress >= 100) {
      progress = 100
      clearInterval(interval)
      setTimeout(() => {
        addedModel.status = 'installed'
      }, 500)
    }
    addedModel.progress = progress
  }, 500)
  
  showDownloadModal.value = false
}

function loadModel(model) {
  model.status = 'loaded'
}

function runModel(model) {
  model.status = 'running'
}

function stopModel(model) {
  model.status = 'loaded'
}

function unloadModel(model) {
  model.status = 'installed'
}

function testModel(model) {
  testingModel.value = model
  testPrompt.value = ''
  testResult.value = null
  testMetrics.value = null
  showTestModal.value = true
}

function executeTest() {
  if (!testingModel.value || !testPrompt.value.trim()) return
  
  isTesting.value = true
  
  setTimeout(() => {
    testResult.value = {
      response: '这是模型针对您的测试提示词生成的响应结果。模型成功理解了输入内容，并生成了相关的回复。',
      time: '1.2s'
    }
    testMetrics.value = {
      tokens: 156,
      latency: 1200,
      throughput: '130 tokens/s'
    }
    isTesting.value = false
  }, 2000)
}
</script>

<style scoped>
.models-view {
  padding: 20px;
}

.toolbar-section {
  margin-bottom: 20px;
}

.btn-icon {
  margin-right: 5px;
}

.models-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.model-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: all 0.3s ease;
}

.model-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}

.model-card.loading {
  border-color: var(--accent-primary);
}

.model-card.running {
  border-color: var(--accent-success);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  border-bottom: 1px solid var(--border-color);
}

.model-icon-wrapper {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(124, 58, 237, 0.2));
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
}

.model-icon {
  width: 28px;
  height: 28px;
  color: var(--accent-primary);
}

.model-info {
  flex: 1;
}

.model-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 5px 0;
}

.model-version {
  font-size: 12px;
  color: var(--text-muted);
}

.model-status {
  padding: 6px 12px;
  border-radius: 15px;
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.model-status.downloading {
  background: rgba(0, 212, 255, 0.1);
  color: var(--accent-primary);
}

.model-status.running {
  background: rgba(34, 197, 94, 0.1);
  color: var(--accent-success);
}

.model-status.loaded {
  background: rgba(124, 58, 237, 0.1);
  color: var(--accent-secondary);
}

.model-status.installed {
  background: rgba(156, 163, 175, 0.1);
  color: var(--text-muted);
}

.model-status.not-installed {
  background: rgba(156, 163, 175, 0.05);
  color: var(--text-muted);
}

.status-icon {
  width: 14px;
  height: 14px;
  animation: spin 1s linear infinite;
}

.status-icon:not(.loading-spin) {
  animation: none;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.card-body {
  padding: 20px;
}

.model-description {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 0 0 15px 0;
  line-height: 1.5;
}

.model-metrics {
  display: flex;
  gap: 15px;
}

.metric {
  flex: 1;
  text-align: center;
  padding: 10px;
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
}

.metric-label {
  font-size: 11px;
  color: var(--text-muted);
  display: block;
  margin-bottom: 5px;
}

.metric-value {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.model-progress {
  margin-top: 15px;
}

.card-footer {
  padding: 15px 20px;
  border-top: 1px solid var(--border-color);
  background: var(--bg-secondary);
}

.action-buttons {
  display: flex;
  gap: 8px;
}

.download-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.download-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
}

.download-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.download-icon {
  width: 24px;
  height: 24px;
  color: var(--accent-primary);
}

.download-details {
  display: flex;
  flex-direction: column;
}

.download-name {
  font-size: 14px;
  color: var(--text-primary);
}

.download-size {
  font-size: 12px;
  color: var(--text-muted);
}

.test-content {
  padding: 10px 0;
}

.test-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.test-icon {
  width: 24px;
  height: 24px;
  color: var(--accent-primary);
}

.test-model-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.test-result {
  margin-top: 20px;
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.result-label {
  font-size: 13px;
  color: var(--text-muted);
}

.result-time {
  font-size: 12px;
  color: var(--accent-success);
}

.result-content {
  background: var(--bg-secondary);
  padding: 15px;
  border-radius: var(--radius-sm);
  font-size: 13px;
  color: var(--text-primary);
  max-height: 200px;
  overflow-y: auto;
}

.test-metrics {
  display: flex;
  gap: 15px;
  margin-top: 20px;
}

.metric-card {
  flex: 1;
  text-align: center;
  padding: 20px;
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
}

@media (max-width: 1024px) {
  .models-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .models-grid {
    grid-template-columns: 1fr;
  }
}
</style>