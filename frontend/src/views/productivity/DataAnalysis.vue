<template>
  <div class="data-analysis-view">
    <div class="input-section">
      <div class="upload-area" @click="triggerUpload" @dragover.prevent @drop.prevent="handleDrop">
        <Upload class="upload-icon" />
        <p class="upload-text">点击或拖拽文件到此处上传</p>
        <p class="upload-hint">支持 CSV, Excel, JSON 格式</p>
        <input ref="fileInput" type="file" accept=".csv,.xlsx,.xls,.json" class="file-input" @change="handleFileSelect" />
      </div>

      <div v-if="selectedFile" class="file-info">
        <Files class="file-icon" />
        <span class="file-name">{{ selectedFile.name }}</span>
        <span class="file-size">{{ formatSize(selectedFile.size) }}</span>
        <el-button size="small" type="danger" @click="clearFile">
          <Close class="btn-icon" />
          清除
        </el-button>
      </div>

      <div class="params-section">
        <div class="param-group">
          <span class="param-label">分析类型</span>
          <el-select v-model="analysisType" placeholder="选择分析类型">
            <el-option label="描述性统计" value="descriptive" />
            <el-option label="相关性分析" value="correlation" />
            <el-option label="趋势分析" value="trend" />
            <el-option label="聚类分析" value="cluster" />
          </el-select>
        </div>
        <div class="param-group">
          <span class="param-label">图表类型</span>
          <el-select v-model="chartType" placeholder="选择图表">
            <el-option label="折线图" value="line" />
            <el-option label="柱状图" value="bar" />
            <el-option label="饼图" value="pie" />
            <el-option label="散点图" value="scatter" />
          </el-select>
        </div>
      </div>

      <div class="actions-row">
        <el-button type="primary" :loading="isAnalyzing" @click="startAnalysis">
          <PieChart class="btn-icon" />
          开始分析
        </el-button>
        <el-button @click="generateReport">
          <Files class="btn-icon" />
          生成报告
        </el-button>
        <el-button @click="exportPDF">
          <Download class="btn-icon" />
          导出PDF
        </el-button>
      </div>
    </div>

    <div class="result-section">
      <div v-if="analysisResult" class="analysis-content">
        <div class="charts-section">
          <div class="chart-card">
            <div class="chart-header">
              <PieChart class="chart-icon" />
              <span class="chart-title">数据可视化</span>
            </div>
            <div class="chart-container">
              <div class="chart-preview">
                <component :is="chartComponent" />
              </div>
            </div>
          </div>
        </div>

        <div class="stats-section">
          <div class="stats-grid">
            <div class="stat-card">
              <span class="stat-value">{{ analysisResult.stats.total }}</span>
              <span class="stat-label">数据总数</span>
            </div>
            <div class="stat-card">
              <span class="stat-value">{{ analysisResult.stats.avg }}</span>
              <span class="stat-label">平均值</span>
            </div>
            <div class="stat-card">
              <span class="stat-value">{{ analysisResult.stats.max }}</span>
              <span class="stat-label">最大值</span>
            </div>
            <div class="stat-card">
              <span class="stat-value">{{ analysisResult.stats.min }}</span>
              <span class="stat-label">最小值</span>
            </div>
            <div class="stat-card">
              <span class="stat-value">{{ analysisResult.stats.std }}</span>
              <span class="stat-label">标准差</span>
            </div>
            <div class="stat-card">
              <span class="stat-value">{{ analysisResult.stats.median }}</span>
              <span class="stat-label">中位数</span>
            </div>
          </div>
        </div>

        <div class="summary-section">
          <div class="summary-header">
            <Files class="summary-icon" />
            <span class="summary-title">分析报告</span>
          </div>
          <div class="summary-content">
            <p>{{ analysisResult.summary }}</p>
          </div>
        </div>
      </div>

      <div v-else class="empty-state">
        <PieChart class="empty-icon" />
        <p class="empty-text">上传数据文件并点击分析按钮</p>
        <p class="empty-hint">系统将自动分析数据并生成可视化图表</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, defineComponent } from 'vue'
import { Upload, Files, Close, PieChart, Download } from '@element-plus/icons-vue'

const fileInput = ref(null)
const selectedFile = ref(null)
const analysisType = ref('descriptive')
const chartType = ref('line')
const isAnalyzing = ref(false)
const analysisResult = ref(null)

