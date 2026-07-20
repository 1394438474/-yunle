<template>
  <div class="architecture-view">
    <div class="input-section">
      <el-input v-model="requirement" placeholder="输入系统需求..." :rows="3" type="textarea" />
      <div class="params-section">
        <div class="param-group">
          <span class="param-label">架构模式</span>
          <el-select v-model="pattern" placeholder="选择架构模式">
            <el-option label="微服务架构" value="microservices" />
            <el-option label="单体架构" value="monolith" />
            <el-option label="事件驱动架构" value="event-driven" />
            <el-option label="分层架构" value="layered" />
            <el-option label="云原生架构" value="cloud-native" />
          </el-select>
        </div>
        <div class="param-group">
          <span class="param-label">技术栈</span>
          <el-select v-model="techStack" placeholder="选择技术栈">
            <el-option label="Java/Spring Boot" value="java" />
            <el-option label="Python/FastAPI" value="python" />
            <el-option label="Node.js/Express" value="node" />
            <el-option label="Go/Gin" value="go" />
            <el-option label="混合技术栈" value="hybrid" />
          </el-select>
        </div>
      </div>
      <div class="actions-row">
        <el-button type="primary" :loading="isGenerating" @click="generateArchitecture">
          <Grid class="btn-icon" />
          生成架构图
        </el-button>
        <el-button @click="generateDoc">
          <Files class="btn-icon" />
          生成文档
        </el-button>
        <el-button @click="exportToVisio">
          <Download class="btn-icon" />
          导出Visio
        </el-button>
      </div>
    </div>

    <div class="result-section">
      <div v-if="generatedArchitecture" class="architecture-content">
        <div class="arch-header">
          <span class="arch-title">系统架构图</span>
          <button class="customize-btn" @click="customizeArch">
            <Setting class="btn-icon" />
            自定义样式
          </button>
        </div>
        
        <div class="arch-diagram">
          <div class="diagram-container">
            <div class="layer layer-presentation">
              <div class="layer-title">表现层</div>
              <div class="component-group">
                <div class="component">Web前端</div>
                <div class="component">移动端</div>
                <div class="component">API网关</div>
              </div>
            </div>
            
            <div class="layer layer-service">
              <div class="layer-title">服务层</div>
              <div class="component-group">
                <div class="component">用户服务</div>
                <div class="component">业务服务</div>
                <div class="component">数据服务</div>
                <div class="component">消息服务</div>
              </div>
            </div>
            
            <div class="layer layer-data">
              <div class="layer-title">数据层</div>
              <div class="component-group">
                <div class="component">关系型数据库</div>
                <div class="component">缓存</div>
                <div class="component">消息队列</div>
                <div class="component">文件存储</div>
              </div>
            </div>
            
            <div class="layer layer-infrastructure">
              <div class="layer-title">基础设施层</div>
              <div class="component-group">
                <div class="component">容器化</div>
                <div class="component">监控</div>
                <div class="component">日志</div>
                <div class="component">安全</div>
              </div>
            </div>

            <svg class="connection-lines" viewBox="0 0 800 400">
              <line x1="400" y1="50" x2="400" y2="70" stroke="var(--accent-primary)" stroke-width="2" />
              <line x1="400" y1="130" x2="400" y2="150" stroke="var(--accent-primary)" stroke-width="2" />
              <line x1="400" y1="210" x2="400" y2="230" stroke="var(--accent-primary)" stroke-width="2" />
            </svg>
          </div>
        </div>

        <div class="arch-details">
          <div class="details-card">
            <div class="card-title">
              <Document class="card-icon" />
              架构说明
            </div>
            <p class="card-content">{{ generatedArchitecture.description }}</p>
          </div>
          
          <div class="details-card">
            <div class="card-title">
              <Cpu class="card-icon" />
              核心组件
            </div>
            <ul class="component-list">
              <li v-for="(comp, index) in generatedArchitecture.components" :key="index">{{ comp }}</li>
            </ul>
          </div>
          
          <div class="details-card">
            <div class="card-title">
              <Lock class="card-icon" />
              关键特性
            </div>
            <ul class="component-list">
              <li v-for="(feature, index) in generatedArchitecture.features" :key="index">{{ feature }}</li>
            </ul>
          </div>
        </div>
      </div>

      <div v-else class="empty-state">
        <Grid class="empty-icon" />
        <p class="empty-text">输入需求并点击生成按钮</p>
        <p class="empty-hint">系统将根据您的需求自动生成架构图和文档</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Grid, Files, Download, Setting, Document, Cpu, Lock } from '@element-plus/icons-vue'

