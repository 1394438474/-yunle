<template>
  <div class="ai-writing-view">
    <div class="writing-header">
      <div class="header-title">
        <MagicStick class="title-icon" />
        <span>AI智能写作</span>
      </div>
      <div class="header-desc">基于AI引擎，快速生成高质量文章内容</div>
    </div>

    <div class="writing-input-section">
      <div class="input-group">
        <el-input 
          v-model="topic" 
          placeholder="输入写作主题，如：人工智能发展趋势" 
          clearable
          size="large"
          class="topic-input"
        >
          <template #prefix>
            <Edit class="input-icon" />
          </template>
        </el-input>
      </div>
      
      <div class="type-selector">
        <span class="selector-label">文章类型：</span>
        <div class="type-buttons">
          <button 
            v-for="type in writingTypes" 
            :key="type.value"
            class="type-btn"
            :class="{ active: selectedType === type.value }"
            @click="selectedType = type.value"
          >
            <component :is="type.icon" class="type-icon" />
            <span>{{ type.label }}</span>
          </button>
        </div>
      </div>

      <div class="action-group">
        <el-button 
          type="primary" 
          @click="startWriting" 
          :loading="isGenerating"
          size="large"
          class="start-btn"
        >
          <Star class="btn-icon" />
          {{ isGenerating ? 'AI创作中...' : '开始写作' }}
        </el-button>
        <el-button 
          @click="resetWriting" 
          size="large"
          :disabled="isGenerating"
        >
          <Refresh class="btn-icon" />
          重置
        </el-button>
      </div>
    </div>

    <div class="progress-section">
      <div class="progress-header">
        <span class="progress-title">写作进度</span>
        <span class="progress-percent">{{ workflowStore.writingProgress }}%</span>
      </div>
      <el-progress 
        :percentage="workflowStore.writingProgress" 
        :color="progressColor" 
        :stroke-width="8"
      />
      <div class="progress-steps">
        <div 
          v-for="step in workflowStore.writingSteps" 
          :key="step.id" 
          class="progress-step"
          :class="{ completed: step.completed, active: isActiveStep(step.id) }"
        >
          <div class="step-indicator">
            <Check v-if="step.completed" class="check-icon" />
            <span v-else>{{ step.id }}</span>
          </div>
          <span class="step-label">{{ step.title }}</span>
        </div>
      </div>
    </div>

    <div class="content-section">
      <div 
        v-for="step in workflowStore.writingSteps" 
        :key="step.id" 
        class="step-card"
        :class="{ completed: step.completed, active: isActiveStep(step.id), expanded: expandedStep === step.id }"
        @click="toggleStep(step.id)"
      >
        <div class="step-header">
          <div class="step-number" :class="{ completed: step.completed }">
            <Check v-if="step.completed" class="step-check" />
            <span v-else>{{ step.id }}</span>
          </div>
          <div class="step-info">
            <span class="step-title">{{ step.title }}</span>
            <span class="step-status">
              <span v-if="step.completed" class="status-completed">✓ 已完成</span>
              <span v-else-if="isActiveStep(step.id)" class="status-active">⏳ 进行中</span>
              <span v-else class="status-pending">○ 待处理</span>
            </span>
          </div>
          <div class="step-expand">
            <ArrowDown v-if="expandedStep === step.id" class="expand-icon" />
            <ArrowRight v-else class="expand-icon" />
          </div>
        </div>
        
        <Transition name="slide-down">
          <div v-if="expandedStep === step.id && step.content" class="step-content">
            <div class="content-preview">
              <div class="content-header">
                <span class="content-label">内容预览</span>
                <button class="copy-btn" @click.stop="copyContent(step.content)">
                  <CopyDocument class="copy-icon" />
                  <span>复制</span>
                </button>
              </div>
              <div class="content-body">
                <pre class="content-text">{{ step.content }}</pre>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </div>

    <div class="output-section" v-if="workflowStore.writingProgress === 100">
      <div class="output-header">
        <span class="output-title">📄 最终成果</span>
        <span class="output-stats">字数：约{{ totalChars }}字 | 阅读时间：约{{ readTime }}分钟</span>
      </div>
      <div class="output-content">
        <pre>{{ finalContent }}</pre>
      </div>
      <div class="output-actions">
        <el-button @click="exportMarkdown">
          <Download class="btn-icon" />
          导出Markdown
        </el-button>
        <el-button @click="exportText">
          <Document class="btn-icon" />
          导出纯文本
        </el-button>
        <el-button @click="copyAll">
          <CopyDocument class="btn-icon" />
          复制全部
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useWorkflowStore } from '@/stores/workflow'
import { 
  MagicStick, Check, Download, Refresh, Star, Edit, 
  CopyDocument, Document, ArrowDown, ArrowRight,
  Monitor, ChatSquare, Postcard
} from '@element-plus/icons-vue'

