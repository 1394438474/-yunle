import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useEarningsStore = defineStore('earnings', () => {
  const viewMode = ref('day')
  const todayEarnings = ref(12580.50)
  const weekEarnings = ref(85420.30)
  const monthEarnings = ref(325680.80)

  const todayChange = ref(2.35)
  const weekChange = ref(5.82)
  const monthChange = ref(12.45)

  const dayData = ref([
    { time: '09:00', value: 12000 },
    { time: '10:00', value: 13500 },
    { time: '11:00', value: 12800 },
    { time: '12:00', value: 12200 },
    { time: '13:00', value: 14500 },
    { time: '14:00', value: 13800 },
    { time: '15:00', value: 12580 }
  ])

  const weekData = ref([
    { day: '周一', value: 78500 },
    { day: '周二', value: 82300 },
    { day: '周三', value: 75600 },
    { day: '周四', value: 88900 },
    { day: '周五', value: 85420 }
  ])

  const monthData = ref([
    { week: '第1周', value: 285000 },
    { week: '第2周', value: 312000 },
    { week: '第3周', value: 298000 },
    { week: '第4周', value: 325680 }
  ])

  const currentData = computed(() => {
    switch (viewMode.value) {
      case 'day': return dayData.value
      case 'week': return weekData.value
      case 'month': return monthData.value
      default: return dayData.value
    }
  })

  const currentEarnings = computed(() => {
    switch (viewMode.value) {
      case 'day': return todayEarnings.value
      case 'week': return weekEarnings.value
      case 'month': return monthEarnings.value
      default: return todayEarnings.value
    }
  })

  const currentChange = computed(() => {
    switch (viewMode.value) {
      case 'day': return todayChange.value
      case 'week': return weekChange.value
      case 'month': return monthChange.value
      default: return todayChange.value
    }
  })

  function setViewMode(mode) {
    viewMode.value = mode
  }

  function updateEarnings() {
    const change = (Math.random() - 0.5) * 2
    todayEarnings.value = parseFloat((todayEarnings.value * (1 + change / 100)).toFixed(2))
    todayChange.value = parseFloat((todayChange.value + (Math.random() - 0.5) * 0.5).toFixed(2))
  }

  return {
    viewMode,
    todayEarnings,
    weekEarnings,
    monthEarnings,
    todayChange,
    weekChange,
    monthChange,
    dayData,
    weekData,
    monthData,
    currentData,
    currentEarnings,
    currentChange,
    setViewMode,
    updateEarnings
  }
})
