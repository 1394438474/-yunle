<template>
  <div class="video-gen-view">
    <div class="input-section">
      <el-input v-model="prompt" placeholder="输入视频描述..." :rows="3" type="textarea" />
      <div class="params-section">
        <div class="param-group">
          <span class="param-label">风格</span>
          <el-select v-model="style" placeholder="选择风格">
            <el-option label="写实" value="realistic" />
            <el-option label="动漫" value="anime" />
            <el-option label="3D动画" value="3d" />
            <el-option label="赛博朋克" value="cyberpunk" />
            <el-option label="纪录片" value="documentary" />
          </el-select>
        </div>
        <div class="param-group">
          <span class="param-label">时长</span>
          <el-select v-model="duration" placeholder="选择时长">
            <el-option label="5秒" value="5" />
            <el-option label="10秒" value="10" />
            <el-option label="15秒" value="15" />
            <el-option label="30秒" value="30" />
            <el-option label="1分钟" value="60" />
          </el-select>
        </div>
        <div class="param-group">
          <span class="param-label">分辨率</span>
          <el-select v-model="resolution" placeholder="选择分辨率">
            <el-option label="720p" value="720p" />
            <el-option label="1080p" value="1080p" />
            <el-option label="4K" value="4k" />
          </el-select>
        </div>
      </div>
      <div class="actions-row">
        <el-button type="primary" :loading="isGenerating" @click="generateVideo">
          <MagicStick class="btn-icon" />
          生成视频
        </el-button>
        <el-button @click="batchGenerate">
          <CopyDocument class="btn-icon" />
          批量生成
        </el-button>
      </div>
    </div>

    <div class="results-section">
      <div class="results-grid">
        <div v-for="(video, index) in generatedVideos" :key="index" class="result-card">
          <div class="video-container" :class="{ loading: video.loading }">
            <div v-if="video.loading" class="loading-state">
              <Loading class="loading-icon" />
              <span class="loading-text">生成中...</span>
              <el-progress :percentage="video.progress" :stroke-width="4" />
            </div>
            <div v-else-if="video.thumbnail || video.url" class="video-preview">
              <img :src="video.thumbnail || video.url" :alt="video.prompt" class="video-cover" />
              <button class="play-btn" @click="playVideo(video)">
                <VideoPlay class="play-icon" />
              </button>
              <div class="video-overlay">
                <el-button size="small" icon="Download" @click="downloadVideo(video)" />
                <el-button size="small" icon="Refresh" @click="regenerateVideo(index)" />
              </div>
            </div>
            <div v-else class="video-preview">
              <VideoIcon class="preview-icon" />
            </div>
          </div>
          <div class="video-info">
            <span class="video-name">视频 {{ index + 1 }}</span>
            <span class="video-duration">{{ formatDuration(video.duration) }}</span>
          </div>
          <div class="result-actions">
            <el-button size="small" @click="downloadVideo(video)">
              <Download class="btn-icon" />
              下载
            </el-button>
            <el-button size="small" @click="regenerateVideo(index)">
              <Refresh class="btn-icon" />
              重新生成
            </el-button>
          </div>
        </div>
      </div>

      <div v-if="generatedVideos.length === 0" class="empty-state">
        <VideoIcon class="empty-icon" />
        <p class="empty-text">输入描述并点击生成按钮</p>
      </div>
    </div>

    <el-dialog v-model="showPlayer" title="视频播放" width="800px">
      <div class="video-player">
        <video :src="currentVideoUrl" controls class="player-video" />
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { MagicStick, CopyDocument, Download, Refresh, Loading, VideoCamera as VideoIcon, VideoPlay } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const prompt = ref('')
const style = ref('realistic')
const duration = ref('10')
const resolution = ref('1080p')
const isGenerating = ref(false)
const generatedVideos = ref([])
const showPlayer = ref(false)
const currentVideoUrl = ref('')

function formatDuration(dur) {
  if (!dur) return duration.value + '秒'
  const num = parseInt(dur)
  if (num >= 60) {
    return Math.floor(num / 60) + '分钟'
  }
  return num + '秒'
}