const workflowStore = useWorkflowStore()
const topic = ref('')
const isGenerating = ref(false)
const selectedType = ref('article')
const expandedStep = ref(null)

const writingTypes = [
  { value: 'article', label: '文章', icon: Document },
  { value: 'tech', label: '技术', icon: Monitor },
  { value: 'marketing', label: '营销', icon: ChatSquare },
  { value: 'email', label: '邮件', icon: Postcard }
]

const progressColor = computed(() => {
  const progress = workflowStore.writingProgress
  if (progress < 33) return '#00d4ff'
  if (progress < 66) return '#7c3aed'
  return '#10b981'
})

const finalContent = computed(() => {
  const finalStep = workflowStore.writingSteps[2]
  return finalStep?.content || ''
})

const totalChars = computed(() => {
  return finalContent.value.length
})

const readTime = computed(() => {
  return Math.ceil(totalChars.value / 500)
})

function isActiveStep(stepId) {
  const progress = workflowStore.writingProgress
  const steps = workflowStore.writingSteps
  
  if (progress >= 100) return false
  
  if (progress < 33) return stepId === 1 && !steps[0].completed
  if (progress < 66) return stepId === 2 && !steps[1].completed
  return stepId === 3 && !steps[2].completed
}

function toggleStep(stepId) {
  if (expandedStep.value === stepId) {
    expandedStep.value = null
  } else {
    expandedStep.value = stepId
  }
}

function startWriting() {
  if (!topic.value.trim()) return
  isGenerating.value = true
  expandedStep.value = null
  workflowStore.startWriting(topic.value, selectedType.value)
  
  setTimeout(() => {
    expandedStep.value = 1
  }, 1200)
  
  setTimeout(() => {
    expandedStep.value = 2
  }, 2700)
  
  setTimeout(() => {
    expandedStep.value = 3
    isGenerating.value = false
  }, 4200)
}

function resetWriting() {
  topic.value = ''
  selectedType.value = 'article'
  expandedStep.value = null
  workflowStore.writingProgress = 0
  workflowStore.writingSteps.forEach(step => {
    step.completed = false
    step.content = ''
  })
}

function copyContent(content) {
  navigator.clipboard.writeText(content)
  alert('内容已复制到剪贴板')
}

function copyAll() {
  copyContent(finalContent.value)
}

function exportMarkdown() {
  downloadFile(finalContent.value, `${topic.value || 'article'}.md`, 'text/markdown')
}

