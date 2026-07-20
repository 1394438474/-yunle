<template>
  <div class="react-component-view">
    <div class="input-section">
      <div class="form-row">
        <div class="form-group">
          <span class="form-label">组件名称</span>
          <el-input v-model="componentForm.name" placeholder="输入组件名称" />
        </div>
        <div class="form-group">
          <span class="form-label">组件类型</span>
          <el-select v-model="componentForm.type" placeholder="选择类型">
            <el-option label="按钮" value="button" />
            <el-option label="输入框" value="input" />
            <el-option label="卡片" value="card" />
            <el-option label="列表" value="list" />
            <el-option label="弹窗" value="modal" />
            <el-option label="表单" value="form" />
          </el-select>
        </div>
      </div>

      <div class="form-group">
        <span class="form-label">属性(Props)</span>
        <el-input v-model="componentForm.props" placeholder="name: string&#10;age?: number" :rows="3" type="textarea" />
      </div>

      <div class="form-group">
        <span class="form-label">样式要求</span>
        <el-input v-model="componentForm.styles" placeholder="描述组件样式" :rows="2" type="textarea" />
      </div>

      <div class="form-group">
        <span class="form-label">功能描述</span>
        <el-input v-model="componentForm.functions" placeholder="描述组件功能" :rows="3" type="textarea" />
      </div>

      <div class="actions-row">
        <el-button type="primary" :loading="isGenerating" @click="generateComponent">
          <Monitor class="btn-icon" />
          生成组件
        </el-button>
        <el-button @click="exportJSX">
          <Download class="btn-icon" />
          导出JSX
        </el-button>
        <el-button @click="customizeStyle">
          <Brush class="btn-icon" />
          自定义样式
        </el-button>
      </div>
    </div>

    <div class="result-section">
      <div v-if="generatedComponent" class="component-content">
        <div class="component-header">
          <div class="header-left">
            <FileMonitor class="component-icon" />
            <h3 class="component-name">{{ generatedComponent.name }}.jsx</h3>
          </div>
          <div class="header-actions">
            <button class="action-btn" @click="copyMonitor">
              <CopyDocument class="btn-icon" />
              复制代码
            </button>
          </div>
        </div>

        <div class="code-tabs">
          <button class="tab-btn" :class="{ active: activeTab === 'jsx' }" @click="activeTab = 'jsx'">JSX</button>
          <button class="tab-btn" :class="{ active: activeTab === 'css' }" @click="activeTab = 'css'">CSS</button>
          <button class="tab-btn" :class="{ active: activeTab === 'props' }" @click="activeTab = 'props'">Props</button>
        </div>

        <div class="code-editor">
          <pre class="code-content" v-if="activeTab === 'jsx'"><code>{{ generatedComponent.jsx }}</code></pre>
          <pre class="code-content" v-else-if="activeTab === 'css'"><code>{{ generatedComponent.css }}</code></pre>
          <pre class="code-content" v-else><code>{{ generatedComponent.props }}</code></pre>
        </div>

        <div class="component-preview">
          <div class="preview-header">
            <Search class="preview-icon" />
            <span class="preview-title">组件预览</span>
          </div>
          <div class="preview-content">
            <div class="preview-card">
              <component :is="previewComponent" />
            </div>
          </div>
        </div>
      </div>

      <div v-else class="empty-state">
        <Monitor class="empty-icon" />
        <p class="empty-text">填写组件信息并点击生成按钮</p>
        <p class="empty-hint">系统将自动生成React组件代码</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, defineComponent } from 'vue'
import { Monitor, Download, Brush, Document, CopyDocument, Search } from '@element-plus/icons-vue'

const isGenerating = ref(false)
const activeTab = ref('jsx')

const componentForm = ref({
  name: '',
  type: 'button',
  props: '',
  styles: '',
  functions: ''
})

const generatedComponent = ref(null)

