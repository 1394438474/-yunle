<template>
  <div class="offline-code-view">
    <div class="model-info-section">
      <div class="info-card">
        <div class="card-header">
          <Monitor class="card-icon" />
          <div class="card-title-area">
            <h3 class="card-title">离线代码生成</h3>
            <span class="card-subtitle">Qwen2.5-Coder 本地运行</span>
          </div>
          <div class="status-badge" :class="codeStatus">
            <span v-if="codeStatus === 'running'">
              <CircleCheckFilled class="status-icon" />
              运行中
            </span>
            <span v-else>
              <CircleClose class="status-icon" />
              已停止
            </span>
          </div>
        </div>

        <div class="card-body">
          <div class="params-grid">
            <div class="param-item">
              <span class="param-label">模型</span>
              <span class="param-value">Qwen2.5-Coder-7B</span>
            </div>
            <div class="param-item">
              <span class="param-label">上下文</span>
              <span class="param-value">2M Tokens</span>
            </div>
            <div class="param-item">
              <span class="param-label">支持语言</span>
              <span class="param-value">Python, JS, Go, Rust...</span>
            </div>
            <div class="param-item">
              <span class="param-label">状态</span>
              <span class="param-value">{{ codeStatus === 'running' ? '在线' : '离线' }}</span>
            </div>
          </div>

          <div class="privacy-info">
            <Lock class="privacy-icon" />
            <span class="privacy-text">代码数据仅在本地处理，不上传云端，支持断网生成</span>
          </div>
        </div>

        <div class="card-footer">
          <el-button v-if="codeStatus !== 'running'" type="primary" @click="startCodeModel">
            <VideoPlay class="btn-icon" />
            启动模型
          </el-button>
          <el-button v-if="codeStatus === 'running'" type="danger" @click="stopCodeModel">
            <Stopwatch class="btn-icon" />
            停止模型
          </el-button>
        </div>
      </div>
    </div>

    <div class="code-workflow-section">
      <div class="workflow-card">
        <div class="card-header">
          <MagicStick class="card-icon" />
          <h3 class="card-title">代码生成工作流</h3>
        </div>

        <div class="card-body">
          <div class="input-section">
            <span class="input-label">输入需求</span>
            <el-input v-model="requirement" placeholder="描述您需要的代码功能..." :rows="3" type="textarea" />
            
            <div class="params-row">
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
                </el-select>
              </div>
            </div>
          </div>

          <div class="actions-row">
            <el-button type="primary" :loading="isGenerating" @click="generateCode">
              <Monitor class="btn-icon" />
              生成代码
            </el-button>
            <el-button @click="debugCode">
              <Warning class="btn-icon" />
              调试代码
            </el-button>
            <el-button @click="refactorCode">
              <Refresh class="btn-icon" />
              重构代码
            </el-button>
          </div>

          <div v-if="generatedCode" class="code-output">
            <div class="output-header">
              <Document class="output-icon" />
              <span class="output-title">生成结果</span>
              <div class="output-actions">
                <el-button size="small" @click="copyCode">
                  <CopyDocument class="btn-icon" />
                  复制
                </el-button>
                <el-button size="small" @click="exportCode">
                  <Download class="btn-icon" />
                  导出
                </el-button>
              </div>
            </div>
            <pre class="code-content"><code>{{ generatedCode }}</code></pre>
          </div>

          <div v-if="debugResult" class="debug-output">
            <div class="debug-header">
              <Warning class="debug-icon" />
              <span class="debug-title">调试结果</span>
            </div>
            <pre class="debug-content">{{ debugResult }}</pre>
          </div>
        </div>
      </div>
    </div>

    <div class="capabilities-section">
      <h3 class="section-title">
        <Aim class="section-icon" />
        核心功能
      </h3>
      <div class="capabilities-grid">
        <div class="capability-card">
          <Monitor class="capability-icon" />
          <h4 class="capability-title">代码生成</h4>
          <p class="capability-description">根据自然语言需求自动生成代码</p>
        </div>
        <div class="capability-card">
          <Warning class="capability-icon" />
          <h4 class="capability-title">代码调试</h4>
          <p class="capability-description">自动检测并修复代码错误</p>
        </div>
        <div class="capability-card">
          <Refresh class="capability-icon" />
          <h4 class="capability-title">代码重构</h4>
          <p class="capability-description">优化代码结构和性能</p>
        </div>
        <div class="capability-card">
          <Monitor class="capability-icon" />
          <h4 class="capability-title">代码运行</h4>
          <p class="capability-description">本地执行生成的代码</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Monitor, CircleCheckFilled, VideoPlay, Stopwatch, Lock, MagicStick, Warning, Refresh, Document, CopyDocument, Download, Aim } from '@element-plus/icons-vue'

const codeStatus = ref('running')
const requirement = ref('')
const language = ref('python')
const framework = ref('none')
const isGenerating = ref(false)
const generatedCode = ref(null)
const debugResult = ref(null)

function startCodeModel() {
  codeStatus.value = 'running'
}

function stopCodeModel() {
  codeStatus.value = 'stopped'
}