async function generateVideo() {
  if (!prompt.value.trim()) {
    ElMessage.warning('请输入视频描述')
    return
  }
  
  isGenerating.value = true
  generatedVideos.value = [{
    id: Date.now(),
    loading: true,
    progress: 0,
    url: '',
    thumbnail: '',
    prompt: prompt.value,
    style: style.value,
    duration: duration.value,
    resolution: resolution.value
  }]

  let progress = 0
  const progressInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 5
    if (progress >= 100) {
      progress = 100
      clearInterval(progressInterval)
    }
    generatedVideos.value[0].progress = progress
  }, 300)

  try {
    const response = await fetch('/api/design/video-generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: prompt.value,
        style: style.value,
        duration: parseInt(duration.value),
        resolution: resolution.value
      })
    })
    
    const result = await response.json()
    
    clearInterval(progressInterval)
    generatedVideos.value[0].progress = 100
    
    setTimeout(() => {
      if (result.video && (result.video.url || result.video.thumbnail)) {
        generatedVideos.value[0].loading = false
        generatedVideos.value[0].url = result.video.url
        generatedVideos.value[0].thumbnail = result.video.thumbnail
      } else {
        generatedVideos.value[0].loading = false
        ElMessage.error('视频生成失败')
      }
    }, 500)
  } catch (error) {
    console.error('生成视频失败:', error)
    clearInterval(progressInterval)
    generatedVideos.value[0].loading = false
    ElMessage.error('网络错误，生成失败')
  } finally {
    isGenerating.value = false
  }
}

function batchGenerate() {
  alert('批量生成功能')
}

function playVideo(video) {
  if (!video.url) return
  currentVideoUrl.value = video.url
  showPlayer.value = true
}

function downloadVideo(video) {
  if (!video.url) return
  const link = document.createElement('a')
  link.href = video.url
  link.download = `video_${Date.now()}.mp4`
  link.target = '_blank'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

async function regenerateVideo(index) {
  generatedVideos.value[index].loading = true
  generatedVideos.value[index].progress = 0
  
  let progress = 0
  const progressInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 5
    if (progress >= 100) {
      progress = 100
      clearInterval(progressInterval)
    }
    generatedVideos.value[index].progress = progress
  }, 300)

  try {
    const response = await fetch('/api/design/video-generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: prompt.value,
        style: style.value,
        duration: parseInt(duration.value),
        resolution: resolution.value
      })
    })
    
    const result = await response.json()
    
    clearInterval(progressInterval)
    generatedVideos.value[index].progress = 100
    
    setTimeout(() => {
      if (result.video && (result.video.url || result.video.thumbnail)) {
        generatedVideos.value[index].loading = false
        generatedVideos.value[index].url = result.video.url
        generatedVideos.value[index].thumbnail = result.video.thumbnail
      } else {
        generatedVideos.value[index].loading = false
        ElMessage.error('重新生成失败')
      }
    }, 500)
  } catch (error) {
    console.error('重新生成失败:', error)
    clearInterval(progressInterval)
    generatedVideos.value[index].loading = false
    ElMessage.error('网络错误')
  }
}
</script>

<style scoped>
.video-gen-view {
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
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.result-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.video-container {
  width: 100%;
  aspect-ratio: 16/9;
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(124, 58, 237, 0.1));
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.video-container.loading {
  background: var(--bg-secondary);
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  width: 80%;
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

.video-preview {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.video-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video-overlay {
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

.video-container:hover .video-overlay {
  opacity: 1;
}

.preview-icon {
  width: 64px;
  height: 64px;
  color: var(--accent-primary);
}

.play-btn {
  position: absolute;
  width: 50px;
  height: 50px;
  background: rgba(255, 255, 255, 0.2);
  border: 2px solid white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.play-btn:hover {
  background: rgba(0, 212, 255, 0.5);
  border-color: var(--accent-primary);
}

.play-icon {
  width: 20px;
  height: 20px;
  color: white;
  margin-left: 3px;
}

.video-info {
  padding: 12px 15px;
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid var(--border-color);
}

.video-name {
  font-size: 13px;
  color: var(--text-primary);
}

.video-duration {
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

.video-player {
  background: #000;
  border-radius: 8px;
  overflow: hidden;
}

.player-video {
  width: 100%;
  height: 450px;
}

@media (max-width: 1024px) {
  .results-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .params-section {
    flex-direction: column;
  }
  .results-grid {
    grid-template-columns: 1fr;
  }
}
</style>