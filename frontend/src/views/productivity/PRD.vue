<template>
  <div class="prd-view">
    <div class="input-section">
      <div class="form-row">
        <div class="form-group">
          <span class="form-label">产品名称</span>
          <el-input v-model="prdForm.productName" placeholder="输入产品名称" />
        </div>
        <div class="form-group">
          <span class="form-label">版本</span>
          <el-input v-model="prdForm.version" placeholder="输入版本号" />
        </div>
      </div>
      
      <div class="form-group">
        <span class="form-label">目标用户</span>
        <el-input v-model="prdForm.targetUsers" placeholder="描述目标用户群体" :rows="2" type="textarea" />
      </div>
      
      <div class="form-group">
        <span class="form-label">功能需求</span>
        <el-input v-model="prdForm.functionalRequirements" placeholder="描述产品的核心功能" :rows="4" type="textarea" />
      </div>
      
      <div class="form-group">
        <span class="form-label">非功能需求</span>
        <el-input v-model="prdForm.nonFunctionalRequirements" placeholder="描述性能、安全、可用性等要求" :rows="3" type="textarea" />
      </div>

      <div class="actions-row">
        <el-button type="primary" :loading="isGenerating" @click="generatePRD">
          <Files class="btn-icon" />
          生成PRD
        </el-button>
        <el-button @click="exportPDF">
          <Download class="btn-icon" />
          导出PDF
        </el-button>
        <el-button @click="customizeStyle">
          <Brush class="btn-icon" />
          自定义样式
        </el-button>
      </div>
    </div>

    <div class="result-section">
      <div v-if="generatedPRD" class="prd-content">
        <div class="prd-header">
          <h2 class="prd-title">{{ generatedPRD.productName }}</h2>
          <span class="prd-version">v{{ generatedPRD.version }}</span>
        </div>

        <div class="prd-body">
          <div class="prd-section">
            <div class="section-header">
              <Files class="section-icon" />
              <h3 class="section-title">1. 产品概述</h3>
            </div>
            <p class="section-content">{{ generatedPRD.overview }}</p>
          </div>

          <div class="prd-section">
            <div class="section-header">
              <Avatar class="section-icon" />
              <h3 class="section-title">2. 目标用户</h3>
            </div>
            <ul class="section-list">
              <li v-for="(user, index) in generatedPRD.targetUsers" :key="index">{{ user }}</li>
            </ul>
          </div>

          <div class="prd-section">
            <div class="section-header">
              <List class="section-icon" />
              <h3 class="section-title">3. 功能需求</h3>
            </div>
            <div class="feature-list">
              <div v-for="(feature, index) in generatedPRD.features" :key="index" class="feature-item">
                <span class="feature-number">{{ index + 1 }}</span>
                <div class="feature-content">
                  <h4 class="feature-title">{{ feature.name }}</h4>
                  <p class="feature-description">{{ feature.description }}</p>
                  <div class="feature-acceptance">
                    <span class="acceptance-label">验收标准:</span>
                    <span class="acceptance-value">{{ feature.acceptance }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="prd-section">
            <div class="section-header">
              <Setting class="section-icon" />
              <h3 class="section-title">4. 非功能需求</h3>
            </div>
            <div class="non-feature-grid">
              <div class="non-feature-item">
                <span class="non-feature-label">性能要求</span>
                <span class="non-feature-value">{{ generatedPRD.performance }}</span>
              </div>
              <div class="non-feature-item">
                <span class="non-feature-label">安全性</span>
                <span class="non-feature-value">{{ generatedPRD.security }}</span>
              </div>
              <div class="non-feature-item">
                <span class="non-feature-label">可用性</span>
                <span class="non-feature-value">{{ generatedPRD.availability }}</span>
              </div>
              <div class="non-feature-item">
                <span class="non-feature-label">兼容性</span>
                <span class="non-feature-value">{{ generatedPRD.compatibility }}</span>
              </div>
            </div>
          </div>

          <div class="prd-section">
            <div class="section-header">
              <Calendar class="section-icon" />
              <h3 class="section-title">5. 项目计划</h3>
            </div>
            <div class="timeline">
              <div v-for="(milestone, index) in generatedPRD.milestones" :key="index" class="timeline-item">
                <span class="timeline-dot"></span>
                <div class="timeline-content">
                  <span class="timeline-title">{{ milestone.name }}</span>
                  <span class="timeline-date">{{ milestone.date }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="empty-state">
        <Files class="empty-icon" />
        <p class="empty-text">填写产品信息并点击生成按钮</p>
        <p class="empty-hint">系统将自动生成完整的PRD文档</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Files, Download, Brush, Avatar, List, Setting, Calendar } from '@element-plus/icons-vue'

const isGenerating = ref(false)

const prdForm = ref({
  productName: '',
  version: '1.0',
  targetUsers: '',
  functionalRequirements: '',
  nonFunctionalRequirements: ''
})

const generatedPRD = ref(null)

function generatePRD() {
  if (!prdForm.value.productName) return
  
  isGenerating.value = true
  
  setTimeout(() => {
    generatedPRD.value = {
      productName: prdForm.value.productName,
      version: prdForm.value.version,
      overview: `${prdForm.value.productName}是一款面向${prdForm.value.targetUsers || '目标用户'}的创新产品。它旨在解决用户在日常使用中遇到的核心问题，提供便捷、高效的解决方案。`,
      targetUsers: prdForm.value.targetUsers ? prdForm.value.targetUsers.split('\n').filter(t => t.trim()) : ['普通用户', '企业用户', '管理员'],
      features: [
        { name: '核心功能一', description: '实现用户最核心的使用场景，提供基础服务能力。', acceptance: '功能完整可用，无明显Bug' },
        { name: '核心功能二', description: '增强用户体验，提供便捷的操作方式。', acceptance: '响应速度<200ms，操作流畅' },
        { name: '核心功能三', description: '数据管理与分析，帮助用户更好地了解业务。', acceptance: '数据准确，报表清晰' },
        { name: '核心功能四', description: '用户管理与权限控制，保障系统安全。', acceptance: '权限控制有效，数据隔离' }
      ],
      performance: '系统响应时间<200ms，支持1000+并发用户',
      security: '数据加密传输，用户认证授权，定期安全审计',
      availability: '系统可用性99.9%，支持故障自动切换',
      compatibility: '支持主流浏览器和移动设备，多平台适配',
      milestones: [
        { name: '需求评审完成', date: '第1周' },
        { name: '设计稿交付', date: '第2-3周' },
        { name: '开发完成', date: '第4-6周' },
        { name: '测试通过', date: '第7周' },
        { name: '正式上线', date: '第8周' }
      ]
    }
    isGenerating.value = false
  }, 2500)
}

function exportPDF() {
  if (!generatedPRD.value) {
    alert('请先生成PRD文档')
    return
  }
  alert('导出PDF文件')
}

function customizeStyle() {
  alert('自定义样式功能')
}
</script>

<style scoped>
.prd-view {
  padding: 20px;
}

.input-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 25px;
  margin-bottom: 30px;
}

