import { defineStore } from 'pinia'
import { ref } from 'vue'
import { stocksAPI } from '@/utils/api'

export const useStocksStore = defineStore('stocks', () => {
  const stocks = ref([])
  const klineData = ref({})
  const isLoading = ref(false)

  async function fetchStocks() {
    isLoading.value = true
    try {
      const data = await stocksAPI.getStocks()
      stocks.value = data.stocks || data || []
    } catch (error) {
      console.error('Failed to fetch stocks:', error)
      stocks.value = [
        { symbol: 'TCEHY', name: '腾讯', price: 420.50, change: 2.35, rank: 1, industry: '互联网' },
        { symbol: 'BABA', name: '阿里', price: 85.20, change: -1.20, rank: 3, industry: '电商' },
        { symbol: 'XIACY', name: '小米', price: 18.50, change: 0.80, rank: 5, industry: '智能硬件' }
      ]
    } finally {
      isLoading.value = false
    }
  }

  async function fetchKlineData(symbol) {
    try {
      const data = await stocksAPI.getKline(symbol)
      klineData.value[symbol] = data.data || generateMockKline()
    } catch (error) {
      console.error('Failed to fetch kline data:', error)
      if (!klineData.value[symbol]) {
        klineData.value[symbol] = generateMockKline()
      }
    }
    return klineData.value[symbol]
  }

  function getKlineData(symbol) {
    if (!klineData.value[symbol]) {
      klineData.value[symbol] = generateMockKline()
    }
    return klineData.value[symbol]
  }

  function generateMockKline() {
    const data = []
    const now = Date.now()
    for (let i = 20; i >= 0; i--) {
      const basePrice = 400 + Math.random() * 50
      const open = basePrice
      const close = basePrice + (Math.random() - 0.5) * 10
      const high = Math.max(open, close) + Math.random() * 5
      const low = Math.min(open, close) - Math.random() * 5
      data.push({
        time: now - i * 3600000,
        open: parseFloat(open.toFixed(2)),
        close: parseFloat(close.toFixed(2)),
        high: parseFloat(high.toFixed(2)),
        low: parseFloat(low.toFixed(2)),
        volume: Math.floor(Math.random() * 1000000)
      })
    }
    return data
  }

  function updateStocks(newStocks) {
    stocks.value = newStocks
  }

  return {
    stocks,
    klineData,
    isLoading,
    fetchStocks,
    fetchKlineData,
    getKlineData,
    updateStocks
  }
})