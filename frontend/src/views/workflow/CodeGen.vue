<template>
  <div class="code-gen-view">
    <div class="code-input">
      <el-input v-model="requirement" placeholder="输入代码需求" clearable />
      <el-select v-model="workflowStore.codeLanguage" placeholder="选择语言">
        <el-option label="Python" value="python" />
        <el-option label="JavaScript" value="javascript" />
        <el-option label="TypeScript" value="typescript" />
        <el-option label="Java" value="java" />
        <el-option label="Go" value="go" />
      </el-select>
      <el-button type="primary" @click="generateCode" :loading="isGenerating">
        <Monitor class="btn-icon" />
        生成代码
      </el-button>
    </div>

    <div class="progress-section">
      <el-progress :percentage="workflowStore.codeProgress" color="#7c3aed" />
    </div>

    <div class="code-result">
      <div class="result-header">
        <span class="result-title">生成结果</span>
        <div class="result-actions">
          <el-button @click="runCode" :loading="isRunning">
            <VideoPlay class="btn-icon" />
            运行代码
          </el-button>
          <el-button @click="exportCode">
            <Download class="btn-icon" />
            导出代码
          </el-button>
        </div>
      </div>
      <div class="code-editor">
        <pre class="code-content"><code>{{ workflowStore.codeResult || '// 代码将在这里生成...' }}</code></pre>
      </div>
    </div>

    <div class="debug-section">
      <div class="section-header">
        <Warning class="section-icon" />
        <span class="section-title">调试信息</span>
      </div>
      <div class="debug-content">
        <div v-if="workflowStore.codeErrors.length > 0" class="errors-list">
          <div v-for="(error, index) in workflowStore.codeErrors" :key="index" class="error-item">
            <span class="error-icon">⚠️</span>
            <span class="error-text">{{ error }}</span>
          </div>
        </div>
        <div v-else-if="isRunning" class="running-status">
          <span class="loading-dot"></span>
          <span>正在运行代码...</span>
        </div>
        <div v-else-if="runOutput" class="output-content">
          <pre>{{ runOutput }}</pre>
        </div>
        <div v-else class="placeholder">调试信息将显示在这里...</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useWorkflowStore } from '@/stores/workflow'
import { Monitor, VideoPlay, Download, Warning } from '@element-plus/icons-vue'

const workflowStore = useWorkflowStore()
const requirement = ref('')
const isGenerating = ref(false)
const isRunning = ref(false)
const runOutput = ref('')

function generateCode() {
  if (!requirement.value.trim()) return
  isGenerating.value = true
  workflowStore.generateCode(requirement.value)
  setTimeout(() => {
    isGenerating.value = false
  }, 2000)
}

function runCode() {
  if (!workflowStore.codeResult) return
  isRunning.value = true
  runOutput.value = ''
  setTimeout(() => {
    runOutput.value = `执行结果：\n[0, 2, 4, 6, 8, 10, 12, 14, 16, 18]\n\n执行时间：0.012s\n内存使用：2.4MB`
    isRunning.value = false
  }, 1500)
}

function exportCode() {
  const content = workflowStore.codeResult || ''
  const extension = workflowStore.codeLanguage === 'python' ? 'py' : 
                    workflowStore.codeLanguage === 'javascript' ? 'js' :
                    workflowStore.codeLanguage === 'typescript' ? 'ts' :
                    workflowStore.codeLanguage === 'java' ? 'java' : 'go'
  downloadFile(content, `generated_code.${extension}`, 'text/plain')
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
.code-gen-view {
  padding: 20px;
}

.code-input {
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
}

.code-input .el-input {
  flex: 1;
  max-width: 500px;
}

.code-input .el-select {
  width: 150px;
}

.btn-icon {
  margin-right: 5px;
}

.progress-section {
  margin-bottom: 30px;
}

.code-result {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  margin-bottom: 20px;
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  border-bottom: 1px solid var(--border-color);
}

.result-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.result-actions {
  display: flex;
  gap: 10px;
}

.code-editor {
  padding: 20px;
  max-height: 400px;
  overflow-y: auto;
}

.code-content {
  font-family: 'SF Mono', 'Monaco', 'Consolas', monospace;
  font-size: 14px;
  color: #a5f3fc;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-all;
}

.debug-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.section-icon {
  width: 20px;
  height: 20px;
  color: var(--accent-warning);
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.debug-content {
  min-height: 100px;
}

.errors-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.error-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 15px;
  background: rgba(239, 68, 68, 0.1);
  border-radius: var(--radius-sm);
}

.error-icon {
  font-size: 16px;
}

.error-text {
  font-size: 13px;
  color: var(--accent-danger);
}

.running-status {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: var(--accent-primary);
}

.loading-dot {
  width: 8px;
  height: 8px;
  background: var(--accent-primary);
  border-radius: 50%;
  animation: pulse 1s ease-in-out infinite;
}

.output-content {
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  padding: 15px;
}

.output-content pre {
  font-family: 'SF Mono', monospace;
  font-size: 13px;
  color: var(--accent-success);
  white-space: pre-wrap;
}

.placeholder {
  font-size: 14px;
  color: var(--text-muted);
  font-style: italic;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
</style>