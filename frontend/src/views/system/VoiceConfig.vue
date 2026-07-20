<template>
  <div class="voice-config-view">
    <div class="config-section">
      <div class="section-header">
        <h3 class="section-title">语音引擎配置</h3>
        <div class="toggle-switch">
          <span>启用语音</span>
          <el-switch v-model="systemStore.voiceEnabled" active-color="#00d4ff" inactive-color="#2a2a3a" />
        </div>
      </div>
      
      <div class="config-form">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">唤醒词</label>
            <input type="text" v-model="wakeWord" class="form-input" placeholder="输入唤醒词" />
            <p class="form-hint">默认唤醒词为 "yunle"</p>
          </div>
          
          <div class="form-group">
            <label class="form-label">STT模型</label>
            <select class="form-select">
              <option>本地轻量模型 (默认)</option>
              <option>云端高精度模型</option>
            </select>
            <p class="form-hint">建议使用本地模型以保证隐私安全</p>
          </div>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">TTS语音</label>
            <select class="form-select">
              <option>系统语音 - 中文</option>
              <option>系统语音 - 英文</option>
              <option>自定义语音包</option>
            </select>
          </div>
          
          <div class="form-group">
            <label class="form-label">语音音量</label>
            <input type="range" v-model="volume" min="0" max="100" class="form-range" />
            <span class="range-value">{{ volume }}%</span>
          </div>
        </div>
      </div>
    </div>
    
    <div class="test-section">
      <div class="section-header">
        <h3 class="section-title">语音测试</h3>
      </div>
      
      <div class="test-panel">
        <div class="waveform-container">
          <div class="waveform">
            <div v-for="i in 30" :key="i" class="wave-bar" :style="{ height: isRecording ? (20 + Math.random() * 60) + '%' : '20%' }"></div>
          </div>
        </div>
        
        <div class="test-actions">
          <button class="test-btn primary" @click="startRecording" :disabled="isRecording">
            <Headset class="btn-icon" />
            <span>开始录音</span>
          </button>
          <button class="test-btn" @click="stopRecording" :disabled="!isRecording">
            <CircleClose class="btn-icon" />
            <span>停止</span>
          </button>
          <button class="test-btn" @click="playback">
            <VideoPlay class="btn-icon" />
            <span>播放</span>
          </button>
        </div>
        
        <div class="test-result" v-if="transcript">
          <h4 class="result-title">识别结果</h4>
          <p class="result-text">{{ transcript }}</p>
          <div class="keywords" v-if="keywords.length">
            <span v-for="(kw, index) in keywords" :key="index" class="keyword-tag">{{ kw }}</span>
          </div>
        </div>
      </div>
    </div>
    
    <div class="quick-commands-section">
      <div class="section-header">
        <h3 class="section-title">快捷语音指令</h3>
      </div>
      
      <div class="commands-grid">
        <div v-for="cmd in quickCommands" :key="cmd.name" class="command-card">
          <component :is="cmd.icon" class="command-icon" />
          <div class="command-info">
            <span class="command-name">{{ cmd.name }}</span>
            <span class="command-desc">{{ cmd.description }}</span>
          </div>
          <span class="command-voice">{{ cmd.voice }}</span>
        </div>
      </div>
    </div>
    
    <div class="save-section">
      <button class="save-btn" @click="saveConfig">
        <Download class="btn-icon" />
        <span>保存配置</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useSystemStore } from '@/stores/system'
import { Headset, Stopwatch, VideoPlay, Download, DataLine, Calendar, Files, Cloudy, CircleClose } from '@element-plus/icons-vue'

const systemStore = useSystemStore()

const wakeWord = ref('yunle')
const volume = ref(80)
const isRecording = ref(false)
const transcript = ref('')
const keywords = ref([])

const quickCommands = [
  { name: '打开股票', description: '查看实时股票行情', voice: '"打开股票看板"', icon: DataLine },
  { name: '添加日程', description: '创建新的日程安排', voice: '"添加明天下午三点的会议"', icon: Calendar },
  { name: '写邮件', description: '生成邮件内容', voice: '"帮我写一封邮件"', icon: Files },
  { name: '查询天气', description: '获取当前天气', voice: '"今天天气怎么样"', icon: Cloudy }
]

function startRecording() {
  isRecording.value = true
  transcript.value = ''
  keywords.value = []
  
  setTimeout(() => {
    transcript.value = '您好，欢迎使用yunle。我可以帮您查看股票行情、管理日程、生成代码，或者回答您的问题。'
    keywords.value = ['yunle', '股票行情', '日程管理', '代码生成']
    stopRecording()
  }, 4000)
}

function stopRecording() {
  isRecording.value = false
}

function playback() {
  console.log('播放录音')
}

function saveConfig() {
  systemStore.wakeWord = wakeWord.value
  console.log('配置已保存')
}
</script>

<style scoped>
.voice-config-view {
  padding: 20px;
}

.config-section,
.test-section,
.quick-commands-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
  margin-bottom: 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.toggle-switch {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: var(--text-secondary);
}

.config-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.form-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.form-input,
.form-select {
  padding: 12px 15px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  font-size: 14px;
}

.form-input:focus,
.form-select:focus {
  outline: none;
  border-color: var(--accent-primary);
}

.form-hint {
  font-size: 12px;
  color: var(--text-muted);
}

.form-range {
  width: 100%;
  height: 6px;
  background: var(--bg-secondary);
  border-radius: 3px;
  outline: none;
  cursor: pointer;
}

.form-range::-webkit-slider-thumb {
  width: 18px;
  height: 18px;
  background: var(--accent-primary);
  border-radius: 50%;
  cursor: pointer;
}

.range-value {
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 600;
}

.test-panel {
  text-align: center;
}

.waveform-container {
  height: 100px;
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
}

.waveform {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  width: 100%;
  padding: 0 20px;
}

.wave-bar {
  width: 6px;
  height: 20%;
  background: var(--accent-primary);
  border-radius: 3px;
  transition: height 0.1s ease;
}

.test-actions {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-bottom: 20px;
}

.test-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 25px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.test-btn:hover:not(:disabled) {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.test-btn.primary {
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border: none;
  color: white;
}

.test-btn.primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
}

.test-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-icon {
  width: 18px;
  height: 18px;
}

.test-result {
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  padding: 20px;
  text-align: left;
}

.result-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 15px;
}

.result-text {
  font-size: 15px;
  color: var(--text-primary);
  line-height: 1.6;
  margin-bottom: 15px;
}

.keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.keyword-tag {
  padding: 4px 12px;
  background: rgba(0, 212, 255, 0.1);
  border: 1px solid var(--accent-primary);
  border-radius: 20px;
  font-size: 12px;
  color: var(--accent-primary);
}

.commands-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.command-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  transition: all 0.3s ease;
}

.command-card:hover {
  background: var(--bg-card-hover);
  transform: translateY(-2px);
}

.command-icon {
  width: 32px;
  height: 32px;
  color: var(--accent-primary);
}

.command-info {
  flex: 1;
}

.command-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  display: block;
}

.command-desc {
  font-size: 12px;
  color: var(--text-muted);
  display: block;
}

.command-voice {
  font-size: 12px;
  color: var(--accent-secondary);
  font-style: italic;
}

.save-section {
  display: flex;
  justify-content: flex-end;
}

.save-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 30px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border: none;
  border-radius: var(--radius-md);
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.save-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
}
</style>
