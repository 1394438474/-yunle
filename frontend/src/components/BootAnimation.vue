<template>
  <div class="boot-screen">
    <div class="boot-content" :class="phase">
      <div class="animation-stage">
        <div v-if="phase === 'ball'" class="ball-container">
          <div class="glow-ball"></div>
          <div class="ball-ring"></div>
        </div>

        <div v-if="phase === 'infinity'" class="infinity-container">
          <svg viewBox="0 0 200 100" class="infinity-svg">
            <defs>
              <linearGradient id="infinityGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:var(--accent-primary)" />
                <stop offset="100%" style="stop-color:var(--accent-secondary)" />
              </linearGradient>
            </defs>
            <path 
              class="infinity-path"
              d="M50,50 C50,20 80,10 100,50 C80,90 50,80 50,50 M150,50 C150,20 120,10 100,50 C120,90 150,80 150,50"
              fill="none"
              stroke="url(#infinityGradient)"
              stroke-width="4"
            />
          </svg>
          <div class="infinity-particles">
            <div v-for="i in 6" :key="i" class="inf-particle" :style="{ '--delay': i * 0.2 + 's', '--angle': (i * 60) + 'deg' }"></div>
          </div>
        </div>

        <div v-if="phase === 'logo'" class="logo-container">
          <div class="logo-ring"></div>
          <div class="logo-core"></div>
          <div class="logo-particles">
            <div v-for="i in 8" :key="i" class="particle" :style="{ '--delay': i * 0.1 + 's' }"></div>
          </div>
        </div>

        <div v-if="phase === 'progress'" class="logo-final">
          <div class="logo-icon">
            <div class="logo-ring"></div>
            <div class="logo-core"></div>
          </div>
          <div class="boot-title">
            <span class="title-text">yunle</span>
          </div>
          <div class="boot-subtitle">Enterprise Operating System</div>
        </div>
      </div>

      <div v-if="phase === 'progress'" class="boot-progress">
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: progress + '%' }"></div>
          <div class="progress-glow"></div>
        </div>
        <div class="progress-text">{{ progressText }}</div>
        <div class="progress-percent">{{ progress }}%</div>
      </div>

      <div v-if="phase === 'progress'" class="boot-features">
        <div v-for="(feature, index) in features" :key="feature" class="feature-item" :style="{ '--delay': (index + 1) * 0.2 + 's' }">
          <component :is="feature.icon" class="feature-icon" />
          <span>{{ feature.text }}</span>
        </div>
      </div>
    </div>
    
    <div class="boot-bg">
      <div v-for="i in 30" :key="i" class="bg-particle" :style="{ 
        '--x': Math.random() * 100 + '%', 
        '--y': Math.random() * 100 + '%',
        '--size': Math.random() * 6 + 2 + 'px',
        '--duration': Math.random() * 15 + 10 + 's',
        '--delay': Math.random() * 10 + 's',
        '--opacity': Math.random() * 0.5 + 0.1
      }"></div>
      <div class="bg-grid"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Cpu, Connection, Lock, Star, DataLine, MagicStick } from '@element-plus/icons-vue'

const emit = defineEmits(['complete'])

const phase = ref('ball')
const progress = ref(0)
const progressText = ref('正在初始化...')

const features = [
  { icon: Cpu, text: 'AI引擎' },
  { icon: Connection, text: '实时数据' },
  { icon: Lock, text: '安全防护' },
  { icon: Star, text: '高效性能' },
  { icon: DataLine, text: '模块化架构' },
  { icon: MagicStick, text: '智能交互' }
]

const progressSteps = [
  { text: '正在初始化核心系统...', duration: 500 },
  { text: '加载AI引擎模块...', duration: 400 },
  { text: '连接实时数据服务...', duration: 400 },
  { text: '启动安全防护系统...', duration: 400 },
  { text: '初始化用户界面...', duration: 500 },
  { text: '准备就绪', duration: 300 }
]

onMounted(() => {
  setTimeout(() => {
    phase.value = 'infinity'
  }, 1500)

  setTimeout(() => {
    phase.value = 'logo'
  }, 3000)

  setTimeout(() => {
    phase.value = 'progress'
    startProgress()
  }, 4500)
})

