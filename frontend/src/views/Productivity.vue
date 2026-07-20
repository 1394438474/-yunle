<template>
  <div class="productivity-view">
    <div class="view-header">
      <h2 class="view-title">办公与生产力</h2>
      <div class="view-tabs">
        <router-link to="/productivity/seo" class="tab-item" :class="{ active: $route.path.includes('seo') }">SEO文章</router-link>
        <router-link to="/productivity/prd" class="tab-item" :class="{ active: $route.path.includes('prd') }">PRD生成</router-link>
        <router-link to="/productivity/react" class="tab-item" :class="{ active: $route.path.includes('react') }">React组件</router-link>
        <router-link to="/productivity/analysis" class="tab-item" :class="{ active: $route.path.includes('analysis') }">数据分析</router-link>
      </div>
    </div>
    <router-view class="productivity-content" />
  </div>
</template>

<script setup>
</script>

<style scoped>
.productivity-view {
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

.productivity-content {
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  padding: 20px;
}
</style>