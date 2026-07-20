<template>
  <div class="offline-view">
    <div class="view-header">
      <h2 class="view-title">离线与隐私</h2>
      <div class="view-tabs">
        <router-link to="/offline/model" class="tab-item" :class="{ active: $route.path.includes('model') }">离线模型</router-link>
        <router-link to="/offline/voice" class="tab-item" :class="{ active: $route.path.includes('voice') }">离线语音</router-link>
        <router-link to="/offline/knowledge" class="tab-item" :class="{ active: $route.path.includes('knowledge') }">离线知识库</router-link>
        <router-link to="/offline/code" class="tab-item" :class="{ active: $route.path.includes('code') }">离线代码</router-link>
      </div>
    </div>
    <router-view class="offline-content" />
  </div>
</template>

<script setup>
</script>

<style scoped>
.offline-view {
  min-height: 100%;
}

.view-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.view-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}

.view-tabs {
  display: flex;
  gap: 10px;
}

.tab-item {
  padding: 10px 20px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 14px;
  transition: all 0.3s ease;
}

.tab-item:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.tab-item.active {
  background: rgba(0, 212, 255, 0.1);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.offline-content {
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  padding: 20px;
}
</style>