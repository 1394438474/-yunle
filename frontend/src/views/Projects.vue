<template>
  <div class="projects-view">
    <div class="view-header">
      <h2 class="view-title">项目与文件管理</h2>
      <div class="view-tabs">
        <router-link to="/projects/files" class="tab-item" :class="{ active: $route.path.includes('files') }">文件管理</router-link>
        <router-link to="/projects/progress" class="tab-item" :class="{ active: $route.path.includes('progress') }">进度监控</router-link>
        <router-link to="/projects/batch" class="tab-item" :class="{ active: $route.path.includes('batch') }">批量处理</router-link>
        <router-link to="/projects/knowledge" class="tab-item" :class="{ active: $route.path.includes('knowledge') }">知识库</router-link>
      </div>
    </div>
    <router-view class="projects-content" />
  </div>
</template>

<script setup>
</script>

<style scoped>
.projects-view {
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

.projects-content {
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  padding: 20px;
}
</style>