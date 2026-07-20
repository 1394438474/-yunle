import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { systemAPI } from '@/utils/api'

export const useSystemStore = defineStore('system', () => {
  const username = ref('yunle')
  const isInitialized = ref(false)
  const voiceEnabled = ref(true)
  const wakeWord = ref('yunle')
  const theme = ref('dark')
  const sidebarCollapsed = ref(false)
  const isControlExpanded = ref(false)
  const modulePositions = ref({})
  const users = ref([])
  const currentUserId = ref(null)

  const systemStatus = ref({
    cpu: 0,
    memory: 0,
    disk: 0,
    network: 0
  })

  const processes = ref([])

  const cpuStatus = computed(() => {
    if (systemStatus.value.cpu < 60) return 'normal'
    if (systemStatus.value.cpu < 80) return 'warning'
    return 'danger'
  })

  const memoryStatus = computed(() => {
    if (systemStatus.value.memory < 60) return 'normal'
    if (systemStatus.value.memory < 80) return 'warning'
    return 'danger'
  })

  const diskStatus = computed(() => {
    if (systemStatus.value.disk < 70) return 'normal'
    if (systemStatus.value.disk < 90) return 'warning'
    return 'danger'
  })

  function initialize(usernameInput) {
    username.value = usernameInput || 'yunle'
    isInitialized.value = true
    loadUsers()
    fetchSystemStatus()
    fetchProcesses()
  }

  function loadUsers() {
    const stored = localStorage.getItem('yunle_users')
    if (stored) {
      users.value = JSON.parse(stored)
    } else {
      users.value = [
        { id: 1, name: 'yunle', role: '管理员', avatar: 'Y', color: '#00d4ff' },
        { id: 2, name: 'GUEST', role: '访客', avatar: 'G', color: '#8b5cf6' },
        { id: 3, name: 'DEVELOPER', role: '开发者', avatar: 'D', color: '#10b981' }
      ]
      saveUsers()
    }
    
    const currentUser = users.value.find(u => u.name === username.value)
    if (currentUser) {
      currentUserId.value = currentUser.id
    }
  }

  function saveUsers() {
    localStorage.setItem('sequence_users', JSON.stringify(users.value))
  }

  function addUser(userName) {
    const newUser = {
      id: Date.now(),
      name: userName,
      role: '用户',
      avatar: userName.charAt(0).toUpperCase(),
      color: '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')
    }
    users.value.push(newUser)
    saveUsers()
    return newUser
  }

  function switchUser(userId) {
    const user = users.value.find(u => u.id === userId)
    if (user) {
      username.value = user.name
      currentUserId.value = user.id
      localStorage.setItem('sequence_username', user.name)
      return user
    }
    return null
  }

  function resetSystem() {
    isInitialized.value = false
    username.value = 'yunle'
    currentUserId.value = null
    isControlExpanded.value = false
    modulePositions.value = {}
  }

  async function fetchSystemStatus() {
    try {
      const data = await systemAPI.getStatus()
      systemStatus.value = { ...systemStatus.value, ...data }
    } catch (error) {
      console.error('Failed to fetch system status:', error)
    }
  }

  async function fetchProcesses() {
    try {
      const data = await systemAPI.getProcesses()
      processes.value = data.processes || []
    } catch (error) {
      console.error('Failed to fetch processes:', error)
    }
  }

  function updateSystemStatus(data) {
    systemStatus.value = { ...systemStatus.value, ...data }
  }

  function toggleVoice() {
    voiceEnabled.value = !voiceEnabled.value
  }

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  function toggleControlExpand() {
    isControlExpanded.value = !isControlExpanded.value
  }

  function setControlExpanded(expanded) {
    isControlExpanded.value = expanded
  }

  function saveModulePosition(moduleId, x, y) {
    modulePositions.value[moduleId] = { x, y }
  }

  function getModulePosition(moduleId) {
    return modulePositions.value[moduleId] || null
  }

  return {
    username,
    isInitialized,
    voiceEnabled,
    wakeWord,
    theme,
    sidebarCollapsed,
    isControlExpanded,
    modulePositions,
    users,
    currentUserId,
    systemStatus,
    processes,
    cpuStatus,
    memoryStatus,
    diskStatus,
    initialize,
    fetchSystemStatus,
    fetchProcesses,
    updateSystemStatus,
    toggleVoice,
    toggleSidebar,
    toggleControlExpand,
    setControlExpanded,
    saveModulePosition,
    getModulePosition,
    addUser,
    switchUser,
    resetSystem
  }
})