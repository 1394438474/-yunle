<template>
  <div class="creative-view">
    <div class="creative-input">
      <el-input v-model="topic" placeholder="输入创意主题" clearable />
      <el-button type="primary" @click="startCreative" :loading="isGenerating">
        <MagicStick class="btn-icon" />
        开始生成
      </el-button>
    </div>

    <div class="progress-section">
      <div class="progress-header">
        <span class="progress-title">创意进度</span>
        <span class="progress-percent">{{ workflowStore.creativeProgress }}%</span>
      </div>
      <el-progress :percentage="workflowStore.creativeProgress" :color="progressColor" />
    </div>

    <div class="steps-section">
      <div v-for="step in workflowStore.creativeSteps" :key="step.id" class="step-card" :class="{ completed: step.completed, active: isActiveStep(step.id) }">
        <div class="step-header">
          <div class="step-number" :class="{ completed: step.completed }">{{ step.id }}</div>
          <div class="step-info">
            <span class="step-title">{{ step.title }}</span>
            <span class="step-status">{{ step.completed ? '已完成' : '进行中' }}</span>
          </div>
          <div v-if="step.completed" class="step-check">
            <Check class="check-icon" />
          </div>
        </div>
        <div v-if="step.content" class="step-content">
          <div v-if="step.id === 2" class="media-preview">
            <div class="preview-grid">
              <div v-for="i in 4" :key="i" class="preview-item">
                <div class="preview-placeholder">
                  <ImageIcon class="preview-icon" />
                </div>
                <span class="preview-label">预览图 {{ i }}</span>
              </div>
            </div>
          </div>
          <pre v-else>{{ step.content }}</pre>
        </div>
      </div>
    </div>

    <div class="actions-section">
      <el-button @click="exportImages">
        <ImageIcon class="btn-icon" />
        导出图片
      </el-button>
      <el-button @click="exportVideo">
        <VideoIcon class="btn-icon" />
        导出视频
      </el-button>
      <el-button @click="exportText">
        <Files class="btn-icon" />
        导出文本
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useWorkflowStore } from '@/stores/workflow'
import { MagicStick, Check, Picture as ImageIcon, VideoCamera as VideoIcon, Files } from '@element-plus/icons-vue'

const workflowStore = useWorkflowStore()
const topic = ref('')
const isGenerating = ref(false)

const progressColor = computed(() => {
  const progress = workflowStore.creativeProgress
  if (progress < 33) return '#00d4ff'
  if (progress < 66) return '#7c3aed'
  return '#10b981'
})

function isActiveStep(stepId) {
  const progress = workflowStore.creativeProgress
  if (progress < 33) return stepId === 1 && !workflowStore.creativeSteps[0].completed
  if (progress < 66) return stepId === 2 && !workflowStore.creativeSteps[1].completed
  return stepId === 3 && !workflowStore.creativeSteps[2].completed
}

function startCreative() {
  if (!topic.value.trim()) return
  isGenerating.value = true
  workflowStore.startCreative(topic.value)
  setTimeout(() => {
    isGenerating.value = false
  }, 3000)
}

function exportImages() {
  alert('图片导出功能已触发')
}

function exportVideo() {
  alert('视频导出功能已触发')
}

function exportText() {
  const content = workflowStore.creativeSteps[2]?.content || '暂无内容'
  downloadFile(content, 'creative_content.txt', 'text/plain')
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
.creative-view {
  padding: 20px;
}

.creative-input {
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
}

.creative-input .el-input {
  flex: 1;
  max-width: 500px;
}

.btn-icon {
  margin-right: 5px;
}

.progress-section {
  margin-bottom: 30px;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.progress-title {
  font-size: 14px;
  color: var(--text-secondary);
}

.progress-percent {
  font-size: 18px;
  font-weight: 600;
  color: var(--accent-primary);
}

.steps-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 30px;
}

.step-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
  transition: all 0.3s ease;
}

.step-card.completed {
  border-color: var(--accent-success);
}

.step-card.active {
  border-color: var(--accent-primary);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.2);
}

.step-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
}

.step-number {
  width: 32px;
  height: 32px;
  background: var(--bg-secondary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-secondary);
  transition: all 0.3s ease;
}

.step-number.completed {
  background: var(--accent-success);
  color: white;
}

.step-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.step-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.step-status {
  font-size: 12px;
  color: var(--text-muted);
}

.step-check {
  color: var(--accent-success);
}

.check-icon {
  width: 24px;
  height: 24px;
}

.step-content {
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  padding: 15px;
}

.step-content pre {
  font-size: 14px;
  color: var(--text-secondary);
  white-space: pre-wrap;
  word-break: break-all;
}

.media-preview {
  margin-top: 10px;
}

.preview-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

.preview-item {
  text-align: center;
}

.preview-placeholder {
  width: 100%;
  aspect-ratio: 16/9;
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(124, 58, 237, 0.2));
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
}

.preview-icon {
  width: 32px;
  height: 32px;
  color: var(--accent-primary);
}

.preview-label {
  font-size: 12px;
  color: var(--text-muted);
}

.actions-section {
  display: flex;
  gap: 10px;
}
</style>