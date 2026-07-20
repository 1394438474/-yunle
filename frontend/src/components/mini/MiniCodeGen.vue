<template>
  <div class="mini-code-gen">
    <div class="mini-input-section">
      <input 
        v-model="prompt" 
        placeholder="输入代码需求..." 
        class="mini-input"
        @keyup.enter="generateCode"
      />
      <div class="mini-lang-selector">
        <span class="selector-label">语言：</span>
        <div class="lang-buttons">
          <button 
            v-for="lang in languages" 
            :key="lang.value"
            class="mini-lang-btn"
            :class="{ active: selectedLang === lang.value }"
            @click="selectedLang = lang.value"
          >
            {{ lang.label }}
          </button>
        </div>
      </div>
    </div>
    
    <button 
      class="mini-action-btn" 
      :class="{ loading: isGenerating }"
      @click="generateCode"
      :disabled="isGenerating || !prompt.trim()"
    >
      <Cpu class="btn-icon" />
      {{ isGenerating ? '生成中...' : '生成代码' }}
    </button>

    <div v-if="isGenerating" class="mini-progress">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progress + '%' }"></div>
      </div>
      <span class="progress-text">{{ progress }}%</span>
    </div>

    <div v-if="generatedCode" class="mini-code-output">
      <div class="output-header">
        <span class="output-title">代码结果</span>
        <button class="copy-btn" @click="copyCode">
          <CopyDocument class="copy-icon" />
          <span>复制</span>
        </button>
      </div>
      <div class="output-body">
        <pre class="code-block"><code>{{ generatedCode }}</code></pre>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Cpu, CopyDocument } from '@element-plus/icons-vue'
import { generateCodeTemplate } from '@/utils/codeGenerator'

const prompt = ref('')
const selectedLang = ref('javascript')
const isGenerating = ref(false)
const progress = ref(0)
const generatedCode = ref('')

const languages = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'python', label: 'Python' },
  { value: 'vue', label: 'Vue' },
  { value: 'react', label: 'React' },
  { value: 'java', label: 'Java' },
  { value: 'go', label: 'Go' }
]

function generateCode() {
  if (!prompt.value.trim()) return
  
  isGenerating.value = true
  progress.value = 0
  generatedCode.value = ''
  
  const interval = setInterval(() => {
    progress.value += Math.random() * 15
    if (progress.value >= 100) {
      progress.value = 100
      clearInterval(interval)
      createCode()
    }
  }, 250)
}

function createCode() {
  setTimeout(() => {
    generatedCode.value = generateCodeTemplate(prompt.value, selectedLang.value)
    isGenerating.value = false
  }, 600)
}

function copyCode() {
  navigator.clipboard.writeText(generatedCode.value)
}
</script>

<style scoped>
.mini-code-gen {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.mini-input-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mini-input {
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: var(--text-primary);
  font-size: 14px;
  outline: none;
  transition: all 0.2s ease;
}

.mini-input:focus {
  border-color: var(--accent-primary);
  box-shadow: 0 0 15px rgba(0, 212, 255, 0.2);
}

.mini-input::placeholder {
  color: var(--text-muted);
}

.mini-lang-selector {
  display: flex;
  align-items: center;
  gap: 10px;
}

.selector-label {
  font-size: 12px;
  color: var(--text-muted);
}

.lang-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.mini-lang-btn {
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  color: var(--text-secondary);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.mini-lang-btn:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.mini-lang-btn.active {
  background: rgba(0, 212, 255, 0.1);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.mini-action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 20px;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  border: none;
  border-radius: 8px;
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.mini-action-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(59, 130, 246, 0.3);
}

.mini-action-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.mini-action-btn.loading {
  opacity: 0.7;
}

.btn-icon {
  width: 16px;
  height: 16px;
}

.mini-progress {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.progress-bar {
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #3b82f6, #8b5cf6);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.progress-text {
  font-size: 12px;
  color: var(--text-muted);
  text-align: right;
}

.mini-code-output {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  overflow: hidden;
}

.output-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.output-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.copy-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  color: var(--text-secondary);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.copy-btn:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.copy-icon {
  width: 14px;
  height: 14px;
}

.output-body {
  padding: 16px;
  max-height: 300px;
  overflow-y: auto;
}

.code-block {
  margin: 0;
  font-size: 12px;
  font-family: 'Consolas', 'Monaco', monospace;
  color: #e2e8f0;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-all;
}

.code-block code {
  color: inherit;
}
</style>