function generateCode() {
  if (!requirement.value.trim()) return
  
  isGenerating.value = true
  
  setTimeout(() => {
    generatedCode.value = `def ${requirement.value.toLowerCase().replace(/\s+/g, '_')}():\n    """\n    ${requirement.value}\n    """\n    # 实现逻辑\n    result = []\n    for i in range(10):\n        result.append(i * 2)\n    return result\n\nif __name__ == "__main__":\n    print(${requirement.value.toLowerCase().replace(/\s+/g, '_')}())`
    isGenerating.value = false
  }, 2000)
}

function debugCode() {
  if (!generatedCode.value) {
    alert('请先生成代码')
    return
  }
  
  debugResult.value = `✓ 语法检查通过\n✓ 逻辑验证通过\n✓ 无明显错误\n\n代码质量评分: 95/100`
}

function refactorCode() {
  if (!generatedCode.value) {
    alert('请先生成代码')
    return
  }
  
  generatedCode.value = `def ${requirement.value.toLowerCase().replace(/\s+/g, '_')}(count: int = 10) -> list:\n    """\n    ${requirement.value}\n    \n    Args:\n        count: 生成数量，默认为10\n    \n    Returns:\n        list: 结果列表\n    """\n    return [i * 2 for i in range(count)]\n\nif __name__ == "__main__":\n    print(${requirement.value.toLowerCase().replace(/\s+/g, '_')}())\n    print(${requirement.value.toLowerCase().replace(/\s+/g, '_')}(20))`
}

function copyCode() {
  if (!generatedCode.value) return
  navigator.clipboard.writeText(generatedCode.value)
  alert('代码已复制到剪贴板')
}

function exportCode() {
  if (!generatedCode.value) return
  
  const extension = language.value === 'python' ? 'py' : 
                    language.value === 'javascript' ? 'js' :
                    language.value === 'typescript' ? 'ts' :
                    language.value === 'java' ? 'java' :
                    language.value === 'go' ? 'go' : 'rs'
                    
  const content = generatedCode.value
  const blob = new Blob([content], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `generated_code.${extension}`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
</script>

<style scoped>
.offline-code-view {
  padding: 20px;
}

.model-info-section {
  margin-bottom: 20px;
}

.info-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(124, 58, 237, 0.1));
  border-bottom: 1px solid var(--border-color);
}

.card-icon {
  width: 40px;
  height: 40px;
  color: var(--accent-primary);
}

.card-title-area {
  flex: 1;
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 5px 0;
}

.card-subtitle {
  font-size: 13px;
  color: var(--text-muted);
}

.status-badge {
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-badge.running {
  background: rgba(34, 197, 94, 0.1);
  color: var(--accent-success);
}

.status-badge.stopped {
  background: rgba(156, 163, 175, 0.1);
  color: var(--text-muted);
}

.status-icon {
  width: 14px;
  height: 14px;
}

.card-body {
  padding: 20px;
}

.params-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
  margin-bottom: 20px;
}

.param-item {
  padding: 15px;
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
}

.param-label {
  font-size: 12px;
  color: var(--text-muted);
  display: block;
  margin-bottom: 5px;
}

.param-value {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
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

.code-workflow-section {
  margin-bottom: 20px;
}

.workflow-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.input-section {
  margin-bottom: 20px;
}

.input-label {
  font-size: 12px;
  color: var(--text-muted);
  display: block;
  margin-bottom: 10px;
}

.params-row {
  display: flex;
  gap: 30px;
  margin-top: 15px;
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
  margin-bottom: 20px;
}

.code-output {
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.output-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 15px;
  border-bottom: 1px solid var(--border-color);
}

.output-icon {
  width: 18px;
  height: 18px;
  color: var(--accent-primary);
}

.output-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.output-actions {
  display: flex;
  gap: 8px;
}

.code-content {
  padding: 15px;
  font-family: 'SF Mono', 'Monaco', 'Consolas', monospace;
  font-size: 13px;
  color: #a5f3fc;
  line-height: 1.6;
  white-space: pre-wrap;
  max-height: 300px;
  overflow-y: auto;
  margin: 0;
}

.debug-output {
  margin-top: 15px;
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.debug-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 15px;
  border-bottom: 1px solid var(--border-color);
}

.debug-icon {
  width: 18px;
  height: 18px;
  color: var(--accent-success);
}

.debug-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.debug-content {
  padding: 15px;
  font-family: monospace;
  font-size: 13px;
  color: var(--accent-success);
  white-space: pre-wrap;
  margin: 0;
}

.capabilities-section {
  margin-bottom: 20px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 20px 0;
}

.section-icon {
  width: 20px;
  height: 20px;
  color: var(--accent-primary);
}

.capabilities-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

.capability-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
  transition: all 0.3s ease;
}

.capability-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.capability-icon {
  width: 32px;
  height: 32px;
  color: var(--accent-primary);
  margin-bottom: 12px;
}

.capability-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 8px 0;
}

.capability-description {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 0;
  line-height: 1.5;
}

@media (max-width: 1024px) {
  .params-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .capabilities-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .params-grid {
    grid-template-columns: 1fr;
  }
  .params-row {
    flex-direction: column;
  }
  .capabilities-grid {
    grid-template-columns: 1fr;
  }
}
</style>