<template>
  <div class="speech-view">
    <div class="speech-controls">
      <button class="record-btn" :class="{ recording: isRecording }" @click="toggleRecording">
        <Headset class="btn-icon" />
        <span>{{ isRecording ? '停止录音' : '开始录音' }}</span>
      </button>
      <div v-if="isRecording" class="recording-indicator">
        <span class="recording-dot"></span>
        <span class="recording-text">正在录音...</span>
      </div>
    </div>

    <div class="progress-section">
      <el-progress :percentage="workflowStore.speechProgress" color="#00d4ff" />
    </div>

    <div class="result-section">
      <div class="result-card">
        <div class="card-header">
          <Files class="card-icon" />
          <span class="card-title">识别结果</span>
        </div>
        <div class="transcript-content">
          <p v-if="workflowStore.speechTranscript" class="transcript-text">
            <span v-for="(char, index) in highlightedText" :key="index" :class="char.highlight">{{ char.text }}</span>
          </p>
          <p v-else class="placeholder">录音结果将显示在这里...</p>
        </div>
      </div>

      <div class="result-card">
        <div class="card-header">
          <Edit class="card-icon" />
          <span class="card-title">关键词</span>
        </div>
        <div class="keywords-list">
          <span v-for="(keyword, index) in workflowStore.speechKeywords" :key="index" class="keyword-tag">
            {{ keyword }}
          </span>
          <span v-if="workflowStore.speechKeywords.length === 0" class="placeholder">关键词将自动提取...</span>
        </div>
      </div>

      <div class="result-card">
        <div class="card-header">
          <Files class="card-icon" />
          <span class="card-title">摘要</span>
        </div>
        <div class="summary-content">
          <p v-if="workflowStore.speechSummary">{{ workflowStore.speechSummary }}</p>
          <p v-else class="placeholder">摘要将自动生成...</p>
        </div>
      </div>
    </div>

    <div class="actions-section">
      <el-button @click="exportText">
        <Download class="btn-icon" />
        导出文本
      </el-button>
      <el-button @click="exportWord">
        <Document class="btn-icon" />
        导出Word
      </el-button>
      <el-button @click="exportPDF">
        <Files class="btn-icon" />
        导出PDF
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useWorkflowStore } from '@/stores/workflow'
import { Headset, Files, Edit, Download, Document } from '@element-plus/icons-vue'

const workflowStore = useWorkflowStore()
const isRecording = ref(false)

const highlightedText = computed(() => {
  const text = workflowStore.speechTranscript
  const keywords = workflowStore.speechKeywords
  if (!text) return []

  const result = []
  let lastIndex = 0

  keywords.forEach(keyword => {
    const index = text.indexOf(keyword, lastIndex)
    if (index !== -1) {
      if (index > lastIndex) {
        result.push({ text: text.slice(lastIndex, index), highlight: '' })
      }
      result.push({ text: keyword, highlight: 'highlight' })
      lastIndex = index + keyword.length
    }
  })

  if (lastIndex < text.length) {
    result.push({ text: text.slice(lastIndex), highlight: '' })
  }

  return result.length > 0 ? result : [{ text, highlight: '' }]
})

function toggleRecording() {
  isRecording.value = !isRecording.value
  if (isRecording.value) {
    workflowStore.startSpeechToText()
    setTimeout(() => {
      isRecording.value = false
    }, 5000)
  }
}

function exportText() {
  const content = workflowStore.speechTranscript || ''
  downloadFile(content, 'transcript.txt', 'text/plain')
}

function exportWord() {
  const content = `识别结果：\n${workflowStore.speechTranscript}\n\n关键词：\n${workflowStore.speechKeywords.join(', ')}\n\n摘要：\n${workflowStore.speechSummary}`
  downloadFile(content, 'transcript.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')
}

function exportPDF() {
  const content = `识别结果：\n${workflowStore.speechTranscript}\n\n关键词：\n${workflowStore.speechKeywords.join(', ')}\n\n摘要：\n${workflowStore.speechSummary}`
  downloadFile(content, 'transcript.pdf', 'application/pdf')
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
.speech-view {
  padding: 20px;
}

.speech-controls {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
}

.record-btn {
  padding: 15px 30px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border: none;
  border-radius: var(--radius-lg);
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.3s ease;
}

.record-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
}

.record-btn.recording {
  background: linear-gradient(135deg, var(--accent-danger), #dc2626);
  animation: pulse 1s ease-in-out infinite;
}

.btn-icon {
  width: 20px;
  height: 20px;
}

.recording-indicator {
  display: flex;
  align-items: center;
  gap: 10px;
}

.recording-dot {
  width: 10px;
  height: 10px;
  background: var(--accent-danger);
  border-radius: 50%;
  animation: pulse 1s ease-in-out infinite;
}

.recording-text {
  font-size: 14px;
  color: var(--accent-danger);
}

.progress-section {
  margin-bottom: 30px;
}

.result-section {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  margin-bottom: 30px;
}

.result-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.card-icon {
  width: 20px;
  height: 20px;
  color: var(--accent-primary);
}

.card-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.transcript-content,
.summary-content {
  min-height: 100px;
}

.transcript-text {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.transcript-text .highlight {
  background: rgba(0, 212, 255, 0.3);
  color: var(--accent-primary);
  padding: 2px 4px;
  border-radius: 2px;
}

.keywords-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.keyword-tag {
  padding: 5px 15px;
  background: rgba(124, 58, 237, 0.2);
  color: var(--accent-secondary);
  font-size: 13px;
  border-radius: 20px;
}

.placeholder {
  font-size: 14px;
  color: var(--text-muted);
  font-style: italic;
}

.actions-section {
  display: flex;
  gap: 10px;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
</style>