.form-row {
  display: flex;
  gap: 30px;
  margin-bottom: 20px;
}

.form-group {
  flex: 1;
}

.form-label {
  font-size: 12px;
  color: var(--text-muted);
  display: block;
  margin-bottom: 10px;
}

.actions-row {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.btn-icon {
  margin-right: 5px;
}

.result-section {
  min-height: 500px;
}

.prd-content {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.prd-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30px;
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(124, 58, 237, 0.1));
  border-bottom: 1px solid var(--border-color);
}

.prd-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.prd-version {
  padding: 8px 16px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  font-size: 13px;
  color: var(--text-muted);
}

.prd-body {
  padding: 30px;
}

.prd-section {
  margin-bottom: 35px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.section-icon {
  width: 22px;
  height: 22px;
  color: var(--accent-primary);
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.section-content {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.8;
  margin: 0;
  padding-left: 32px;
}

.section-list {
  margin: 0;
  padding-left: 52px;
}

.section-list li {
  font-size: 14px;
  color: var(--text-secondary);
  padding: 5px 0;
}

.feature-list {
  padding-left: 32px;
}

.feature-item {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
  padding: 15px;
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
}

.feature-number {
  width: 28px;
  height: 28px;
  background: var(--accent-primary);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
  flex-shrink: 0;
}

.feature-content {
  flex: 1;
}

.feature-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 8px 0;
}

.feature-description {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 0 0 10px 0;
}

.feature-acceptance {
  font-size: 12px;
}

.acceptance-label {
  color: var(--text-muted);
}

.acceptance-value {
  color: var(--accent-success);
}

.non-feature-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  padding-left: 32px;
}

.non-feature-item {
  padding: 15px;
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
}

.non-feature-label {
  font-size: 12px;
  color: var(--text-muted);
  display: block;
  margin-bottom: 5px;
}

.non-feature-value {
  font-size: 13px;
  color: var(--text-primary);
}

.timeline {
  padding-left: 32px;
}

.timeline-item {
  display: flex;
  gap: 15px;
  margin-bottom: 15px;
}

.timeline-dot {
  width: 12px;
  height: 12px;
  background: var(--accent-primary);
  border-radius: 50%;
  margin-top: 5px;
  flex-shrink: 0;
}

.timeline-content {
  display: flex;
  gap: 20px;
}

.timeline-title {
  font-size: 14px;
  color: var(--text-primary);
}

.timeline-date {
  font-size: 13px;
  color: var(--text-muted);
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
  .form-row {
    flex-direction: column;
  }
  .non-feature-grid {
    grid-template-columns: 1fr;
  }
}
</style>