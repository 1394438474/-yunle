<template>
  <div class="offline-voice-view">
    <div class="config-section">
      <div class="config-card">
        <div class="card-header">
          <Mic class="card-icon" />
          <div class="card-title-area">
            <h3 class="card-title">离线语音交互</h3>
            <span class="card-subtitle">本地STT + TTS模型</span>
          </div>
          <div class="status-badge" :class="voiceStatus">
            <span v-if="voiceStatus === 'running'">
              <CircleCheckFilled class="status-icon" />
              已启用
            </span>
            <span v-else>
              <CircleClose class="status-icon" />
              已停用
            </span>
          </div>
        </div>

        <div class="card-body">
          <div class="config-group">
            <span class="config-label">唤醒词</span>
            <div class="wake-word-display">
              <span class="wake-word">yunle</span>
              <el-button size="small" @click="changeWakeWord">修改</el-button>
            </div>
          </div>

          <div class="config-group">
            <span class="config-label">STT模型</span>
            <div class="model-info">
              <span class="model-name">Whisper-large-v3</span>
              <span class="model-size">~3GB</span>
            </div>
          </div>

          <div class="config-group">
            <span class="config-label">TTS模型</span>
            <div class="model-info">
              <span class="model-name">Edge-TTS</span>
              <span class="model-size">系统内置</span>
            </div>
          </div>

          <div class="config-group">
            <span class="config-label">语言</span>
            <el-select v-model="language" style="width: 200px;">
              <el-option label="中文" value="zh-CN" />
              <el-option label="英文" value="en-US" />
              <el-option label="日语" value="ja-JP" />
              <el-option label="韩语" value="ko-KR" />
            </el-select>
          </div>

          <div class="privacy-info">
            <Lock class="privacy-icon" />
            <span class="privacy-text">语音数据仅在本地处理，不上传云端</span>
          </div>
        </div>

        <div class="card-footer">
          <el-button v-if="voiceStatus !== 'running'" type="primary" @click="enableVoice">
            <VideoPlay class="btn-icon" />
            启用语音
          </el-button>
          <el-button v-if="voiceStatus === 'running'" type="danger" @click="disableVoice">
            <Stopwatch class="btn-icon" />
            停用语音
          </el-button>
          <el-button @click="testVoice">
            <Aim class="btn-icon" />
            测试语音
          </el-button>
        </div>
      </div>
    </div>

    <div class="interaction-section">
      <div class="interaction-card">
        <div class="card-header">
          <ChatLineSquare class="card-icon" />
          <h3 class="card-title">语音交互测试</h3>
        </div>

        <div class="card-body">
          <div class="wake-indicator">
            <div class="wake-circle" :class="{ listening: isListening }">
              <Mic v-if="!isListening" class="wake-icon" />
              <DataLine v-else class="wake-icon listening-icon" />
            </div>
            <p class="wake-hint">{{ isListening ? '正在听...请说话' : '等待唤醒词 "yunle"' }}</p>
          </div>

          <div class="transcription-area">
            <div class="transcription-header">
              <FileText class="trans-icon" />
              <span class="trans-title">识别结果</span>
            </div>
            <div class="transcription-content">
              <p v-if="transcription">{{ transcription }}</p>
              <p v-else class="trans-empty">识别结果将显示在这里...</p>
            </div>
            <div v-if="keywords.length > 0" class="keywords-section">
              <span class="keywords-label">关键词:</span>
              <span v-for="(kw, index) in keywords" :key="index" class="keyword-tag">{{ kw }}</span>
            </div>
          </div>

          <div class="response-area">
            <div class="response-header">
              <Microphone class="resp-icon" />
              <span class="resp-title">语音回复</span>
            </div>
            <div class="response-content">
              <p v-if="response">{{ response }}</p>
              <p v-else class="resp-empty">系统回复将显示在这里...</p>
            </div>
            <el-button v-if="response" size="small" @click="playResponse">
              <VideoPlay class="btn-icon" />
              播放回复
            </el-button>
          </div>
        </div>
      </div>
    </div>

    <div class="capabilities-section">
      <h3 class="section-title">
        <MagicStick class="section-icon" />
        核心功能
      </h3>
      <div class="capabilities-grid">
        <div class="capability-card">
          <Mic class="capability-icon" />
          <h4 class="capability-title">实时录音</h4>
          <p class="capability-description">支持实时语音输入和识别</p>
        </div>
        <div class="capability-card">
          <Connection class="capability-icon" />
          <h4 class="capability-title">自动断句</h4>
          <p class="capability-description">智能识别语句边界</p>
        </div>
        <div class="capability-card">
          <Highlighter class="capability-icon" />
          <h4 class="capability-title">关键词高亮</h4>
          <p class="capability-description">自动提取和高亮关键词</p>
        </div>
        <div class="capability-card">
          <Microphone class="capability-icon" />
          <h4 class="capability-title">语音回播</h4>
          <p class="capability-description">系统语音自动回复</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Mic, CircleCheckFilled, VideoPlay, CircleClose, Aim, Lock, ChatLineSquare, Files, Microphone, MagicStick, Connection, Brush, DataLine } from '@element-plus/icons-vue'

