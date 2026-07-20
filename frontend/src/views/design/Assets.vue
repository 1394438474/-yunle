<template>
  <div class="assets-view">
    <div class="filters-section">
      <div class="filter-row">
        <div class="filter-group">
          <span class="filter-label">分类</span>
          <div class="filter-buttons">
            <button v-for="cat in categories" :key="cat.value" class="filter-btn" :class="{ active: selectedCategory === cat.value }" @click="selectedCategory = cat.value">
              <component :is="cat.icon" class="btn-icon" />
              {{ cat.label }}
            </button>
          </div>
        </div>
        <div class="filter-group">
          <span class="filter-label">标签</span>
          <div class="tag-list">
            <span v-for="tag in tags" :key="tag" class="tag-item" :class="{ active: selectedTags.includes(tag) }" @click="toggleTag(tag)">{{ tag }}</span>
          </div>
        </div>
      </div>
      <div class="search-row">
        <el-input v-model="searchQuery" placeholder="搜索资产..." clearable />
      </div>
    </div>

    <div class="assets-grid">
      <div v-for="asset in filteredAssets" :key="asset.id" class="asset-card">
        <div class="asset-preview">
          <component :is="getAssetIcon(asset.type)" class="preview-icon" />
          <div class="asset-overlay">
            <button class="overlay-btn" @click="viewAsset(asset)">
              <ZoomIn class="btn-icon" />
            </button>
            <button class="overlay-btn" @click="downloadAsset(asset)">
              <Download class="btn-icon" />
            </button>
            <button class="overlay-btn" @click="addToProject(asset)">
              <Plus class="btn-icon" />
            </button>
          </div>
        </div>
        <div class="asset-info">
          <span class="asset-name">{{ asset.name }}</span>
          <div class="asset-tags">
            <span v-for="tag in asset.tags.slice(0, 2)" :key="tag" class="mini-tag">{{ tag }}</span>
          </div>
        </div>
      </div>
    </div>

    <div v-if="filteredAssets.length === 0" class="empty-state">
      <ImageIcon class="empty-icon" />
      <p class="empty-text">暂无资产</p>
      <p class="empty-hint">尝试调整筛选条件</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Picture as ImageIcon, VideoCamera as Video, Microphone as Music, Grid, ZoomIn, Download, Plus, Close } from '@element-plus/icons-vue'

const categories = [
  { value: 'all', label: '全部', icon: Grid },
  { value: 'images', label: '图片', icon: ImageIcon },
  { value: 'videos', label: '视频', icon: Video },
  { value: 'audio', label: '音频', icon: Music },
  { value: 'templates', label: '模板', icon: Grid }
]

const tags = ['UI设计', '图标', '插画', '背景', 'banner', '海报', 'Logo', '3D']
const selectedCategory = ref('all')
const selectedTags = ref([])
const searchQuery = ref('')

const assets = ref([
  { id: 1, name: '科技风格背景', type: 'images', tags: ['背景', '科技'] },
  { id: 2, name: 'UI图标集', type: 'images', tags: ['图标', 'UI设计'] },
  { id: 3, name: '产品展示视频', type: 'videos', tags: ['视频', '产品'] },
  { id: 4, name: '背景音乐', type: 'audio', tags: ['音频', '背景'] },
  { id: 5, name: '海报模板', type: 'templates', tags: ['模板', '海报'] },
  { id: 6, name: 'Logo设计稿', type: 'images', tags: ['Logo', '设计'] },
  { id: 7, name: '动画素材', type: 'videos', tags: ['视频', '动画'] },
  { id: 8, name: '音效合集', type: 'audio', tags: ['音频', '音效'] },
  { id: 9, name: 'Banner模板', type: 'templates', tags: ['模板', 'banner'] },
  { id: 10, name: '插画素材', type: 'images', tags: ['插画', '素材'] },
  { id: 11, name: '3D模型', type: 'images', tags: ['3D', '模型'] },
  { id: 12, name: 'PPT模板', type: 'templates', tags: ['模板', 'PPT'] }
])

const filteredAssets = computed(() => {
  let result = assets.value
  
  if (selectedCategory.value !== 'all') {
    result = result.filter(a => a.type === selectedCategory.value)
  }
  
  if (selectedTags.value.length > 0) {
    result = result.filter(a => selectedTags.value.some(tag => a.tags.includes(tag)))
  }
  
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(a => a.name.toLowerCase().includes(query))
  }
  
  return result
})

function getAssetIcon(type) {
  const icons = {
    images: ImageIcon,
    videos: Video,
    audio: Music,
    templates: Grid
  }
  return icons[type] || ImageIcon
}

function toggleTag(tag) {
  const index = selectedTags.value.indexOf(tag)
  if (index === -1) {
    selectedTags.value.push(tag)
  } else {
    selectedTags.value.splice(index, 1)
  }
}

function viewAsset(asset) {
  alert(`查看资产: ${asset.name}`)
}

function downloadAsset(asset) {
  alert(`下载资产: ${asset.name}`)
}

function addToProject(asset) {
  alert(`添加到项目: ${asset.name}`)
}
</script>

<style scoped>
.assets-view {
  padding: 20px;
}

.filters-section {
  margin-bottom: 20px;
}

.filter-row {
  display: flex;
  gap: 30px;
  margin-bottom: 15px;
}

.filter-group {
  flex: 1;
}

.filter-label {
  font-size: 12px;
  color: var(--text-muted);
  display: block;
  margin-bottom: 10px;
}

.filter-buttons {
  display: flex;
  gap: 10px;
}

.filter-btn {
  padding: 10px 15px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
}

.filter-btn:hover {
  border-color: var(--accent-primary);
}

.filter-btn.active {
  background: rgba(0, 212, 255, 0.1);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.btn-icon {
  width: 16px;
  height: 16px;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag-item {
  padding: 5px 12px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 15px;
  color: var(--text-secondary);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tag-item:hover {
  border-color: var(--accent-secondary);
}

.tag-item.active {
  background: rgba(124, 58, 237, 0.2);
  border-color: var(--accent-secondary);
  color: var(--accent-secondary);
}

.search-row {
  max-width: 400px;
}

.assets-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

.asset-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: all 0.3s ease;
}

.asset-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}

.asset-preview {
  position: relative;
  width: 100%;
  aspect-ratio: 16/10;
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(124, 58, 237, 0.1));
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.preview-icon {
  width: 48px;
  height: 48px;
  color: var(--accent-primary);
}

.asset-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.asset-card:hover .asset-overlay {
  opacity: 1;
}

.overlay-btn {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.overlay-btn:hover {
  background: var(--accent-primary);
  border-color: var(--accent-primary);
}

.overlay-btn .btn-icon {
  color: white;
}

.asset-info {
  padding: 12px;
}

.asset-name {
  font-size: 13px;
  color: var(--text-primary);
  display: block;
  margin-bottom: 8px;
}

.asset-tags {
  display: flex;
  gap: 5px;
}

.mini-tag {
  padding: 2px 8px;
  background: rgba(124, 58, 237, 0.15);
  color: var(--accent-secondary);
  font-size: 10px;
  border-radius: 8px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-icon {
  width: 64px;
  height: 64px;
  color: var(--text-muted);
  margin-bottom: 20px;
}

.empty-text {
  font-size: 18px;
  color: var(--text-primary);
  margin-bottom: 10px;
}

.empty-hint {
  font-size: 14px;
  color: var(--text-muted);
}

@media (max-width: 1024px) {
  .assets-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .filter-row {
    flex-direction: column;
  }
  .assets-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>