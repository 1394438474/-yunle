<template>
  <div class="code-tool-view">
    <div class="input-section">
      <el-input v-model="requirement" placeholder="输入代码需求..." :rows="3" type="textarea" />
      <div class="params-section">
        <div class="param-group">
          <span class="param-label">编程语言</span>
          <el-select v-model="language" placeholder="选择语言">
            <el-option label="Python" value="python" />
            <el-option label="JavaScript" value="javascript" />
            <el-option label="TypeScript" value="typescript" />
            <el-option label="Java" value="java" />
            <el-option label="Go" value="go" />
            <el-option label="Rust" value="rust" />
          </el-select>
        </div>
        <div class="param-group">
          <span class="param-label">框架</span>
          <el-select v-model="framework" placeholder="选择框架">
            <el-option label="None" value="none" />
            <el-option label="Vue 3" value="vue" />
            <el-option label="React" value="react" />
            <el-option label="Spring Boot" value="spring" />
            <el-option label="FastAPI" value="fastapi" />
            <el-option label="Flask" value="flask" />
          </el-select>
        </div>
      </div>
      <div class="actions-row">
        <el-button type="primary" :loading="isGenerating" @click="generateCode">
          <Monitor class="btn-icon" />
          生成代码
        </el-button>
        <el-button @click="autoDebug">
          <Warning class="btn-icon" />
          自动调试
        </el-button>
        <el-button @click="fixErrors">
          <Wrench class="btn-icon" />
          修复错误
        </el-button>
      </div>
    </div>

    <div class="result-section">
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
        <pre class="code-content"><code>{{ generatedCode || '// 代码将在这里生成...' }}</code></pre>
      </div>

      <div v-if="runOutput" class="output-section">
        <div class="output-header">
          <Monitor class="output-icon" />
          <span class="output-title">运行输出</span>
        </div>
        <pre class="output-content">{{ runOutput }}</pre>
      </div>

      <div v-if="errors.length > 0" class="errors-section">
        <div class="errors-header">
          <Warning class="errors-icon" />
          <span class="errors-title">错误信息</span>
        </div>
        <div class="errors-list">
          <div v-for="(error, index) in errors" :key="index" class="error-item">
            <span class="error-line">{{ error.line }}</span>
            <span class="error-message">{{ error.message }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Monitor, Warning, Edit, VideoPlay, Download, Setting } from '@element-plus/icons-vue'

const requirement = ref('')
const language = ref('python')
const framework = ref('none')
const isGenerating = ref(false)
const isRunning = ref(false)
const generatedCode = ref('')
const runOutput = ref('')
const errors = ref([])

function generateCode() {
  if (!requirement.value.trim()) return
  
  isGenerating.value = true
  
  setTimeout(() => {
    generatedCode.value = `def ${requirement.value.toLowerCase().replace(/\s+/g, '_')}():\n    \"\"\"\n    ${requirement.value}\n    \"\"\"\n    result = []\n    for i in range(10):\n        result.append(i * 2)\n    return result\n\nif __name__ == \"__main__\":\n    print(${requirement.value.toLowerCase().replace(/\s+/g, '_')}())`
    isGenerating.value = false
  }, 1500)
}

function autoDebug() {
  errors.value = []
  alert('自动调试完成，未发现错误')
}

function fixErrors() {
  errors.value = []
  alert('错误已修复')
}

function runCode() {
  if (!generatedCode.value) return
  
  isRunning.value = true
  runOutput.value = ''
  
  setTimeout(() => {
    runOutput.value = `执行结果：\n[0, 2, 4, 6, 8, 10, 12, 14, 16, 18]\n\n执行时间：0.012s\n内存使用：2.4MB\n状态：成功`
    isRunning.value = false
  }, 1000)
}

function exportCode() {
  const extension = language.value === 'python' ? 'py' : 
                    language.value === 'javascript' ? 'js' :
                    language.value === 'typescript' ? 'ts' :
                    language.value === 'java' ? 'java' :
                    language.value === 'go' ? 'go' : 'rs'
  downloadFile(generatedCode.value, `generated_code.${extension}`, 'text/plain')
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
.code-tool-view {
  padding: 20px;
}

.input-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 25px;
  margin-bottom: 30px;
}

.input-section .el-textarea {
  margin-bottom: 20px;
}

.params-section {
  display: flex;
  gap: 30px;
  margin-bottom: 20px;
}

.param-group {
  flex: 1;
}

.param-label {
  font-size: 12px;
  color: var(--text-muted);
  display: block;
  margin-bottom: 10px;
}

.actions-row {
  display: flex;
  gap: 10px;
}

.btn-icon {
  margin-right: 5px;
}

.result-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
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
  background: var(--bg-secondary);
}

.code-content {
  font-family: 'SF Mono', 'Monaco', 'Consolas', monospace;
  font-size: 14px;
  color: #a5f3fc;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-all;
}

.output-section,
.errors-section {
  padding: 20px;
  border-top: 1px solid var(--border-color);
}

.output-header,
.errors-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.output-icon {
  width: 20px;
  height: 20px;
  color: var(--accent-success);
}

.errors-icon {
  width: 20px;
  height: 20px;
  color: var(--accent-danger);
}

.output-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.errors-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.output-content {
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  padding: 15px;
  font-family: 'SF Mono', monospace;
  font-size: 13px;
  color: var(--accent-success);
  white-space: pre-wrap;
}

.errors-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.error-item {
  display: flex;
  gap: 15px;
  padding: 12px 15px;
  background: rgba(239, 68, 68, 0.1);
  border-radius: var(--radius-sm);
}

.error-line {
  font-size: 12px;
  color: var(--accent-danger);
  font-family: monospace;
  min-width: 40px;
}

.error-message {
  font-size: 13px;
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .params-section {
    flex-direction: column;
  }
}
</style>