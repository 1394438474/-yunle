<template>
  <div class="main-layout">
    <Sidebar />
    <div class="main-content">
      <Header />
      <router-view class="router-view" />
    </div>
  </div>
</template>

<script setup>
import Sidebar from './Sidebar.vue'
import Header from './Header.vue'
</script>

<style scoped>
.main-layout {
  min-height: 100vh;
  background: var(--bg-primary);
}

.main-content {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.router-view {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}
</style>