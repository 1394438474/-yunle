<template>
  <div class="mini-writing">
    <div class="mini-input-section">
      <input 
        v-model="topic" 
        placeholder="输入写作主题..." 
        class="mini-input"
        @keyup.enter="startWriting"
      />
      <div class="mini-type-selector">
        <button 
          v-for="type in writingTypes" 
          :key="type.value"
          class="mini-type-btn"
          :class="{ active: selectedType === type.value }"
          @click="selectedType = type.value"
        >
          {{ type.label }}
        </button>
      </div>
    </div>
    
    <button 
      class="mini-action-btn" 
      :class="{ loading: isGenerating }"
      @click="startWriting"
      :disabled="isGenerating || !topic.trim()"
    >
      <Star class="btn-icon" />
      {{ isGenerating ? '生成中...' : '开始写作' }}
    </button>

    <div v-if="isGenerating" class="mini-progress">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progress + '%' }"></div>
      </div>
      <span class="progress-text">{{ progress }}%</span>
    </div>

    <div v-if="result" class="mini-output">
      <div class="output-header">
        <span class="output-title">写作结果</span>
        <button class="copy-btn" @click="copyResult">
          <CopyDocument class="copy-icon" />
        </button>
      </div>
      <div class="output-body">
        <p>{{ result }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useWorkflowStore } from '@/stores/workflow'
import { Star, CopyDocument } from '@element-plus/icons-vue'

const workflowStore = useWorkflowStore()
const topic = ref('')
const selectedType = ref('article')
const isGenerating = ref(false)
const progress = ref(0)
const result = ref('')

const writingTypes = [
  { value: 'article', label: '文章' },
  { value: 'tech', label: '技术' },
  { value: 'marketing', label: '营销' },
  { value: 'email', label: '邮件' }
]

function startWriting() {
  if (!topic.value.trim()) return
  
  isGenerating.value = true
  progress.value = 0
  result.value = ''
  
  const interval = setInterval(() => {
    progress.value += Math.random() * 15
    if (progress.value >= 100) {
      progress.value = 100
      clearInterval(interval)
      generateResult()
    }
  }, 300)
}

function generateResult() {
  setTimeout(() => {
    const templates = {
      article: `# ${topic.value}\n\n本文探讨了${topic.value}的核心概念、发展历程和未来趋势。通过深入分析行业动态和市场数据，我们可以看到${topic.value}正在深刻改变人们的生活方式。\n\n## 核心要点\n\n1. 技术创新驱动行业变革\n2. 用户需求持续增长\n3. 市场竞争日趋激烈\n\n## 未来展望\n\n随着技术的不断进步，${topic.value}将迎来更加广阔的发展空间，为社会创造更大的价值。`,
      tech: `# ${topic.value}技术实现方案\n\n## 技术概述\n\n${topic.value}是当前技术领域的热门话题，涉及多个技术栈和实现方式。\n\n## 核心实现\n\n\`\`\`javascript\n// ${topic.value}核心实现代码\nconst ${topic.value.toLowerCase()} = {\n  init() {\n    console.log('${topic.value} initialized')\n  },\n  process(data) {\n    return data.map(item => item.transformed)\n  }\n}\n\`\`\`\n\n## 性能优化\n\n- 使用缓存机制减少重复计算\n- 异步处理提高响应速度\n- 模块化设计便于维护`,
      marketing: `# ${topic.value}营销方案\n\n## 目标受众\n\n主要针对年轻消费群体，追求品质生活的用户。\n\n## 营销策略\n\n1. **社交媒体推广**：利用抖音、小红书等平台\n2. **KOL合作**：邀请行业影响力博主\n3. **线下活动**：举办体验活动增加曝光\n\n## 预期效果\n\n预计通过以上策略，品牌知名度提升50%，销售额增长30%。`,
      email: `主题：关于${topic.value}的合作邀请\n\n尊敬的合作伙伴：\n\n您好！\n\n希望与贵公司探讨关于${topic.value}的合作机会。我们相信通过双方的共同努力，可以实现互利共赢。\n\n期待您的回复！\n\n此致\n敬礼\n\n[您的公司名称]`
    }
    
    result.value = templates[selectedType.value] || templates.article
    isGenerating.value = false
  }, 500)
}

function copyResult() {
  navigator.clipboard.writeText(result.value)
}
</script>

<style scoped>
.mini-writing {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.mini-input-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mini-input {
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: var(--text-primary);
  font-size: 14px;
  outline: none;
  transition: all 0.2s ease;
}

.mini-input:focus {
  border-color: var(--accent-primary);
  box-shadow: 0 0 15px rgba(0, 212, 255, 0.2);
}

.mini-input::placeholder {
  color: var(--text-muted);
}

.mini-type-selector {
  display: flex;
  gap: 8px;
}

.mini-type-btn {
  padding: 6px 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  color: var(--text-secondary);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.mini-type-btn:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.mini-type-btn.active {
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
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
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
  box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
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
  background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));
  border-radius: 3px;
  transition: width 0.3s ease;
}

.progress-text {
  font-size: 12px;
  color: var(--text-muted);
  text-align: right;
}

.mini-output {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  overflow: hidden;
}

.output-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.output-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.copy-btn {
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

.copy-btn:hover {
  border-color: var(--accent-primary);
}

.copy-icon {
  width: 16px;
  height: 16px;
  color: var(--text-secondary);
}

.output-body {
  padding: 16px;
  max-height: 250px;
  overflow-y: auto;
}

.output-body p {
  font-size: 13px;
  color: var(--text-primary);
  line-height: 1.7;
  white-space: pre-wrap;
}
</style>