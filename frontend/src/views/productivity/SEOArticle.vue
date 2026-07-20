<template>
  <div class="seo-article-view">
    <div class="input-section">
      <el-input v-model="keyword" placeholder="输入关键词..." />
      <div class="params-section">
        <div class="param-group">
          <span class="param-label">行业</span>
          <el-select v-model="industry" placeholder="选择行业">
            <el-option label="科技" value="tech" />
            <el-option label="金融" value="finance" />
            <el-option label="电商" value="ecommerce" />
            <el-option label="教育" value="education" />
            <el-option label="医疗" value="healthcare" />
            <el-option label="房地产" value="real-estate" />
          </el-select>
        </div>
        <div class="param-group">
          <span class="param-label">文章长度</span>
          <el-select v-model="length" placeholder="选择长度">
            <el-option label="短(500字)" value="short" />
            <el-option label="中(1000字)" value="medium" />
            <el-option label="长(2000字)" value="long" />
          </el-select>
        </div>
        <div class="param-group">
          <span class="param-label">风格</span>
          <el-select v-model="style" placeholder="选择风格">
            <el-option label="专业" value="professional" />
            <el-option label="轻松" value="casual" />
            <el-option label="学术" value="academic" />
            <el-option label="营销" value="marketing" />
          </el-select>
        </div>
      </div>
      <div class="actions-row">
        <el-button type="primary" :loading="isGenerating" @click="generateArticle">
          <Edit class="btn-icon" />
          生成文章
        </el-button>
        <el-button @click="optimizeSEO">
          <DataLine class="btn-icon" />
          优化SEO
        </el-button>
      </div>
    </div>

    <div class="result-section">
      <div v-if="generatedArticle" class="article-content">
        <div class="article-header">
          <h3 class="article-title">{{ generatedArticle.title }}</h3>
          <div class="article-meta">
            <span class="meta-item">关键词: {{ keyword }}</span>
            <span class="meta-item">行业: {{ getIndustryLabel(industry) }}</span>
            <span class="meta-item">字数: {{ generatedArticle.wordCount }}字</span>
          </div>
        </div>
        
        <div class="article-body">
          <div v-for="(section, index) in generatedArticle.sections" :key="index" class="section">
            <h4 class="section-title">{{ section.title }}</h4>
            <p class="section-content">{{ section.content }}</p>
          </div>
        </div>

        <div class="seo-analysis">
          <div class="analysis-header">
            <Search class="analysis-icon" />
            <span class="analysis-title">SEO分析</span>
          </div>
          <div class="analysis-metrics">
            <div class="metric-item">
              <span class="metric-value good">92</span>
              <span class="metric-label">SEO评分</span>
            </div>
            <div class="metric-item">
              <span class="metric-value good">{{ generatedArticle.keywordDensity }}</span>
              <span class="metric-label">关键词密度</span>
            </div>
            <div class="metric-item">
              <span class="metric-value">{{ generatedArticle.readability }}</span>
              <span class="metric-label">可读性</span>
            </div>
            <div class="metric-item">
              <span class="metric-value">{{ generatedArticle.backlinks }}</span>
              <span class="metric-label">建议外链</span>
            </div>
          </div>
        </div>

        <div class="article-actions">
          <el-button @click="exportWord">
            <Document class="btn-icon" />
            导出Word
          </el-button>
          <el-button @click="exportPDF">
            <Files class="btn-icon" />
            导出PDF
          </el-button>
        </div>
      </div>

      <div v-else class="empty-state">
        <Edit class="empty-icon" />
        <p class="empty-text">输入关键词并点击生成按钮</p>
        <p class="empty-hint">系统将自动生成SEO优化的文章</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Edit, DataLine, Search, Document, Files } from '@element-plus/icons-vue'

const keyword = ref('')
const industry = ref('tech')
const length = ref('medium')
const style = ref('professional')
const isGenerating = ref(false)
const generatedArticle = ref(null)

function getIndustryLabel(value) {
  const labels = {
    'tech': '科技',
    'finance': '金融',
    'ecommerce': '电商',
    'education': '教育',
    'healthcare': '医疗',
    'real-estate': '房地产'
  }
  return labels[value] || value
}

function generateArticle() {
  if (!keyword.value.trim()) return
  
  isGenerating.value = true
  
  setTimeout(() => {
    const wordCounts = { short: 500, medium: 1000, long: 2000 }
    const contentLength = wordCounts[length.value]
    
    generatedArticle.value = {
      title: `${keyword.value}：${getIndustryLabel(industry)}行业的全面指南`,
      wordCount: contentLength,
      keywordDensity: '2.3%',
      readability: '优秀',
      backlinks: 5,
      sections: [
        { title: `一、${keyword.value}是什么？`, content: `${keyword.value}是${getIndustryLabel(industry)}领域中非常重要的概念。它指的是...` },
        { title: `二、${keyword.value}的重要性`, content: `在当今${getIndustryLabel(industry)}行业中，${keyword.value}扮演着关键角色。企业和个人都需要了解...` },
        { title: `三、如何实现${keyword.value}？`, content: `实现${keyword.value}需要遵循以下步骤：首先...其次...最后...` },
        { title: `四、${keyword.value}的最佳实践`, content: `以下是一些关于${keyword.value}的最佳实践建议，帮助您在实际应用中取得更好的效果...` },
        { title: `五、总结`, content: `通过本文的介绍，相信您已经对${keyword.value}有了全面的了解。在${getIndustryLabel(industry)}行业中...` }
      ]
    }
    isGenerating.value = false
  }, 2000)
}

function optimizeSEO() {
  if (!generatedArticle.value) {
    alert('请先生成文章')
    return
  }
  alert('SEO优化完成')
}

function exportWord() {
  if (!generatedArticle.value) {
    alert('请先生成文章')
    return
  }
  alert('导出Word文件')
}

function exportPDF() {
  if (!generatedArticle.value) {
    alert('请先生成文章')
    return
  }
  alert('导出PDF文件')
}
</script>

<style scoped>
.seo-article-view {
  padding: 20px;
}

.input-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 25px;
  margin-bottom: 30px;
}

.input-section .el-input {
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

.result-section {
  min-height: 400px;
}

.article-content {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.article-header {
  padding: 25px;
  border-bottom: 1px solid var(--border-color);
}

.article-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 15px 0;
}

.article-meta {
  display: flex;
  gap: 20px;
}

.meta-item {
  font-size: 13px;
  color: var(--text-muted);
}

.article-body {
  padding: 25px;
}

.section {
  margin-bottom: 25px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 10px 0;
}

.section-content {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.8;
  margin: 0;
}

.seo-analysis {
  margin: 0 25px 25px;
  padding: 20px;
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
}

.analysis-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.analysis-icon {
  width: 20px;
  height: 20px;
  color: var(--accent-primary);
}

.analysis-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.analysis-metrics {
  display: flex;
  gap: 30px;
}

.metric-item {
  text-align: center;
}

.metric-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  display: block;
}

.metric-value.good {
  color: var(--accent-success);
}

.metric-label {
  font-size: 12px;
  color: var(--text-muted);
}

.article-actions {
  padding: 20px 25px;
  border-top: 1px solid var(--border-color);
  display: flex;
  gap: 10px;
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

@media (max-width: 768px) {
  .params-section {
    flex-direction: column;
  }
  .analysis-metrics {
    flex-direction: column;
    gap: 15px;
  }
}
</style>