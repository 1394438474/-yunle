<template>
  <div class="design-system-view">
    <div class="system-tabs">
      <button v-for="tab in tabs" :key="tab.value" class="tab-btn" :class="{ active: activeTab === tab.value }" @click="activeTab = tab.value">
        <component :is="tab.icon" class="tab-icon" />
        {{ tab.label }}
      </button>
    </div>

    <div class="system-content">
      <div v-if="activeTab === 'colors'" class="colors-section">
        <h3 class="section-title">颜色系统</h3>
        <div class="colors-grid">
          <div v-for="color in colors" :key="color.name" class="color-card">
            <div class="color-preview" :style="{ background: color.value }"></div>
            <div class="color-info">
              <span class="color-name">{{ color.name }}</span>
              <span class="color-value">{{ color.value }}</span>
            </div>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'typography'" class="typography-section">
        <h3 class="section-title">字体系统</h3>
        <div class="typography-grid">
          <div v-for="font in fonts" :key="font.size" class="font-card">
            <div class="font-preview" :style="{ fontSize: font.size }">{{ font.text }}</div>
            <div class="font-info">
              <span class="font-size">{{ font.size }}</span>
              <span class="font-weight">{{ font.weight }}</span>
            </div>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'spacing'" class="spacing-section">
        <h3 class="section-title">间距系统</h3>
        <div class="spacing-grid">
          <div v-for="spacing in spacings" :key="spacing.value" class="spacing-card">
            <div class="spacing-preview" :style="{ height: spacing.value, width: spacing.value }"></div>
            <span class="spacing-value">{{ spacing.value }}</span>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'components'" class="components-section">
        <h3 class="section-title">组件库</h3>
        <div class="components-grid">
          <div v-for="component in components" :key="component.name" class="component-card">
            <div class="component-preview">
              <component :is="component.icon" class="component-icon" />
            </div>
            <span class="component-name">{{ component.name }}</span>
            <span class="component-desc">{{ component.description }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="system-actions">
      <el-button type="primary" @click="exportFigma">导出Figma</el-button>
      <el-button @click="exportCSS">导出CSS</el-button>
      <el-button @click="customize">自定义样式</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Brush, Document as Type, Grid, Box, Edit as Input, Box as Card, SwitchButton, Check as Checkbox, CircleCheck as Radio, DataLine as Slider, CaretBottom as Select, Box as ButtonIcon } from '@element-plus/icons-vue'

const tabs = [
  { value: 'colors', label: '颜色', icon: Brush },
  { value: 'typography', label: '字体', icon: Type },
  { value: 'spacing', label: '间距', icon: Grid },
  { value: 'components', label: '组件', icon: Box }
]

const activeTab = ref('colors')

const colors = [
  { name: '主色', value: '#00d4ff' },
  { name: '次色', value: '#7c3aed' },
  { name: '成功', value: '#10b981' },
  { name: '警告', value: '#f59e0b' },
  { name: '危险', value: '#ef4444' },
  { name: '背景', value: '#0a0a0f' },
  { name: '卡片', value: '#1a1a24' },
  { name: '文字', value: '#ffffff' },
  { name: '次要文字', value: '#a0a0b0' },
  { name: '边框', value: '#2a2a3a' }
]

const fonts = [
  { size: '32px', weight: 'Bold 700', text: '标题文字' },
  { size: '24px', weight: 'Semibold 600', text: '副标题文字' },
  { size: '18px', weight: 'Medium 500', text: '正文标题' },
  { size: '16px', weight: 'Regular 400', text: '正文内容' },
  { size: '14px', weight: 'Regular 400', text: '辅助文字' },
  { size: '12px', weight: 'Light 300', text: '提示文字' }
]

const spacings = [
  { value: '4px' },
  { value: '8px' },
  { value: '12px' },
  { value: '16px' },
  { value: '20px' },
  { value: '24px' },
  { value: '32px' },
  { value: '40px' },
  { value: '48px' },
  { value: '64px' }
]

const components = [
  { name: 'Button', description: '按钮组件', icon: ButtonIcon },
  { name: 'Input', description: '输入框组件', icon: Input },
  { name: 'Card', description: '卡片组件', icon: Card },
  { name: 'SwitchButton', description: '开关组件', icon: SwitchButton },
  { name: 'Checkbox', description: '复选框组件', icon: Checkbox },
  { name: 'Radio', description: '单选框组件', icon: Radio },
  { name: 'Slider', description: '滑块组件', icon: Slider },
  { name: 'Select', description: '选择器组件', icon: Select }
]

function exportFigma() {
  alert('导出Figma文件')
}

function exportCSS() {
  alert('导出CSS文件')
}

function customize() {
  alert('自定义样式')
}
</script>

<style scoped>
.design-system-view {
  padding: 20px;
}

.system-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
}

.tab-btn {
  padding: 12px 20px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
}

.tab-btn:hover {
  border-color: var(--accent-primary);
}

.tab-btn.active {
  background: rgba(0, 212, 255, 0.1);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.tab-icon {
  width: 18px;
  height: 18px;
}

.system-content {
  margin-bottom: 30px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 20px;
}

.colors-grid,
.typography-grid,
.spacing-grid,
.components-grid {
  display: grid;
  gap: 15px;
}

.colors-grid {
  grid-template-columns: repeat(5, 1fr);
}

.color-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 15px;
}

.color-preview {
  width: 100%;
  height: 80px;
  border-radius: var(--radius-sm);
  margin-bottom: 10px;
}

.color-info {
  display: flex;
  justify-content: space-between;
}

.color-name {
  font-size: 13px;
  color: var(--text-primary);
}

.color-value {
  font-size: 12px;
  color: var(--text-muted);
  font-family: monospace;
}

.typography-grid {
  grid-template-columns: repeat(3, 1fr);
}

.font-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
}

.font-preview {
  color: var(--text-primary);
  margin-bottom: 10px;
}

.font-info {
  display: flex;
  justify-content: space-between;
}

.font-size {
  font-size: 12px;
  color: var(--text-muted);
}

.font-weight {
  font-size: 12px;
  color: var(--accent-secondary);
}

.spacing-grid {
  grid-template-columns: repeat(5, 1fr);
}

.spacing-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.spacing-preview {
  background: rgba(0, 212, 255, 0.2);
  border-radius: var(--radius-sm);
}

.spacing-value {
  font-size: 12px;
  color: var(--text-muted);
}

.components-grid {
  grid-template-columns: repeat(4, 1fr);
}

.component-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
  text-align: center;
}

.component-preview {
  width: 60px;
  height: 60px;
  background: rgba(0, 212, 255, 0.1);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 10px;
}

.component-icon {
  width: 28px;
  height: 28px;
  color: var(--accent-primary);
}

.component-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  display: block;
  margin-bottom: 5px;
}

.component-desc {
  font-size: 12px;
  color: var(--text-muted);
}

.system-actions {
  display: flex;
  gap: 10px;
}

@media (max-width: 1024px) {
  .colors-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .components-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .colors-grid,
  .typography-grid,
  .spacing-grid,
  .components-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>