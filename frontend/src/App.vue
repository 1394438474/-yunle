<template>
  <div class="app-container">
    <Transition name="fade">
      <BootAnimation v-if="showBootAnimation" @complete="onBootComplete" />
    </Transition>
    <Transition name="fade">
      <Initialization v-if="!showBootAnimation && !systemStore.isInitialized" />
    </Transition>
    <router-view v-if="!showBootAnimation && systemStore.isInitialized" v-slot="{ Component }">
      <Transition name="fade" mode="out-in">
        <component :is="Component" />
      </Transition>
    </router-view>
    <VoiceInteraction v-if="showVoiceModal" @close="closeVoiceModal" />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useSystemStore } from '@/stores/system'
import BootAnimation from '@/components/BootAnimation.vue'
import Initialization from '@/components/Initialization.vue'
import VoiceInteraction from '@/components/VoiceInteraction.vue'

const systemStore = useSystemStore()
const showBootAnimation = ref(true)
const showVoiceModal = ref(false)

function onBootComplete() {
  showBootAnimation.value = false
  const storedUser = localStorage.getItem('yunle_username') || 'yunle'
  systemStore.initialize(storedUser)
}

function handleKeydown(e) {
  if (e.key.toLowerCase() === 's' && e.ctrlKey) {
    e.preventDefault()
    showVoiceModal.value = true
  }
}

function closeVoiceModal() {
  showVoiceModal.value = false
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  background: var(--bg-primary);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.8s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.5s ease;
}

.slide-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.slide-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>