function startProgress() {
  let currentStep = 0
  
  function runStep() {
    if (currentStep < progressSteps.length) {
      progressText.value = progressSteps[currentStep].text
      const stepProgress = (currentStep + 1) * (100 / progressSteps.length)
      
      const startTime = Date.now()
      const startProgress = progress.value
      
      function animate() {
        const elapsed = Date.now() - startTime
        const progressRatio = Math.min(elapsed / progressSteps[currentStep].duration, 1)
        const eased = 1 - Math.pow(1 - progressRatio, 3)
        
        progress.value = startProgress + (stepProgress - startProgress) * eased
        
        if (progressRatio < 1) {
          requestAnimationFrame(animate)
        } else {
          currentStep++
          setTimeout(runStep, 150)
        }
      }
      
      animate()
    } else {
      setTimeout(() => {
        emit('complete')
      }, 800)
    }
  }
  
  runStep()
}
</script>

<style scoped>
.boot-screen {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: var(--bg-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  overflow: hidden;
}

.boot-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.bg-particle {
  position: absolute;
  left: var(--x);
  top: var(--y);
  width: var(--size);
  height: var(--size);
  background: var(--accent-primary);
  border-radius: 50%;
  opacity: var(--opacity);
  animation: bgFloat var(--duration) ease-in-out var(--delay) infinite;
}

@keyframes bgFloat {
  0%, 100% { transform: translateY(0) translateX(0); opacity: var(--opacity); }
  50% { transform: translateY(-80px) translateX(30px); opacity: calc(var(--opacity) * 1.5); }
}

.bg-grid {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  animation: gridMove 20s linear infinite;
}

@keyframes gridMove {
  0% { transform: translate(0, 0); }
  100% { transform: translate(50px, 50px); }
}

.boot-content {
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.animation-stage {
  width: 200px;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 40px;
}

.ball-container {
  position: relative;
  width: 60px;
  height: 60px;
  animation: ballPulse 1.5s ease-in-out;
}

@keyframes ballPulse {
  0% { transform: scale(0); opacity: 0; }
  20% { transform: scale(1); opacity: 1; }
  80% { transform: scale(1); opacity: 1; }
  100% { transform: scale(1.5); opacity: 0; }
}

.glow-ball {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border-radius: 50%;
  transform: translate(-50%, -50%);
  animation: ballRotate 1s linear infinite;
  box-shadow: 0 0 40px var(--accent-primary), 0 0 80px var(--accent-secondary);
}

@keyframes ballRotate {
  0% { transform: translate(-50%, -50%) rotate(0deg) scale(1); }
  50% { transform: translate(-50%, -50%) rotate(180deg) scale(1.1); }
  100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); }
}

.ball-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 70px;
  height: 70px;
  border: 2px solid var(--accent-primary);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  animation: ringExpand 1.5s ease-out infinite;
  opacity: 0.6;
}

@keyframes ringExpand {
  0% { transform: translate(-50%, -50%) scale(0.8); opacity: 1; }
  100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
}

.infinity-container {
  position: relative;
  width: 180px;
  height: 100px;
  animation: infinityAppear 1.5s ease-out;
}

@keyframes infinityAppear {
  0% { transform: scale(0.5) rotate(180deg); opacity: 0; }
  50% { transform: scale(1.1) rotate(0deg); opacity: 1; }
  100% { transform: scale(1) rotate(0deg); opacity: 0; }
}

.infinity-svg {
  width: 100%;
  height: 100%;
}

.infinity-path {
  stroke-dasharray: 300;
  stroke-dashoffset: 300;
  animation: drawInfinity 1s ease-out forwards;
}

@keyframes drawInfinity {
  0% { stroke-dashoffset: 300; }
  100% { stroke-dashoffset: 0; }
}

.infinity-particles {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100%;
  height: 100%;
  transform: translate(-50%, -50%);
}

.inf-particle {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 6px;
  height: 6px;
  background: var(--accent-primary);
  border-radius: 50%;
  animation: infParticleOrbit 1.5s ease-in-out var(--delay) infinite;
}

