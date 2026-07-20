<template>
  <div class="offline-model-view">
    <div class="model-info-section">
      <div class="info-card">
        <div class="card-header">
          <Cpu class="card-icon" />
          <div class="card-title-area">
            <h3 class="card-title">Qwen2.5-Coder</h3>
            <span class="card-subtitle">代码生成与调试模型</span>
          </div>
          <div class="status-badge" :class="modelStatus">
            <span v-if="modelStatus === 'running'">
              <CircleCheck class="status-icon" />
              运行中
            </span>
            <span v-else-if="modelStatus === 'loading'">
              <Loading class="status-icon" />
              加载中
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
              <span class="param-label">模型大小</span>
              <span class="param-value">7B Parameters</span>
            </div>
            <div class="param-item">
              <span class="param-label">上下文窗口</span>
              <span class="param-value highlight">2M Tokens</span>
            </div>
            <div class="param-item">
              <span class="param-label">量化类型</span>
              <span class="param-value">4-bit</span>
            </div>
            <div class="param-item">
              <span class="param-label">内存占用</span>
              <span class="param-value">8GB</span>
            </div>
          </div>

          <div class="privacy-info">
            <Lock class="privacy-icon" />
            <span class="privacy-text">数据仅存储在本机，断网环境下正常运行</span>
          </div>
        </div>

        <div class="card-footer">
          <el-button v-if="modelStatus !== 'running'" type="primary" :loading="modelStatus === 'loading'" @click="startModel">
            <VideoPlay class="btn-icon" />
            启动模型
          </el-button>
          <el-button v-if="modelStatus === 'running'" type="danger" @click="stopModel">
            <Stopwatch class="btn-icon" />
            停止模型
          </el-button>
          <el-button @click="testModel">
            <Aim class="btn-icon" />
            测试性能
          </el-button>
        </div>
      </div>
    </div>

    <div class="capabilities-section">
      <h3 class="section-title">
        <MagicStick class="section-icon" />
        核心能力
      </h3>
      <div class="capabilities-grid">
        <div class="capability-card">
          <Monitor class="capability-icon" />
          <h4 class="capability-title">代码生成</h4>
          <p class="capability-description">根据自然语言需求自动生成高质量代码</p>
        </div>
        <div class="capability-card">
          <Warning class="capability-icon" />
          <h4 class="capability-title">代码调试</h4>
          <p class="capability-description">自动检测并修复代码中的错误</p>
        </div>
        <div class="capability-card">
          <Refresh class="capability-icon" />
          <h4 class="capability-title">代码重构</h4>
          <p class="capability-description">优化代码结构，提升可维护性</p>
        </div>
        <div class="capability-card">
          <Files class="capability-icon" />
          <h4 class="capability-title">文档生成</h4>
          <p class="capability-description">自动生成代码注释和技术文档</p>
        </div>
      </div>
    </div>

    <div class="test-section">
      <div class="test-header">
        <Monitor class="test-icon" />
        <span class="test-title">快速测试</span>
      </div>
      <div class="test-input">
        <el-input v-model="testPrompt" placeholder="输入测试代码需求..." :rows="3" type="textarea" />
        <el-button type="primary" :loading="isTesting" @click="runTest">
          <ArrowRight class="btn-icon" />
          执行测试
        </el-button>
      </div>
      <div v-if="testResult" class="test-output">
        <pre class="output-content">{{ testResult }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Cpu, CircleCheck, Loading, VideoPlay, CircleClose, Aim, Lock, MagicStick, Monitor, Warning, Refresh, Files, ArrowRight } from '@element-plus/icons-vue'

const modelStatus = ref('running')
const isTesting = ref(false)
const testPrompt = ref('')
const testResult = ref(null)

function startModel() {
  modelStatus.value = 'loading'
  setTimeout(() => {
    modelStatus.value = 'running'
  }, 3000)
}

function stopModel() {
  modelStatus.value = 'stopped'
}

function testModel() {
  alert('测试性能功能')
}

function runTest() {
  if (!testPrompt.value.trim()) return
  
  isTesting.value = true
  
  setTimeout(() => {
    testResult.value = `// 根据需求生成的代码\nfunction ${testPrompt.value.toLowerCase().replace(/\s+/g, '_')}() {\n    // 实现逻辑\n    console.log('代码生成成功！');\n    return true;\n}\n\n// 运行结果：\n// ✓ 代码生成成功\n// ✓ 语法检查通过\n// ✓ 逻辑验证通过`
    isTesting.value = false
  }, 2000)
}
</script>

<style scoped>
.offline-model-view {
  padding: 20px;
}

.model-info-section {
  margin-bottom: 30px;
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

.status-badge.loading {
  background: rgba(0, 212, 255, 0.1);
  color: var(--accent-primary);
}

.status-badge.stopped {
  background: rgba(156, 163, 175, 0.1);
  color: var(--text-muted);
}

.status-icon {
  width: 14px;
  height: 14px;
  animation: spin 1s linear infinite;
}

.status-icon:not(.loading) {
  animation: none;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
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

.param-value.highlight {
  color: var(--accent-primary);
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

.capabilities-section {
  margin-bottom: 30px;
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

.test-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.test-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px 20px;
  border-bottom: 1px solid var(--border-color);
}

.test-icon {
  width: 20px;
  height: 20px;
  color: var(--accent-primary);
}

.test-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.test-input {
  padding: 20px;
}

.test-input .el-textarea {
  margin-bottom: 15px;
}

.test-output {
  padding: 0 20px 20px;
}

.output-content {
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  padding: 15px;
  font-family: monospace;
  font-size: 13px;
  color: var(--accent-success);
  white-space: pre-wrap;
  max-height: 200px;
  overflow-y: auto;
  margin: 0;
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
  .capabilities-grid {
    grid-template-columns: 1fr;
  }
}
</style>