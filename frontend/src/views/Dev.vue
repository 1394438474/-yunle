<template>
  <div class="dev-view">
    <div class="view-header">
      <h2 class="view-title">技术与开发</h2>
      <div class="view-tabs">
        <router-link to="/dev/code" class="tab-item" :class="{ active: $route.path.includes('code') }">代码生成</router-link>
        <router-link to="/dev/api" class="tab-item" :class="{ active: $route.path.includes('api') }">API管理</router-link>
        <router-link to="/dev/architecture" class="tab-item" :class="{ active: $route.path.includes('architecture') }">架构设计</router-link>
        <router-link to="/dev/models" class="tab-item" :class="{ active: $route.path.includes('models') }">模型管理</router-link>
      </div>
    </div>
    <router-view class="dev-content" />
  </div>
</template>

<script setup>
</script>

<style scoped>
.dev-view {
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

.dev-content {
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  padding: 20px;
}
</style>