@keyframes infParticleOrbit {
  0% { transform: translate(-50%, -50%) rotate(var(--angle)) translateX(60px); opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { transform: translate(-50%, -50%) rotate(calc(var(--angle) + 360deg)) translateX(80px); opacity: 0; }
}

.logo-container {
  position: relative;
  width: 140px;
  height: 140px;
  animation: logoForm 1.5s ease-out;
}

@keyframes logoForm {
  0% { transform: scale(0); opacity: 0; }
  30% { transform: scale(1.2); opacity: 1; }
  100% { transform: scale(1); opacity: 0; }
}

.logo-container .logo-ring {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: 3px solid var(--accent-primary);
  border-radius: 50%;
  animation: ringRotate 1s linear infinite;
}

@keyframes ringRotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.logo-container .logo-ring::before {
  content: '';
  position: absolute;
  top: -5px;
  left: 50%;
  width: 12px;
  height: 12px;
  background: var(--accent-primary);
  border-radius: 50%;
  transform: translateX(-50%);
  box-shadow: 0 0 30px var(--accent-primary);
}

.logo-container .logo-core {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border-radius: 50%;
  transform: translate(-50%, -50%);
  animation: coreExpand 1.5s ease-out;
  box-shadow: 0 0 60px rgba(0, 212, 255, 0.8), 0 0 120px rgba(124, 58, 237, 0.5);
}

@keyframes coreExpand {
  0% { transform: translate(-50%, -50%) scale(0); }
  50% { transform: translate(-50%, -50%) scale(1.2); }
  100% { transform: translate(-50%, -50%) scale(1); }
}

.logo-container .logo-particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.logo-container .particle {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 5px;
  height: 5px;
  background: var(--accent-primary);
  border-radius: 50%;
  animation: particleBurst 1.5s ease-out var(--delay) forwards;
}

@keyframes particleBurst {
  0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
  50% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
  100% { transform: translate(-50%, -50%) rotate(calc(var(--delay) * 1000deg)) translateX(100px) scale(0); opacity: 0; }
}

.logo-final {
  text-align: center;
  animation: logoFinalAppear 0.8s ease-out forwards;
}

@keyframes logoFinalAppear {
  0% { transform: translateY(30px); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
}

.logo-icon {
  position: relative;
  width: 80px;
  height: 80px;
  margin: 0 auto 30px;
}

.logo-icon .logo-ring {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: 2px solid var(--accent-primary);
  border-radius: 50%;
  animation: ringPulse 2s ease-in-out infinite;
}

@keyframes ringPulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.7; }
}

.logo-icon .logo-ring::before {
  content: '';
  position: absolute;
  top: -3px;
  left: 50%;
  width: 8px;
  height: 8px;
  background: var(--accent-primary);
  border-radius: 50%;
  transform: translateX(-50%);
  box-shadow: 0 0 20px var(--accent-primary);
}

.logo-icon .logo-core {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 35px;
  height: 35px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border-radius: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 30px rgba(0, 212, 255, 0.6);
}

.boot-title {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 12px;
}

.title-text {
  font-size: 56px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 6px;
  animation: titleGlow 3s ease-in-out infinite;
}

@keyframes titleGlow {
  0%, 100% { filter: drop-shadow(0 0 20px rgba(0, 212, 255, 0.3)); }
  50% { filter: drop-shadow(0 0 40px rgba(0, 212, 255, 0.6)); }
}

.title-sub {
  font-size: 28px;
  font-weight: 500;
  color: var(--accent-primary);
}

.boot-subtitle {
  font-size: 14px;
  color: var(--text-muted);
  letter-spacing: 3px;
  margin-bottom: 40px;
}

.boot-progress {
  width: 400px;
  animation: progressSlideUp 0.6s ease-out 0.3s forwards;
  opacity: 0;
}

@keyframes progressSlideUp {
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.progress-bar {
  position: relative;
  height: 8px;
  background: var(--bg-secondary);
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));
  border-radius: 4px;
  transition: width 0.1s ease;
  position: relative;
}

.progress-fill::after {
  content: '';
  position: absolute;
  right: 0;
  top: 0;
  width: 30px;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.6));
  animation: shimmer 1.5s ease-in-out infinite;
}

@keyframes shimmer {
  0%, 100% { transform: translateX(-30px); }
  50% { transform: translateX(0); }
}

.progress-glow {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.4), transparent);
  animation: glowMove 2s ease-in-out infinite;
}

@keyframes glowMove {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.progress-text {
  font-size: 13px;
  color: var(--text-secondary);
  margin-top: 12px;
  text-align: center;
}

.progress-percent {
  font-size: 18px;
  font-weight: 600;
  color: var(--accent-primary);
  text-align: center;
  margin-top: 6px;
}

.boot-features {
  display: flex;
  gap: 40px;
  margin-top: 30px;
}

.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  opacity: 0;
  animation: featureFadeIn 0.5s ease-out var(--delay) forwards;
}

@keyframes featureFadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.feature-icon {
  width: 28px;
  height: 28px;
  color: var(--accent-primary);
}

.feature-item span {
  font-size: 12px;
  color: var(--text-muted);
}
</style>