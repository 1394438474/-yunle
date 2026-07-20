import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Launcher',
    component: () => import('@/views/Launcher.vue')
  },
  {
    path: '',
    component: () => import('@/components/MainLayout.vue'),
    children: [
      {
        path: 'desktop',
        name: 'Desktop',
        component: () => import('@/views/Desktop.vue')
      },
      {
        path: 'system',
        name: 'System',
        component: () => import('@/views/System.vue'),
        children: [
          { path: 'monitor', name: 'SystemMonitor', component: () => import('@/views/system/Monitor.vue') },
          { path: 'voice', name: 'VoiceConfig', component: () => import('@/views/system/VoiceConfig.vue') }
        ]
      },
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard.vue'),
        children: [
          { path: 'stocks', name: 'Stocks', component: () => import('@/views/dashboard/Stocks.vue') },
          { path: 'earnings', name: 'Earnings', component: () => import('@/views/dashboard/Earnings.vue') },
          { path: 'schedule', name: 'Schedule', component: () => import('@/views/dashboard/Schedule.vue') },
          { path: 'weather', name: 'Weather', component: () => import('@/views/dashboard/Weather.vue') }
        ]
      },
      {
        path: 'workflow',
        name: 'Workflow',
        component: () => import('@/views/Workflow.vue'),
        children: [
          { path: 'writing', name: 'AIWriting', component: () => import('@/views/workflow/AIWriting.vue') },
          { path: 'speech-to-text', name: 'SpeechToText', component: () => import('@/views/workflow/SpeechToText.vue') },
          { path: 'code-gen', name: 'CodeGen', component: () => import('@/views/workflow/CodeGen.vue') },
          { path: 'creative', name: 'Creative', component: () => import('@/views/workflow/Creative.vue') }
        ]
      },
      {
        path: 'projects',
        name: 'Projects',
        component: () => import('@/views/Projects.vue'),
        children: [
          { path: 'files', name: 'ProjectFiles', component: () => import('@/views/projects/Files.vue') },
          { path: 'progress', name: 'ProjectProgress', component: () => import('@/views/projects/Progress.vue') },
          { path: 'batch', name: 'BatchProcess', component: () => import('@/views/projects/BatchProcess.vue') },
          { path: 'knowledge', name: 'KnowledgeBase', component: () => import('@/views/projects/KnowledgeBase.vue') }
        ]
      },
      {
        path: 'design',
        name: 'Design',
        component: () => import('@/views/Design.vue'),
        children: [
          { path: 'assets', name: 'CreativeAssets', component: () => import('@/views/design/Assets.vue') },
          { path: 'system', name: 'DesignSystem', component: () => import('@/views/design/DesignSystem.vue') },
          { path: 'image-gen', name: 'ImageGen', component: () => import('@/views/design/ImageGen.vue') },
          { path: 'video-gen', name: 'VideoGen', component: () => import('@/views/design/VideoGen.vue') }
        ]
      },
      {
        path: 'dev',
        name: 'Dev',
        component: () => import('@/views/Dev.vue'),
        children: [
          { path: 'code', name: 'CodeTool', component: () => import('@/views/dev/CodeTool.vue') },
          { path: 'api', name: 'APIManagement', component: () => import('@/views/dev/ApiManagement.vue') },
          { path: 'architecture', name: 'Architecture', component: () => import('@/views/dev/Architecture.vue') },
          { path: 'models', name: 'Models', component: () => import('@/views/dev/Models.vue') }
        ]
      },
      {
        path: 'productivity',
        name: 'Productivity',
        component: () => import('@/views/Productivity.vue'),
        children: [
          { path: 'seo', name: 'SEOArticle', component: () => import('@/views/productivity/SEOArticle.vue') },
          { path: 'prd', name: 'PRD', component: () => import('@/views/productivity/PRD.vue') },
          { path: 'react', name: 'ReactComponent', component: () => import('@/views/productivity/ReactComponent.vue') },
          { path: 'analysis', name: 'DataAnalysis', component: () => import('@/views/productivity/DataAnalysis.vue') }
        ]
      },
      {
        path: 'offline',
        name: 'Offline',
        component: () => import('@/views/Offline.vue'),
        children: [
          { path: 'model', name: 'OfflineModel', component: () => import('@/views/offline/Model.vue') },
          { path: 'voice', name: 'OfflineVoice', component: () => import('@/views/offline/Voice.vue') },
          { path: 'knowledge', name: 'OfflineKnowledge', component: () => import('@/views/offline/Knowledge.vue') },
          { path: 'code', name: 'OfflineCode', component: () => import('@/views/offline/Code.vue') }
        ]
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
