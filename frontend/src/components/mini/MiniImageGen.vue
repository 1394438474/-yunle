<template>
  <div class="mini-image-gen">
    <div class="mini-input-section">
      <textarea 
        v-model="prompt" 
        placeholder="输入图片描述，如：一只可爱的猫咪在草地上玩耍，阳光明媚..." 
        class="mini-textarea"
        rows="3"
      ></textarea>
      <div class="mini-style-selector">
        <span class="selector-label">风格：</span>
        <div class="style-buttons">
          <button 
            v-for="style in imageStyles" 
            :key="style.value"
            class="mini-style-btn"
            :class="{ active: selectedStyle === style.value }"
            @click="selectedStyle = style.value"
          >
            {{ style.label }}
          </button>
        </div>
      </div>
    </div>
    
    <button 
      class="mini-action-btn" 
      :class="{ loading: isGenerating }"
      @click="generateImage"
      :disabled="isGenerating || !prompt.trim()"
    >
      <MagicStick class="btn-icon" />
      {{ isGenerating ? '生成中...' : '生成图片' }}
    </button>

    <div v-if="isGenerating" class="mini-progress">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progress + '%' }"></div>
      </div>
      <span class="progress-text">{{ progress }}%</span>
    </div>

    <div v-if="generatedImage" class="mini-image-preview">
      <div class="preview-header">
        <span class="preview-title">生成结果</span>
        <button class="download-btn" @click="downloadImage">
          <Download class="download-icon" />
        </button>
      </div>
      <div class="preview-body">
        <img :src="generatedImage" alt="生成的图片" class="preview-image" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { MagicStick, Download } from '@element-plus/icons-vue'

const prompt = ref('')
const selectedStyle = ref('realistic')
const isGenerating = ref(false)
const progress = ref(0)
const generatedImage = ref('')

const imageStyles = [
  { value: 'realistic', label: '写实' },
  { value: 'anime', label: '动漫' },
  { value: 'digital', label: '数字艺术' },
  { value: 'oil', label: '油画' },
  { value: 'sketch', label: '素描' }
]

function generateImage() {
  if (!prompt.value.trim()) return
  
  isGenerating.value = true
  progress.value = 0
  generatedImage.value = ''
  
  const interval = setInterval(() => {
    progress.value += Math.random() * 20
    if (progress.value >= 100) {
      progress.value = 100
      clearInterval(interval)
      createImage()
    }
  }, 250)
}

function createImage() {
  setTimeout(() => {
    const stylePrompts = {
      realistic: 'realistic, high detailed, photorealistic',
      anime: 'anime style, vibrant colors, studio ghibli style',
      digital: 'digital art, neon lights, cyberpunk',
      oil: 'oil painting, impressionist style, brush strokes',
      sketch: 'pencil sketch, black and white, detailed line art'
    }
    
    const fullPrompt = `${prompt.value}, ${stylePrompts[selectedStyle.value]}, 8k, high quality`
    const encodedPrompt = encodeURIComponent(fullPrompt)
    
    generatedImage.value = `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodedPrompt}&image_size=square`
    isGenerating.value = false
  }, 800)
}

function downloadImage() {
  const link = document.createElement('a')
  link.href = generatedImage.value
  link.download = `generated-image-${Date.now()}.png`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
</script>

<style scoped>
.mini-image-gen {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.mini-input-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mini-textarea {
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: var(--text-primary);
  font-size: 14px;
  font-family: inherit;
  resize: none;
  outline: none;
  transition: all 0.2s ease;
}

.mini-textarea:focus {
  border-color: var(--accent-primary);
  box-shadow: 0 0 15px rgba(0, 212, 255, 0.2);
}

.mini-textarea::placeholder {
  color: var(--text-muted);
}

.mini-style-selector {
  display: flex;
  align-items: center;
  gap: 10px;
}

.selector-label {
  font-size: 12px;
  color: var(--text-muted);
}

.style-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.mini-style-btn {
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  color: var(--text-secondary);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.mini-style-btn:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.mini-style-btn.active {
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
  background: linear-gradient(135deg, #ec4899, #8b5cf6);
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
  box-shadow: 0 10px 30px rgba(236, 72, 153, 0.3);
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
  background: linear-gradient(90deg, #ec4899, #8b5cf6);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.progress-text {
  font-size: 12px;
  color: var(--text-muted);
  text-align: right;
}

.mini-image-preview {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  overflow: hidden;
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.preview-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.download-btn {
  width: 32px;
  height: 32px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.download-btn:hover {
  border-color: var(--accent-primary);
}

.download-icon {
  width: 16px;
  height: 16px;
  color: var(--text-secondary);
}

.preview-body {
  padding: 16px;
  display: flex;
  justify-content: center;
}

.preview-image {
  max-width: 100%;
  max-height: 300px;
  border-radius: 8px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}
</style>