const chartComponent = defineComponent({
  template: `
    <div class="mini-chart">
      <svg viewBox="0 0 400 200" class="chart-svg">
        <defs>
          <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style="stop-color:var(--accent-primary);stop-opacity:0.5" />
            <stop offset="100%" style="stop-color:var(--accent-primary);stop-opacity:0" />
          </linearGradient>
        </defs>
        <path d="M 20 180 Q 60 140 100 160 T 180 120 T 260 140 T 340 100 T 380 80" fill="none" stroke="var(--accent-primary)" stroke-width="3" />
        <path d="M 20 180 Q 60 140 100 160 T 180 120 T 260 140 T 340 100 T 380 80 L 380 200 L 20 200 Z" fill="url(#chartGradient)" />
        <circle cx="20" cy="180" r="4" fill="var(--accent-primary)" />
        <circle cx="100" cy="160" r="4" fill="var(--accent-primary)" />
        <circle cx="180" cy="120" r="4" fill="var(--accent-primary)" />
        <circle cx="260" cy="140" r="4" fill="var(--accent-primary)" />
        <circle cx="340" cy="100" r="4" fill="var(--accent-primary)" />
        <circle cx="380" cy="80" r="4" fill="var(--accent-primary)" />
        <line x1="20" y1="180" x2="380" y2="180" stroke="var(--border-color)" stroke-width="1" stroke-dasharray="4" />
        <line x1="20" y1="40" x2="20" y2="180" stroke="var(--border-color)" stroke-width="1" stroke-dasharray="4" />
      </svg>
      <div class="chart-labels">
        <span>1月</span>
        <span>2月</span>
        <span>3月</span>
        <span>4月</span>
        <span>5月</span>
        <span>6月</span>
      </div>
    </div>
  `
})

function triggerUpload() {
  fileInput.value.click()
}

function handleFileSelect(e) {
  const file = e.target.files[0]
  if (file) {
    selectedFile.value = file
  }
}

function handleDrop(e) {
  const file = e.dataTransfer.files[0]
  if (file) {
    selectedFile.value = file
  }
}

function clearFile() {
  selectedFile.value = null
  fileInput.value.value = ''
}

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
}

function startAnalysis() {
  if (!selectedFile.value) {
    alert('请先上传文件')
    return
  }
  
  isAnalyzing.value = true
  
  setTimeout(() => {
    analysisResult.value = {
      stats: {
        total: 1256,
        avg: '45.23',
        max: '98.76',
        min: '12.34',
        std: '15.67',
        median: '42.15'
      },
      summary: '数据分析完成！本次分析共处理了1256条数据记录。数据整体呈现上升趋势，平均值为45.23，标准差为15.67，表明数据分布相对分散。最大值为98.76，最小值为12.34，中位数为42.15。建议关注数据异常值，并进一步进行相关性分析以发现潜在关联。'
    }
    isAnalyzing.value = false
  }, 2000)
}

function generateReport() {
  if (!analysisResult.value) {
    alert('请先进行分析')
    return
  }
  alert('分析报告已生成')
}

function exportPDF() {
  if (!analysisResult.value) {
    alert('请先进行分析')
    return
  }
  alert('导出PDF文件')
}
</script>

<style scoped>
.data-analysis-view {
  padding: 20px;
}

.input-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 25px;
  margin-bottom: 30px;
}

.upload-area {
  border: 2px dashed var(--border-color);
  border-radius: var(--radius-md);
  padding: 40px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.upload-area:hover {
  border-color: var(--accent-primary);
  background: rgba(0, 212, 255, 0.05);
}

.upload-icon {
  width: 48px;
  height: 48px;
  color: var(--accent-primary);
  margin-bottom: 15px;
}

.upload-text {
  font-size: 16px;
  color: var(--text-primary);
  margin: 0 0 8px 0;
}

.upload-hint {
  font-size: 13px;
  color: var(--text-muted);
  margin: 0;
}

.file-input {
  display: none;
}

.file-info {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-top: 20px;
  padding: 15px;
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
}

.file-icon {
  width: 24px;
  height: 24px;
  color: var(--accent-primary);
}

.file-name {
  font-size: 14px;
  color: var(--text-primary);
}

.file-size {
  font-size: 13px;
  color: var(--text-muted);
}

.btn-icon {
  margin-right: 5px;
}

.params-section {
  display: flex;
  gap: 30px;
  margin-top: 25px;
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
  margin-top: 25px;
}

.result-section {
  min-height: 500px;
}

.analysis-content {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.charts-section {
  padding: 25px;
  border-bottom: 1px solid var(--border-color);
}

.chart-card {
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  padding: 20px;
}

.chart-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.chart-icon {
  width: 20px;
  height: 20px;
  color: var(--accent-primary);
}

.chart-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.chart-container {
  height: 300px;
}

.chart-preview {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mini-chart {
  width: 100%;
  max-width: 600px;
}

.chart-svg {
  width: 100%;
  height: 200px;
}

.chart-labels {
  display: flex;
  justify-content: space-between;
  padding: 0 20px;
  margin-top: 10px;
}

.chart-labels span {
  font-size: 12px;
  color: var(--text-muted);
}

.stats-section {
  padding: 25px;
  border-bottom: 1px solid var(--border-color);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 15px;
}

.stat-card {
  text-align: center;
  padding: 20px;
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--accent-primary);
  display: block;
}

.stat-label {
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 5px;
}

.summary-section {
  padding: 25px;
}

.summary-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.summary-icon {
  width: 20px;
  height: 20px;
  color: var(--accent-primary);
}

.summary-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.summary-content {
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  padding: 20px;
}

.summary-content p {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.8;
  margin: 0;
}

.empty-state {
  text-align: center;
  padding: 100px 20px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
}

.empty-icon {
  width: 80px;
  height: 80px;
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
  .stats-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .params-section {
    flex-direction: column;
  }
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>