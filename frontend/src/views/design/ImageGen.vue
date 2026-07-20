<template>
  <div class="image-gen-view">
    <div class="input-section">
      <el-input v-model="prompt" placeholder="输入图像描述..." :rows="3" type="textarea" />
      <div class="params-section">
        <div class="param-group">
          <span class="param-label">风格</span>
          <el-select v-model="style" placeholder="选择风格">
            <el-option label="写实" value="realistic" />
            <el-option label="动漫" value="anime" />
            <el-option label="水彩" value="watercolor" />
            <el-option label="油画" value="oil" />
            <el-option label="赛博朋克" value="cyberpunk" />
            <el-option label="极简" value="minimalist" />
          </el-select>
        </div>
        <div class="param-group">
          <span class="param-label">尺寸</span>
          <el-select v-model="size" placeholder="选择尺寸">
            <el-option label="正方形 512x512" value="512x512" />
            <el-option label="横版 1024x576" value="1024x576" />
            <el-option label="竖版 576x1024" value="576x1024" />
            <el-option label="高清 1024x1024" value="1024x1024" />
          </el-select>
        </div>
        <div class="param-group">
          <span class="param-label">数量</span>
          <el-input-number v-model="count" :min="1" :max="10" />
        </div>
      </div>
      <div class="actions-row">
        <el-button type="primary" :loading="isGenerating" @click="generateImage">
          <MagicStick class="btn-icon" />
          生成图像
        </el-button>
        <el-button @click="batchGenerate">
          <CopyDocument class="btn-icon" />
          批量生成
        </el-button>
      </div>
    </div>

    <div class="results-section">
      <div class="results-grid">
        <div v-for="(image, index) in generatedImages" :key="index" class="result-card">
          <div class="image-container" :class="{ loading: image.loading }">
            <div v-if="image.loading" class="loading-state">
              <Loading class="loading-icon" />
              <span class="loading-text">生成中...</span>
            </div>
            <div v-else-if="image.url" class="image-preview">
              <img :src="image.url" :alt="image.prompt" class="generated-image" />
              <div class="image-overlay">
                <el-button size="small" icon="Download" @click="downloadImage(image)" />
                <el-button size="small" icon="Refresh" @click="regenerateImage(index)" />
              </div>
            </div>
            <div v-else class="image-preview">
              <component :is="ImageIcon" class="preview-icon" />
            </div>
          </div>
          <div class="result-info">
            <span class="image-name">图像 {{ index + 1 }}</span>
            <span class="image-size">{{ size }}</span>
          </div>
          <div class="result-actions">
            <el-button size="small" @click="downloadImage(image)">
              <Download class="btn-icon" />
              下载
            </el-button>
            <el-button size="small" @click="regenerateImage(index)">
              <Refresh class="btn-icon" />
              重新生成
            </el-button>
          </div>
        </div>
      </div>

      <div v-if="generatedImages.length === 0" class="empty-state">
        <ImageIcon class="empty-icon" />
        <p class="empty-text">输入描述并点击生成按钮</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { MagicStick, CopyDocument, Download, Refresh, Loading, Picture as ImageIcon } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const prompt = ref('')
const style = ref('realistic')
const size = ref('512x512')
const count = ref(1)
const isGenerating = ref(false)
const generatedImages = ref([])

async function generateImage() {
  if (!prompt.value.trim()) {
    ElMessage.warning('请输入图像描述')
    return
  }
  
  isGenerating.value = true
  generatedImages.value = Array.from({ length: count.value }, (_, i) => ({
    id: Date.now() + i,
    loading: true,
    url: '',
    prompt: prompt.value,
    style: style.value,
    size: size.value
  }))

  try {
    const response = await fetch('/api/design/image-generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: prompt.value,
        style: style.value,
        size: size.value,
        count: count.value
      })
    })
    
    const result = await response.json()
    
    if (result.images && result.images.length > 0) {
      result.images.forEach((img, i) => {
        if (generatedImages.value[i]) {
          generatedImages.value[i].loading = false
          generatedImages.value[i].url = img.url
        }
      })
    } else {
      generatedImages.value.forEach(img => {
        img.loading = false
      })
      ElMessage.error('图像生成失败')
    }
  } catch (error) {
    console.error('生成图像失败:', error)
    generatedImages.value.forEach(img => {
      img.loading = false
    })
    ElMessage.error('网络错误，生成失败')
  } finally {
    isGenerating.value = false
  }
}

function batchGenerate() {
  alert('批量生成功能')
}

function downloadImage(image) {
  if (!image.url) return
  const link = document.createElement('a')
  link.href = image.url
  link.download = `image_${Date.now()}.png`
  link.target = '_blank'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

async function regenerateImage(index) {
  generatedImages.value[index].loading = true
  
  try {
    const response = await fetch('/api/design/image-generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: prompt.value,
        style: style.value,
        size: size.value,
        count: 1
      })
    })
    
    const result = await response.json()
    
    if (result.images && result.images.length > 0) {
      generatedImages.value[index].loading = false
      generatedImages.value[index].url = result.images[0].url
    } else {
      generatedImages.value[index].loading = false
      ElMessage.error('重新生成失败')
    }
  } catch (error) {
    console.error('重新生成失败:', error)
    generatedImages.value[index].loading = false
    ElMessage.error('网络错误')
  }
}
</script>

<style scoped>
.image-gen-view {
  padding: 20px;
}

.input-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 25px;
  margin-bottom: 30px;
}

.input-section .el-textarea {
  margin-bottom: 20px;
}

.params-section {
  display: flex;
  gap: 30px;
  margin-bottom: 20px;
}

.param-group {
  flex: 1;
}

.param-label {
  font-size: 12px;
  color: var(--text-muted);
  display: block;
  margin-bottom: 10px;
}

.actions-row {
  display: flex;
  gap: 10px;
}

.btn-icon {
  margin-right: 5px;
}

.results-section {
  min-height: 400px;
}

.results-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.result-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.image-container {
  width: 100%;
  aspect-ratio: 1;
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(124, 58, 237, 0.1));
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.image-container.loading {
  background: var(--bg-secondary);
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.loading-icon {
  width: 32px;
  height: 32px;
  color: var(--accent-primary);
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.loading-text {
  font-size: 13px;
  color: var(--text-muted);
}

.image-preview {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.generated-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.image-container:hover .image-overlay {
  opacity: 1;
}

.preview-icon {
  width: 64px;
  height: 64px;
  color: var(--accent-primary);
}

.result-info {
  padding: 12px 15px;
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid var(--border-color);
}

.image-name {
  font-size: 13px;
  color: var(--text-primary);
}

.image-size {
  font-size: 12px;
  color: var(--text-muted);
}

.result-actions {
  padding: 15px;
  display: flex;
  gap: 10px;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
}

.empty-icon {
  width: 80px;
  height: 80px;
  color: var(--text-muted);
  margin-bottom: 20px;
}

.empty-text {
  font-size: 16px;
  color: var(--text-secondary);
}

@media (max-width: 1024px) {
  .results-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .params-section {
    flex-direction: column;
  }
  .results-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>