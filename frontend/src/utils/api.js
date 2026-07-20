import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'http://localhost:8000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

export const systemAPI = {
  getStatus: () => apiClient.get('/system/status'),
  getUser: () => apiClient.get('/system/user'),
  getComponents: () => apiClient.get('/system/components'),
  getProcesses: () => apiClient.get('/system/processes'),
  updateSettings: (settings) => apiClient.post('/system/settings', settings)
}

export const stocksAPI = {
  getStocks: () => apiClient.get('/stocks'),
  getStockDetail: (symbol) => apiClient.get(`/stocks/${symbol}`),
  getKline: (symbol, interval = '1m') => apiClient.get(`/stocks/kline/${symbol}`, { params: { interval } })
}

export const earningsAPI = {
  getEarnings: () => apiClient.get('/earnings'),
  getDailyEarnings: () => apiClient.get('/earnings/daily'),
  getWeeklyEarnings: () => apiClient.get('/earnings/weekly'),
  getMonthlyEarnings: () => apiClient.get('/earnings/monthly')
}

export const scheduleAPI = {
  getSchedule: () => apiClient.get('/schedule'),
  addEvent: (event) => apiClient.post('/schedule', event),
  updateEvent: (id, event) => apiClient.put(`/schedule/${id}`, event),
  deleteEvent: (id) => apiClient.delete(`/schedule/${id}`)
}

export const weatherAPI = {
  getWeather: (city = 'Beijing') => apiClient.get('/weather', { params: { city } }),
  getForecast: (city = 'Beijing') => apiClient.get('/weather/forecast', { params: { city } })
}

export const workflowAPI = {
  aiGenerate: (prompt, model = 'general') => apiClient.post('/workflow/ai-generate', { prompt, model }),
  speechToText: (audioData) => apiClient.post('/workflow/speech-to-text', audioData),
  textToSpeech: (text) => apiClient.post('/workflow/text-to-speech', { text }),
  codeGenerate: (prompt) => apiClient.post('/workflow/code-generate', { prompt }),
  generateOutline: (topic) => apiClient.post('/workflow/generate-outline', { topic })
}

export const designAPI = {
  generateImage: (prompt, size = '1024x1024', model = 'flux') => 
    apiClient.post('/design/generate-image', { prompt, size, model }),
  generateVideo: (prompt) => apiClient.post('/design/generate-video', { prompt })
}

export const projectsAPI = {
  getProjects: () => apiClient.get('/projects'),
  getProjectFiles: (projectId) => apiClient.get(`/projects/${projectId}/files`),
  getProgress: () => apiClient.get('/projects/progress'),
  getBatchTasks: () => apiClient.get('/projects/batch'),
  getKnowledgeBase: () => apiClient.get('/projects/knowledge')
}

export const devAPI = {
  getModels: () => apiClient.get('/dev/models'),
  getArchitecture: () => apiClient.get('/dev/architecture'),
  getAPIs: () => apiClient.get('/dev/apis')
}

export const productivityAPI = {
  generateSEO: (keyword) => apiClient.post('/productivity/seo', { keyword }),
  generatePRD: (product) => apiClient.post('/productivity/prd', { product }),
  generateReact: (component) => apiClient.post('/productivity/react', { component }),
  analyzeData: (data) => apiClient.post('/productivity/analysis', data)
}

export const offlineAPI = {
  getModels: () => apiClient.get('/offline/models'),
  getVoiceModels: () => apiClient.get('/offline/voice'),
  getKnowledge: () => apiClient.get('/offline/knowledge'),
  getCodeModels: () => apiClient.get('/offline/code')
}

export default apiClient