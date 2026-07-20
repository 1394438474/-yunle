<template>
  <div class="initialization-container">
    <div class="logo-section">
      <div class="logo">
        <div class="logo-ring"></div>
        <div class="logo-core"></div>
      </div>
      <h1 class="title">yunle</h1>
      <p class="subtitle">Next Generation AI Operating System</p>
    </div>
    
    <div class="form-section">
      <div class="form-group">
        <label class="form-label">用户名</label>
        <input 
          v-model="username" 
          type="text" 
          class="form-input" 
          placeholder="请输入您的名字"
          @keyup.enter="handleInitialize"
        />
      </div>
      
      <div class="feature-checkboxes">
        <div class="checkbox-item">
          <input type="checkbox" id="market-pulse" v-model="features.marketPulse" checked disabled />
          <label for="market-pulse">Market Pulse 股票组件</label>
        </div>
        <div class="checkbox-item">
          <input type="checkbox" id="live-record" v-model="features.liveRecord" checked disabled />
          <label for="live-record">Live Record 语音组件</label>
        </div>
        <div class="checkbox-item">
          <input type="checkbox" id="offline" v-model="features.offline" checked disabled />
          <label for="offline">Offline 离线组件</label>
        </div>
      </div>
      
      <button class="init-btn" @click="handleInitialize" :disabled="!username.trim()">
        <span class="btn-text">初始化系统</span>
        <span class="btn-icon">→</span>
      </button>
    </div>
    
    <div class="progress-section" v-if="isLoading">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progress + '%' }"></div>
      </div>
      <p class="progress-text">{{ loadingText }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useSystemStore } from '@/stores/system'

const systemStore = useSystemStore()
const username = ref('')
const isLoading = ref(false)
const progress = ref(0)
const loadingText = ref('')

const features = reactive({
  marketPulse: true,
  liveRecord: true,
  offline: true
})

const loadingSteps = [
  { text: '加载核心组件...', progress: 25 },
  { text: '初始化语音引擎...', progress: 50 },
  { text: '配置系统主题...', progress: 75 },
  { text: '完成初始化...', progress: 100 }
]

async function handleInitialize() {
  if (!username.value.trim()) return
  
  isLoading.value = true
  progress.value = 0
  
  for (const step of loadingSteps) {
    loadingText.value = step.text
    await new Promise(resolve => setTimeout(resolve, 500))
    progress.value = step.progress
  }
  
  await new Promise(resolve => setTimeout(resolve, 500))
  
  systemStore.initialize(username.value.trim())
  localStorage.setItem('sequence_username', username.value.trim())
}
</script>

<style scoped>
.initialization-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: var(--bg-primary);
  padding: 40px;
}

.logo-section {
  text-align: center;
  margin-bottom: 60px;
}

.logo {
  position: relative;
  width: 120px;
  height: 120px;
  margin: 0 auto 30px;
}

.logo-ring {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: 3px solid var(--accent-primary);
  border-radius: 50%;
  animation: rotate 4s linear infinite;
}

.logo-ring::before {
  content: '';
  position: absolute;
  top: -5px;
  left: 50%;
  width: 10px;
  height: 10px;
  background: var(--accent-primary);
  border-radius: 50%;
  transform: translateX(-50%);
}

.logo-core {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border-radius: 50%;
  transform: translate(-50%, -50%);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 0 20px var(--accent-primary); }
  50% { box-shadow: 0 0 40px var(--accent-primary); }
}

.title {
  font-size: 48px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 10px;
}

.subtitle {
  font-size: 16px;
  color: var(--text-secondary);
  letter-spacing: 2px;
}

.form-section {
  width: 100%;
  max-width: 400px;
}

.form-group {
  margin-bottom: 30px;
}

.form-label {
  display: block;
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 10px;
}

.form-input {
  width: 100%;
  padding: 15px 20px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 16px;
  transition: all 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: var(--accent-primary);
  box-shadow: 0 0 15px rgba(0, 212, 255, 0.2);
}

.form-input::placeholder {
  color: var(--text-muted);
}

.feature-checkboxes {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 30px;
}

.checkbox-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.checkbox-item input {
  width: 18px;
  height: 18px;
  accent-color: var(--accent-primary);
}

.checkbox-item label {
  font-size: 14px;
  color: var(--text-secondary);
}

.checkbox-item input:disabled + label {
  color: var(--text-muted);
}

.init-btn {
  width: 100%;
  padding: 15px 30px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border: none;
  border-radius: var(--radius-md);
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: all 0.3s ease;
}

.init-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
}

.init-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-icon {
  font-size: 18px;
}

.progress-section {
  margin-top: 30px;
  width: 100%;
  max-width: 400px;
}

.progress-bar {
  height: 4px;
  background: var(--bg-card);
  border-radius: 2px;
  overflow: hidden;
  margin-bottom: 10px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));
  border-radius: 2px;
  transition: width 0.3s ease;
}

.progress-text {
  font-size: 14px;
  color: var(--text-secondary);
  text-align: center;
}
</style>
