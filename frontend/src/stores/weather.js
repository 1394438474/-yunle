import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useWeatherStore = defineStore('weather', () => {
  const currentCity = ref('北京')
  const weather = ref({
    temperature: 28,
    humidity: 65,
    wind: '东南风 3级',
    condition: 'sunny',
    feelsLike: 31,
    uv: 5,
    visibility: 10,
    pressure: 1013
  })

  const forecast = ref([
    { day: '今天', high: 32, low: 24, condition: 'sunny' },
    { day: '明天', high: 30, low: 23, condition: 'cloudy' },
    { day: '周三', high: 28, low: 22, condition: 'rainy' },
    { day: '周四', high: 26, low: 21, condition: 'thunderstorm' },
    { day: '周五', high: 29, low: 22, condition: 'sunny' }
  ])

  const cities = ref(['北京', '上海', '广州', '深圳', '杭州', '成都', '武汉', '西安'])

  function changeCity(city) {
    currentCity.value = city
    updateWeather()
  }

  function updateWeather() {
    weather.value = {
      temperature: 20 + Math.floor(Math.random() * 15),
      humidity: 40 + Math.floor(Math.random() * 40),
      wind: ['北风', '南风', '东风', '西风', '东南风', '西北风'][Math.floor(Math.random() * 6)] + ' ' + (2 + Math.floor(Math.random() * 4)) + '级',
      condition: ['sunny', 'cloudy', 'rainy', 'thunderstorm', 'snowy'][Math.floor(Math.random() * 5)],
      feelsLike: weather.value.temperature + (Math.random() > 0.5 ? 3 : -2),
      uv: 1 + Math.floor(Math.random() * 9),
      visibility: 5 + Math.floor(Math.random() * 15),
      pressure: 1000 + Math.floor(Math.random() * 30)
    }
  }

  const conditionIcon = () => {
    const icons = {
      sunny: '☀️',
      cloudy: '☁️',
      rainy: '🌧️',
      thunderstorm: '⛈️',
      snowy: '❄️'
    }
    return icons[weather.value.condition] || '☀️'
  }

  return {
    currentCity,
    weather,
    forecast,
    cities,
    changeCity,
    updateWeather,
    conditionIcon
  }
})