const requirement = ref('')
const pattern = ref('microservices')
const techStack = ref('java')
const isGenerating = ref(false)
const generatedArchitecture = ref(null)

function generateArchitecture() {
  if (!requirement.value.trim()) return
  
  isGenerating.value = true
  
  setTimeout(() => {
    generatedArchitecture.value = {
      description: `基于${requirement.value}需求，采用${pattern.value === 'microservices' ? '微服务' : pattern.value === 'monolith' ? '单体' : pattern.value === 'event-driven' ? '事件驱动' : pattern.value === 'layered' ? '分层' : '云原生'}架构模式，${techStack.value === 'java' ? '使用Java/Spring Boot技术栈' : techStack.value === 'python' ? '使用Python/FastAPI技术栈' : techStack.value === 'node' ? '使用Node.js/Express技术栈' : techStack.value === 'go' ? '使用Go/Gin技术栈' : '使用混合技术栈'}构建高可用、可扩展的分布式系统。`,
      components: ['用户认证服务', '业务逻辑服务', '数据访问服务', '消息队列服务', '缓存服务', 'API网关'],
      features: ['服务发现与注册', '负载均衡', '熔断降级', '分布式追踪', '配置中心', '监控告警']
    }
    isGenerating.value = false
  }, 2000)
}

function generateDoc() {
  if (!generatedArchitecture.value) {
    alert('请先生成架构图')
    return
  }
  alert('架构文档已生成')
}

function exportToVisio() {
  if (!generatedArchitecture.value) {
    alert('请先生成架构图')
    return
  }
  alert('导出Visio文件')
}

function customizeArch() {
  alert('自定义样式功能')
}
</script>

<style scoped>
.architecture-view {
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

.result-section {
  min-height: 500px;
}

.architecture-content {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.arch-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  border-bottom: 1px solid var(--border-color);
}

.arch-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.customize-btn {
  padding: 8px 15px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: all 0.3s ease;
}

.customize-btn:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.arch-diagram {
  padding: 30px;
  background: linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-card) 100%);
}

.diagram-container {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
}

.layer {
  margin-bottom: 20px;
}

.layer-title {
  font-size: 12px;
  color: var(--text-muted);
  text-align: center;
  margin-bottom: 10px;
  padding: 5px 0;
  background: rgba(0, 212, 255, 0.05);
  border-radius: 4px;
}

.component-group {
  display: flex;
  justify-content: center;
  gap: 15px;
  flex-wrap: wrap;
}

.component {
  padding: 15px 25px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  font-size: 13px;
  color: var(--text-primary);
  box-shadow: var(--shadow-sm);
  transition: all 0.3s ease;
}

.component:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.connection-lines {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.arch-details {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 25px;
  border-top: 1px solid var(--border-color);
}

.details-card {
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  padding: 20px;
}

.card-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 15px;
}

.card-icon {
  width: 20px;
  height: 20px;
  color: var(--accent-primary);
}

.card-content {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.component-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.component-list li {
  font-size: 13px;
  color: var(--text-secondary);
  padding: 5px 0;
  border-bottom: 1px dashed var(--border-color);
}

.component-list li:last-child {
  border-bottom: none;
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
  .arch-details {
    grid-template-columns: 1fr;
  }
}
</style>