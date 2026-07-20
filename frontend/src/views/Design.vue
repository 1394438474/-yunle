<template>
  <div class="design-view">
    <div class="view-header">
      <h2 class="view-title">创意与设计</h2>
      <div class="view-tabs">
        <router-link to="/design/assets" class="tab-item" :class="{ active: $route.path.includes('assets') }">创意资产库</router-link>
        <router-link to="/design/system" class="tab-item" :class="{ active: $route.path.includes('system') }">设计系统</router-link>
        <router-link to="/design/image-gen" class="tab-item" :class="{ active: $route.path.includes('image-gen') }">AI图像生成</router-link>
        <router-link to="/design/video-gen" class="tab-item" :class="{ active: $route.path.includes('video-gen') }">AI视频生成</router-link>
      </div>
    </div>
    <router-view class="design-content" />
  </div>
</template>

<script setup>
</script>

<style scoped>
.design-view {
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

.design-content {
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  padding: 20px;
}
</style>