function exportText() {
  const plainText = finalContent.value.replace(/#{1,6}\s/g, '').replace(/\*\*/g, '')
  downloadFile(plainText, `${topic.value || 'article'}.txt`, 'text/plain')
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
.ai-writing-view {
  padding: 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.writing-header {
  margin-bottom: 30px;
}

.header-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.title-icon {
  width: 32px;
  height: 32px;
  color: var(--accent-primary);
}

.header-desc {
  font-size: 14px;
  color: var(--text-secondary);
  margin-left: 44px;
}

.writing-input-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 25px;
  margin-bottom: 30px;
}

.input-group {
  margin-bottom: 20px;
}

.topic-input {
  max-width: 800px;
}

.input-icon {
  width: 20px;
  height: 20px;
  color: var(--text-muted);
}

.type-selector {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.selector-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.type-buttons {
  display: flex;
  gap: 10px;
}

.type-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.type-btn:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.type-btn.active {
  background: rgba(0, 212, 255, 0.1);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.type-icon {
  width: 18px;
  height: 18px;
}

.action-group {
  display: flex;
  gap: 15px;
}

.start-btn {
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border: none;
}

.start-btn:hover {
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.9), rgba(124, 58, 237, 0.9));
}

.btn-icon {
  margin-right: 8px;
}

.progress-section {
  margin-bottom: 30px;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.progress-title {
  font-size: 14px;
  color: var(--text-secondary);
}

.progress-percent {
  font-size: 20px;
  font-weight: 600;
  color: var(--accent-primary);
}

.progress-steps {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  padding: 0 10px;
}

.progress-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.step-indicator {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--bg-secondary);
  border: 2px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-secondary);
  transition: all 0.3s ease;
}

.progress-step.completed .step-indicator {
  background: var(--accent-success);
  border-color: var(--accent-success);
  color: white;
}

.progress-step.active .step-indicator {
  background: var(--accent-primary);
  border-color: var(--accent-primary);
  color: white;
  animation: pulse 1.5s ease-in-out infinite;
}

.check-icon {
  width: 18px;
  height: 18px;
}

.step-label {
  font-size: 12px;
  color: var(--text-muted);
}

.content-section {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 30px;
}

.step-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;
}

.step-card:hover {
  border-color: var(--accent-primary);
}

.step-card.completed {
  border-color: var(--accent-success);
}

.step-card.active {
  border-color: var(--accent-primary);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.15);
}

.step-card.expanded {
  border-color: var(--accent-primary);
}

.step-header {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
}

.step-number {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--bg-secondary);
  border: 2px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-secondary);
  flex-shrink: 0;
  transition: all 0.3s ease;
}

.step-number.completed {
  background: var(--accent-success);
  border-color: var(--accent-success);
  color: white;
}

.step-check {
  width: 20px;
  height: 20px;
}

.step-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.step-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.step-status {
  font-size: 12px;
}

.status-completed {
  color: var(--accent-success);
}

.status-active {
  color: var(--accent-primary);
}

.status-pending {
  color: var(--text-muted);
}

.step-expand {
  color: var(--text-muted);
}

.expand-icon {
  width: 18px;
  height: 18px;
  transition: transform 0.3s ease;
}

.step-content {
  padding: 0 20px 20px;
}

.content-preview {
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid var(--border-color);
}

.content-label {
  font-size: 13px;
  color: var(--text-secondary);
}

.copy-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.copy-btn:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.copy-icon {
  width: 14px;
  height: 14px;
}

.content-body {
  padding: 20px;
  max-height: 400px;
  overflow-y: auto;
}

.content-text {
  font-size: 14px;
  color: var(--text-primary);
  line-height: 1.8;
  white-space: pre-wrap;
  word-break: break-all;
}

.output-section {
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.05), rgba(124, 58, 237, 0.05));
  border: 1px solid var(--accent-primary);
  border-radius: var(--radius-lg);
  padding: 25px;
  animation: fadeInUp 0.5s ease-out;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.output-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.output-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.output-stats {
  font-size: 13px;
  color: var(--text-muted);
}

.output-content {
  background: var(--bg-card);
  border-radius: var(--radius-md);
  padding: 20px;
  max-height: 500px;
  overflow-y: auto;
  margin-bottom: 20px;
}

.output-content pre {
  font-size: 14px;
  color: var(--text-primary);
  line-height: 1.8;
  white-space: pre-wrap;
  word-break: break-all;
}

.output-actions {
  display: flex;
  gap: 15px;
  justify-content: flex-end;
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
  overflow: hidden;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  max-height: 0;
}

.slide-down-enter-to,
.slide-down-leave-from {
  max-height: 500px;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}
</style>