const previewComponent = defineComponent({
  template: `
    <div class="preview-button">
      <el-button type="primary">示例按钮</el-button>
    </div>
  `
})

function generateComponent() {
  if (!componentForm.value.name) return
  
  isGenerating.value = true
  
  setTimeout(() => {
    const propsList = componentForm.value.props || 'name: string'
    
    generatedComponent.value = {
      name: componentForm.value.name,
      jsx: `import React from 'react';
import './${componentForm.value.name}.css';

interface ${componentForm.value.name}Props {
  ${propsList.split('\n').map(p => p.trim()).join('\n  ')}
}

const ${componentForm.value.name}: React.FC<${componentForm.value.name}Props> = ({
  ${propsList.split('\n').map(p => p.trim().split(':')[0]).join(', ')}
}) => {
  return (
    <div className="${componentForm.value.name.toLowerCase()}">
      {/* ${componentForm.value.name}组件内容 */}
      <h3>${componentForm.value.name}</h3>
      <p>这是一个${componentForm.value.type === 'button' ? '按钮' : componentForm.value.type === 'input' ? '输入框' : componentForm.value.type === 'card' ? '卡片' : componentForm.value.type === 'list' ? '列表' : componentForm.value.type === 'modal' ? '弹窗' : '表单'}组件</p>
    </div>
  );
};

export default ${componentForm.value.name};`,
      css: `.${componentForm.value.name.toLowerCase()} {
  padding: 20px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.${componentForm.value.name.toLowerCase()} h3 {
  margin: 0 0 10px 0;
  color: #333;
}

.${componentForm.value.name.toLowerCase()} p {
  margin: 0;
  color: #666;
}`,
      props: `interface ${componentForm.value.name}Props {
  ${propsList.split('\n').map(p => p.trim()).join('\n  ')}
}

// 使用示例:
// <${componentForm.value.name} 
//   ${propsList.split('\n').map(p => p.trim().split(':')[0]).join('\n   ')} 
// />`
    }
    isGenerating.value = false
  }, 1500)
}

function exportJSX() {
  if (!generatedComponent.value) {
    alert('请先生成组件')
    return
  }
  
  const content = generatedComponent.value.jsx
  const blob = new Blob([content], { type: 'text/javascript' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${generatedComponent.value.name}.jsx`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

function copyMonitor() {
  if (!generatedComponent.value) return
  
  const content = activeTab.value === 'jsx' ? generatedComponent.value.jsx : 
                  activeTab.value === 'css' ? generatedComponent.value.css : 
                  generatedComponent.value.props
  
  navigator.clipboard.writeText(content)
  alert('代码已复制到剪贴板')
}

function customizeStyle() {
  alert('自定义样式功能')
}
</script>

<style scoped>
.react-component-view {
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

.component-content {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.component-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid var(--border-color);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.component-icon {
  width: 24px;
  height: 24px;
  color: var(--accent-primary);
}

.component-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.action-btn {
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

.action-btn:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.code-tabs {
  display: flex;
  gap: 0;
  border-bottom: 1px solid var(--border-color);
}

.tab-btn {
  padding: 12px 25px;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--text-secondary);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tab-btn:hover {
  color: var(--accent-primary);
}

.tab-btn.active {
  color: var(--accent-primary);
  border-bottom-color: var(--accent-primary);
}

.code-editor {
  padding: 20px;
  background: var(--bg-secondary);
  max-height: 400px;
  overflow-y: auto;
}

.code-content {
  font-family: 'SF Mono', 'Monaco', 'Consolas', monospace;
  font-size: 13px;
  color: #a5f3fc;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-all;
  margin: 0;
}

.component-preview {
  padding: 20px;
  border-top: 1px solid var(--border-color);
}

.preview-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.preview-icon {
  width: 20px;
  height: 20px;
  color: var(--accent-primary);
}

.preview-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.preview-content {
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  padding: 20px;
}

.preview-card {
  background: white;
  padding: 20px;
  border-radius: 8px;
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
}
</style>