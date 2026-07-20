<template>
  <div class="weather-view">
    <div class="weather-header">
      <div class="city-select">
        <el-select v-model="weatherStore.currentCity" @change="handleCityChange" placeholder="选择城市">
          <el-option v-for="city in weatherStore.cities" :key="city" :label="city" :value="city" />
        </el-select>
      </div>
      <div class="update-time">最后更新: {{ lastUpdate }}</div>
    </div>

    <div class="weather-main">
      <div class="weather-current">
        <div class="weather-icon">{{ weatherStore.conditionIcon() }}</div>
        <div class="weather-temp">{{ weatherStore.weather.temperature }}°C</div>
        <div class="weather-condition">{{ conditionText }}</div>
        <div class="weather-feels">体感温度: {{ weatherStore.weather.feelsLike }}°C</div>
      </div>

      <div class="weather-details">
        <div class="detail-item">
          <div class="detail-icon">💧</div>
          <div class="detail-info">
            <span class="detail-label">湿度</span>
            <span class="detail-value">{{ weatherStore.weather.humidity }}%</span>
          </div>
        </div>
        <div class="detail-item">
          <div class="detail-icon">🌬️</div>
          <div class="detail-info">
            <span class="detail-label">风力</span>
            <span class="detail-value">{{ weatherStore.weather.wind }}</span>
          </div>
        </div>
        <div class="detail-item">
          <div class="detail-icon">☀️</div>
          <div class="detail-info">
            <span class="detail-label">紫外线</span>
            <span class="detail-value">{{ uvLevel }}</span>
          </div>
        </div>
        <div class="detail-item">
          <div class="detail-icon">👁️</div>
          <div class="detail-info">
            <span class="detail-label">能见度</span>
            <span class="detail-value">{{ weatherStore.weather.visibility }}km</span>
          </div>
        </div>
        <div class="detail-item">
          <div class="detail-icon">🔬</div>
          <div class="detail-info">
            <span class="detail-label">气压</span>
            <span class="detail-value">{{ weatherStore.weather.pressure }}hPa</span>
          </div>
        </div>
      </div>
    </div>

    <div class="weather-forecast">
      <div class="forecast-title">未来5天预报</div>
      <div class="forecast-list">
        <div v-for="(day, index) in weatherStore.forecast" :key="index" class="forecast-item">
          <div class="forecast-day">{{ day.day }}</div>
          <div class="forecast-icon">{{ getConditionIcon(day.condition) }}</div>
          <div class="forecast-temp">
            <span class="temp-high">{{ day.high }}°</span>
            <span class="temp-low">{{ day.low }}°</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useWeatherStore } from '@/stores/weather'

const weatherStore = useWeatherStore()
const lastUpdate = ref('')
let updateTimer = null

const conditionText = computed(() => {
  const texts = {
    sunny: '晴朗',
    cloudy: '多云',
    rainy: '下雨',
    thunderstorm: '雷雨',
    snowy: '下雪'
  }
  return texts[weatherStore.weather.condition] || '晴朗'
})

const uvLevel = computed(() => {
  const uv = weatherStore.weather.uv
  if (uv <= 2) return '低'
  if (uv <= 5) return '中等'
  if (uv <= 7) return '高'
  return '极高'
})

function getConditionIcon(condition) {
  const icons = {
    sunny: '☀️',
    cloudy: '☁️',
    rainy: '🌧️',
    thunderstorm: '⛈️',
    snowy: '❄️'
  }
  return icons[condition] || '☀️'
}

function handleCityChange() {
  updateLastUpdate()
}

function updateLastUpdate() {
  const now = new Date()
  lastUpdate.value = now.toLocaleTimeString('zh-CN')
}

onMounted(() => {
  updateLastUpdate()
  updateTimer = setInterval(() => {
    weatherStore.updateWeather()
    updateLastUpdate()
  }, 600000)
})

onUnmounted(() => {
  if (updateTimer) clearInterval(updateTimer)
})
</script>

<style scoped>
.weather-view {
  padding: 20px;
}

.weather-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.city-select .el-select {
  width: 150px;
}

.update-time {
  font-size: 13px;
  color: var(--text-muted);
}

.weather-main {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 20px;
  margin-bottom: 30px;
}

.weather-current {
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(124, 58, 237, 0.1));
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 40px;
  text-align: center;
}

.weather-icon {
  font-size: 80px;
  margin-bottom: 20px;
}

.weather-temp {
  font-size: 64px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 10px;
}

.weather-condition {
  font-size: 24px;
  color: var(--text-secondary);
  margin-bottom: 10px;
}

.weather-feels {
  font-size: 14px;
  color: var(--text-muted);
}

.weather-details {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
}

.detail-icon {
  font-size: 28px;
}

.detail-info {
  display: flex;
  flex-direction: column;
}

.detail-label {
  font-size: 12px;
  color: var(--text-muted);
}

.detail-value {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.weather-forecast {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 25px;
}

.forecast-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 20px;
}

.forecast-list {
  display: flex;
  justify-content: space-around;
}

.forecast-item {
  text-align: center;
}

.forecast-day {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 10px;
}

.forecast-icon {
  font-size: 32px;
  margin-bottom: 10px;
}

.forecast-temp {
  display: flex;
  gap: 8px;
  justify-content: center;
}

.temp-high {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.temp-low {
  font-size: 14px;
  color: var(--text-muted);
}

@media (max-width: 1024px) {
  .weather-main {
    grid-template-columns: 1fr;
  }
  .weather-details {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>