const voiceStatus = ref('running')
const language = ref('zh-CN')
const isListening = ref(false)
const transcription = ref('')
const keywords = ref([])
const response = ref('')

function enableVoice() {
  voiceStatus.value = 'running'
}

function disableVoice() {
  voiceStatus.value = 'stopped'
}

function changeWakeWord() {
  alert('修改唤醒词功能')
}

function testVoice() {
  isListening.value = true
  
  setTimeout(() => {
    isListening.value = false
    transcription.value = '你好，我想查询今天的天气情况。请帮我生成一份报告。'
    keywords.value = ['天气', '报告']
    response.value = '好的，我已为您查询到今天的天气信息，并生成了报告。'
  }, 3000)
}

function playResponse() {
  alert('播放语音回复')
}
</script>

<style scoped>
.offline-voice-view {
  padding: 20px;
}

.config-section {
  margin-bottom: 30px;
}

.config-card {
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

.config-group {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px dashed var(--border-color);
}

.config-group:last-of-type {
  border-bottom: none;
}

.config-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.wake-word-display {
  display: flex;
  align-items: center;
  gap: 15px;
}

.wake-word {
  padding: 8px 20px;
  background: rgba(0, 212, 255, 0.1);
  border: 1px solid var(--accent-primary);
  border-radius: 4px;
  font-size: 16px;
  font-weight: 700;
  color: var(--accent-primary);
  font-family: monospace;
  letter-spacing: 2px;
}

.model-info {
  display: flex;
  gap: 15px;
}

.model-name {
  font-size: 14px;
  color: var(--text-primary);
}

.model-size {
  font-size: 13px;
  color: var(--text-muted);
}

.privacy-info {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 20px;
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

.interaction-section {
  margin-bottom: 30px;
}

.interaction-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.wake-indicator {
  text-align: center;
  padding: 30px;
}

.wake-circle {
  width: 100px;
  height: 100px;
  margin: 0 auto 15px;
  background: var(--bg-secondary);
  border: 3px solid var(--border-color);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.wake-circle.listening {
  border-color: var(--accent-primary);
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); }
}

.wake-icon {
  width: 40px;
  height: 40px;
  color: var(--accent-primary);
}

.listening-icon {
  animation: wave 1s ease-in-out infinite;
}

@keyframes wave {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.wake-hint {
  font-size: 14px;
  color: var(--text-secondary);
  margin: 0;
}

.transcription-area,
.response-area {
  padding: 15px 20px;
  border-top: 1px solid var(--border-color);
}

.transcription-header,
.response-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.trans-icon,
.resp-icon {
  width: 18px;
  height: 18px;
  color: var(--accent-primary);
}

.trans-title,
.resp-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.transcription-content,
.response-content {
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  padding: 15px;
  min-height: 60px;
}

.transcription-content p,
.response-content p {
  font-size: 14px;
  color: var(--text-secondary);
  margin: 0;
}

.trans-empty,
.resp-empty {
  color: var(--text-muted) !important;
}

.keywords-section {
  display: flex;
  gap: 8px;
  margin-top: 10px;
  flex-wrap: wrap;
}

.keywords-label {
  font-size: 12px;
  color: var(--text-muted);
}

.keyword-tag {
  padding: 4px 12px;
  background: rgba(124, 58, 237, 0.2);
  border-radius: 15px;
  font-size: 12px;
  color: var(--accent-secondary);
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

@media (max-width: 1024px) {
  .capabilities-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .capabilities-grid {
    grid-template-columns: 1fr;
  }
}
</style>