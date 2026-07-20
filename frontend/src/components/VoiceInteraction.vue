<template>
  <div class="voice-overlay" @click.self="closeModal">
    <div class="voice-modal">
      <div class="modal-header">
        <div class="wake-indicator">
          <div class="wake-dot"></div>
          <span>唤醒中</span>
        </div>
        <button class="close-btn" @click="closeModal">
          <Close class="close-icon" />
        </button>
      </div>
      
      <div class="voice-input">
        <div class="input-visualizer">
          <div v-for="i in 20" :key="i" class="bar" :style="{ height: getBarHeight(i) + '%' }"></div>
        </div>
        <p class="input-hint">{{ isListening ? '正在听...' : '点击麦克风开始说话' }}</p>
      </div>
      
      <div class="voice-actions">
        <button class="action-btn primary" @click="startListening" :disabled="isListening">
          <Headset class="action-icon" />
          <span>开始录音</span>
        </button>
        <button class="action-btn" @click="stopListening" :disabled="!isListening">
          <Stopwatch class="action-icon" />
          <span>停止</span>
        </button>
        <button class="action-btn" @click="clearInput">
          <Refresh class="action-icon" />
          <span>清除</span>
        </button>
      </div>
      
      <div class="voice-output" v-if="transcript">
        <h3 class="output-title">识别结果</h3>
        <div class="output-content">
          <p class="transcript-text">{{ transcript }}</p>
          <div class="keywords" v-if="keywords.length">
            <span v-for="(kw, index) in keywords" :key="index" class="keyword-tag">{{ kw }}</span>
          </div>
        </div>
      </div>
      
      <div class="quick-commands">
        <span class="commands-title">快捷指令</span>
        <div class="commands-list">
          <button v-for="cmd in quickCommands" :key="cmd" class="command-btn" @click="executeCommand(cmd)">
            {{ cmd }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { Close, Headset, Stopwatch, Refresh } from '@element-plus/icons-vue'

const router = useRouter()

defineProps({
  visible: Boolean
})

const emit = defineEmits(['close'])

const isListening = ref(false)
const transcript = ref('')
const keywords = ref([])
let audioContext = null
let animationFrame = null

const quickCommands = [
  '打开股票看板',
  '生成周报',
  '写一封邮件',
  '查询天气',
  '创建日程'
]

function getBarHeight(index) {
  if (!isListening.value) return 10 + (index % 5) * 15
  return 20 + Math.random() * 60
}

function startListening() {
  isListening.value = true
  transcript.value = ''
  keywords.value = []
  
  animateVisualizer()
  
  setTimeout(() => {
    transcript.value = '您好，我是yunle。我可以帮您查看股票行情、管理日程、生成代码，或者回答您的问题。请问有什么可以帮助您的？'
    keywords.value = ['yunle', '股票行情', '日程管理', '代码生成']
    stopListening()
  }, 3000)
}

function stopListening() {
  isListening.value = false
  if (animationFrame) cancelAnimationFrame(animationFrame)
}

function clearInput() {
  transcript.value = ''
  keywords.value = []
}

function animateVisualizer() {
  if (!isListening.value) return
  animationFrame = requestAnimationFrame(animateVisualizer)
}

function executeCommand(cmd) {
  transcript.value = `执行指令: ${cmd}`
  keywords.value = [cmd]
  
  if (cmd.includes('股票')) {
    router.push('/dashboard/stocks')
  } else if (cmd.includes('周报') || cmd.includes('邮件')) {
    router.push('/workflow/writing')
  } else if (cmd.includes('天气')) {
    router.push('/dashboard/weather')
  } else if (cmd.includes('日程')) {
    router.push('/dashboard/schedule')
  }
}

function closeModal() {
  emit('close')
}

onMounted(() => {
  startListening()
})

onUnmounted(() => {
  stopListening()
})
</script>

<style scoped>
.voice-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.voice-modal {
  width: 90%;
  max-width: 500px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  padding: 30px;
  animation: slideIn 0.3s ease;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 30px;
}

.wake-indicator {
  display: flex;
  align-items: center;
  gap: 10px;
}

.wake-dot {
  width: 12px;
  height: 12px;
  background: var(--accent-primary);
  border-radius: 50%;
  animation: pulse 1.5s ease-in-out infinite;
}

.wake-indicator span {
  font-size: 14px;
  color: var(--text-secondary);
}

.close-btn {
  width: 36px;
  height: 36px;
  background: var(--bg-secondary);
  border: none;
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.close-btn:hover {
  background: var(--bg-card-hover);
  color: var(--text-primary);
}

.close-icon {
  width: 20px;
  height: 20px;
}

.voice-input {
  text-align: center;
  margin-bottom: 30px;
}

.input-visualizer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 80px;
  margin-bottom: 15px;
}

.bar {
  width: 8px;
  background: linear-gradient(to top, var(--accent-primary), var(--accent-secondary));
  border-radius: 4px;
  transition: height 0.1s ease;
}

.input-hint {
  font-size: 14px;
  color: var(--text-muted);
}

.voice-actions {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-bottom: 30px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 25px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.action-btn:hover:not(:disabled) {
  background: var(--bg-card-hover);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.action-btn.primary {
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border: none;
  color: white;
}

.action-btn.primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
}

.action-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.action-icon {
  width: 18px;
  height: 18px;
}

.voice-output {
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  padding: 20px;
  margin-bottom: 30px;
}

.output-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 15px;
}

.output-content {
  font-size: 15px;
  color: var(--text-primary);
  line-height: 1.6;
}

.keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 15px;
}

.keyword-tag {
  padding: 4px 12px;
  background: rgba(0, 212, 255, 0.1);
  border: 1px solid var(--accent-primary);
  border-radius: 20px;
  font-size: 12px;
  color: var(--accent-primary);
}

.quick-commands {
  border-top: 1px solid var(--border-color);
  padding-top: 20px;
}

.commands-title {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 15px;
  display: block;
}

.commands-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.command-btn {
  padding: 8px 16px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.command-btn:hover {
  background: var(--bg-card-hover);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
