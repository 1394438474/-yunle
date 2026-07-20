<template>
  <div class="launcher">
    <div class="launcher-bg">
      <div class="bg-layer bg-gradient"></div>
      <div class="bg-layer bg-grid"></div>
      <div class="bg-layer bg-particles">
        <div v-for="i in 60" :key="i" class="particle" :style="{ 
          '--x': Math.random() * 100 + '%', 
          '--y': Math.random() * 100 + '%',
          '--size': Math.random() * 4 + 1 + 'px',
          '--duration': Math.random() * 15 + 10 + 's',
          '--delay': Math.random() * 10 + 's',
          '--opacity': Math.random() * 0.4 + 0.1
        }"></div>
      </div>
      <div class="bg-layer bg-glow-orbs">
        <div class="glow-orb orb-1"></div>
        <div class="glow-orb orb-2"></div>
        <div class="glow-orb orb-3"></div>
      </div>
    </div>

    <div class="launcher-container">
      <Transition name="fade" mode="out-in">
        <div v-if="!isDispatched" class="launcher-initial" key="initial">
          <div class="initial-content">
            <div class="logo-section">
              <div class="logo-container">
                <div class="logo-ring"></div>
                <div class="logo-ring-inner"></div>
                <div class="logo-core"></div>
                <div class="logo-particles">
                  <div v-for="i in 12" :key="i" class="logo-particle" :style="{ '--angle': (i * 30) + 'deg', '--delay': (i * 0.1) + 's' }"></div>
                </div>
              </div>
            </div>
            
            <div class="text-section">
              <div class="launcher-title">yunle</div>
              <div class="launcher-subtitle">Enterprise Command Center</div>
              <div class="launcher-version">v2.0.0 | 系统就绪</div>
            </div>

            <div class="stats-preview">
              <div class="stat-item">
                <div class="stat-icon-wrapper"><Monitor class="stat-icon" /></div>
                <span class="stat-label">桌面模块</span>
              </div>
              <div class="stat-item">
                <div class="stat-icon-wrapper"><Cpu class="stat-icon" /></div>
                <span class="stat-label">系统监控</span>
              </div>
              <div class="stat-item">
                <div class="stat-icon-wrapper"><Grid class="stat-icon" /></div>
                <span class="stat-label">数据看板</span>
              </div>
              <div class="stat-item">
                <div class="stat-icon-wrapper"><MagicStick class="stat-icon" /></div>
                <span class="stat-label">AI助手</span>
              </div>
            </div>

            <button class="control-btn" @click="dispatch">
              <div class="btn-ring btn-ring-1"></div>
              <div class="btn-ring btn-ring-2"></div>
              <div class="btn-core">
                <Star class="btn-icon" />
                <span>总控</span>
              </div>
              <div class="btn-pulse"></div>
            </button>
            
            <div class="launcher-tip">
              <span class="tip-icon">⚡</span>
              <span>点击总控进入系统管理中心</span>
            </div>
          </div>

          <div class="system-info-bar">
            <div class="info-item">
              <span class="info-icon">🌐</span>
              <span>网络: 已连接</span>
            </div>
            <div class="info-item">
              <span class="info-icon">🔒</span>
              <span>安全: 已认证</span>
            </div>
            <div class="info-item">
              <span class="info-icon">💾</span>
              <span>存储: 85%可用</span>
            </div>
            <div class="info-item">
              <span class="info-icon">📊</span>
              <span>负载: 正常</span>
            </div>
          </div>
        </div>

        <div v-else class="dispatch-wrapper" key="dispatch">
          <div class="dispatch-center">
            <div class="center-glow"></div>
            <div class="center-core"></div>
            <div class="center-pulse"></div>
          </div>
          <div class="dispatch-container">
            <div 
              v-for="(module, index) in modules" 
              :key="module.name"
              class="module-card"
              :style="getCardStyle(index)"
              @click="navigate(module.route)"
            >
              <div class="card-glow" :style="{ '--glow-color': module.accent }"></div>
              <div class="card-border" :style="{ '--accent': module.accent }"></div>
              <div class="card-content">
                <div class="card-icon-wrapper" :style="{ '--accent': module.accent }">
                  <component :is="module.icon" class="card-icon" />
                </div>
                <div class="card-info">
                  <span class="card-name">{{ module.name }}</span>
                  <span class="card-desc">{{ module.description }}</span>
                </div>
                <div class="card-arrow">
                  <ArrowRight class="arrow-icon" />
                </div>
              </div>
              <div class="card-shine"></div>
            </div>
          </div>
        </div>
      </Transition>
    </div>

    <Transition name="slide-up">
      <div v-if="isDispatched" class="control-bar">
        <button class="collapse-btn" @click="collapse">
          <ArrowLeft class="collapse-icon" />
          <span>收回</span>
        </button>
        <div class="control-hint">点击模块卡片进入对应页面</div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import {
  Monitor, Setting, Grid, Connection, Folder, Brush, Cpu, Briefcase,
  Star, ArrowRight, ArrowLeft, MagicStick
} from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isDispatched = ref(false)

const modules = [
  { name: '桌面', description: '主控制台', icon: Monitor, route: '/desktop', accent: '#00d4ff' },
  { name: '系统', description: '系统管理', icon: Setting, route: '/system', accent: '#10b981' },
  { name: '数据看板', description: '实时数据', icon: Grid, route: '/dashboard', accent: '#8b5cf6' },
  { name: 'AI工作流', description: '智能助手', icon: Connection, route: '/workflow', accent: '#f59e0b' },
  { name: '项目管理', description: '文件管理', icon: Folder, route: '/projects', accent: '#ef4444' },
  { name: '创意设计', description: '设计工具', icon: Brush, route: '/design', accent: '#ec4899' },
  { name: '技术开发', description: '开发工具', icon: Cpu, route: '/dev', accent: '#3b82f6' },
  { name: '办公效率', description: '生产力工具', icon: Briefcase, route: '/productivity', accent: '#14b8a6' }
]

const positions = [
  { x: -320, y: -180 },
  { x: -140, y: -260 },
  { x: 140, y: -260 },
  { x: 320, y: -180 },
  { x: -320, y: 180 },
  { x: -140, y: 260 },
  { x: 140, y: 260 },
  { x: 320, y: 180 }
]

function getCardStyle(index) {
  const pos = positions[index]
  return {
    '--x': pos.x + 'px',
    '--y': pos.y + 'px',
    '--accent': modules[index].accent
  }
}

function dispatch() {
  isDispatched.value = true
}

function collapse() {
  isDispatched.value = false
}

function navigate(route) {
  router.push(route)
}
</script>

<style scoped>
.launcher {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.launcher-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.bg-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.bg-gradient {
  background: 
    radial-gradient(ellipse at 20% 20%, rgba(0, 212, 255, 0.12) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 80%, rgba(124, 58, 237, 0.12) 0%, transparent 50%),
    radial-gradient(ellipse at 50% 50%, rgba(0, 212, 255, 0.03) 0%, transparent 70%);
}

.bg-grid {
  background-image: 
    linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  animation: gridMove 30s linear infinite;
}

@keyframes gridMove {
  0% { transform: translate(0, 0); }
  100% { transform: translate(50px, 50px); }
}

.bg-particles .particle {
  position: absolute;
  left: var(--x);
  top: var(--y);
  width: var(--size);
  height: var(--size);
  background: var(--accent-primary);
  border-radius: 50%;
  opacity: var(--opacity);
  animation: float var(--duration) ease-in-out var(--delay) infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0) translateX(0); opacity: var(--opacity); }
  50% { transform: translateY(-80px) translateX(30px); opacity: calc(var(--opacity) * 1.5); }
}

.bg-glow-orbs {
  overflow: hidden;
}

.glow-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.3;
}

.orb-1 {
  width: 600px;
  height: 600px;
  top: -200px;
  left: -200px;
  background: var(--accent-primary);
  animation: orbMove1 20s ease-in-out infinite;
}

.orb-2 {
  width: 500px;
  height: 500px;
  bottom: -150px;
  right: -150px;
  background: var(--accent-secondary);
  animation: orbMove2 25s ease-in-out infinite;
}

.orb-3 {
  width: 400px;
  height: 400px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 212, 255, 0.2);
  animation: orbPulse 15s ease-in-out infinite;
}

@keyframes orbMove1 {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(100px, 50px); }
}

@keyframes orbMove2 {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(-80px, -60px); }
}

@keyframes orbPulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.3; }
  50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.4; }
}

.launcher-container {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.launcher-initial {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  z-index: 10;
  position: relative;
}

.initial-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
}

.logo-section {
  margin-bottom: 20px;
}

.logo-container {
  position: relative;
  width: 200px;
  height: 200px;
}

.logo-ring {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: 2px solid var(--accent-primary);
  border-radius: 50%;
  animation: ringRotate 3s linear infinite;
}

.logo-ring-inner {
  position: absolute;
  top: 15px;
  left: 15px;
  width: calc(100% - 30px);
  height: calc(100% - 30px);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 50%;
  animation: ringRotate 4s linear infinite reverse;
}

@keyframes ringRotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.logo-ring::before {
  content: '';
  position: absolute;
  top: -4px;
  left: 50%;
  width: 10px;
  height: 10px;
  background: var(--accent-primary);
  border-radius: 50%;
  transform: translateX(-50%);
  box-shadow: 0 0 20px var(--accent-primary);
}

.logo-core {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border-radius: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 100px rgba(0, 212, 255, 0.6), 0 0 200px rgba(124, 58, 237, 0.3);
  animation: corePulse 4s ease-in-out infinite;
}

@keyframes corePulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); }
  50% { transform: translate(-50%, -50%) scale(1.08); }
}

.logo-particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.logo-particle {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 4px;
  height: 4px;
  background: var(--accent-primary);
  border-radius: 50%;
  animation: orbit 4s ease-in-out var(--delay) infinite;
}

@keyframes orbit {
  0% { transform: translate(-50%, -50%) rotate(0deg) translateX(100px); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translate(-50%, -50%) rotate(360deg) translateX(100px); opacity: 0; }
}

.text-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.launcher-title {
  font-size: 64px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 12px;
  animation: titleGlow 4s ease-in-out infinite;
}

@keyframes titleGlow {
  0%, 100% { filter: drop-shadow(0 0 20px rgba(0, 212, 255, 0.3)); }
  50% { filter: drop-shadow(0 0 50px rgba(0, 212, 255, 0.6)); }
}

.launcher-subtitle {
  font-size: 18px;
  color: var(--text-muted);
  letter-spacing: 8px;
}

.launcher-version {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
  letter-spacing: 2px;
}

.stats-preview {
  display: flex;
  gap: 40px;
  padding: 20px 40px;
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.stat-icon-wrapper {
  width: 40px;
  height: 40px;
  background: rgba(0, 212, 255, 0.1);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-icon {
  width: 20px;
  height: 20px;
  color: var(--accent-primary);
}

.stat-label {
  font-size: 11px;
  color: var(--text-muted);
}

.control-btn {
  position: relative;
  width: 160px;
  height: 160px;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.control-btn:hover {
  transform: scale(1.05);
}

.btn-ring {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: 2px solid var(--accent-primary);
  border-radius: 50%;
}

.btn-ring-1 {
  animation: btnRingPulse1 2s ease-out infinite;
}

.btn-ring-2 {
  animation: btnRingPulse2 2.5s ease-out infinite;
}

@keyframes btnRingPulse1 {
  0% { transform: scale(1); opacity: 1; }
  100% { transform: scale(1.6); opacity: 0; }
}

@keyframes btnRingPulse2 {
  0% { transform: scale(1); opacity: 1; }
  100% { transform: scale(1.8); opacity: 0; }
}

.btn-core {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 110px;
  height: 110px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border-radius: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  box-shadow: 0 15px 50px rgba(0, 212, 255, 0.4);
  transition: all 0.3s ease;
}

.control-btn:hover .btn-core {
  box-shadow: 0 20px 70px rgba(0, 212, 255, 0.6);
}

.btn-icon {
  width: 36px;
  height: 36px;
  color: white;
}

.btn-core span {
  font-size: 20px;
  font-weight: 700;
  color: white;
  letter-spacing: 3px;
}

.btn-pulse {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 140px;
  height: 140px;
  background: radial-gradient(circle, rgba(0, 212, 255, 0.25) 0%, transparent 70%);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  animation: btnPulse 2s ease-in-out infinite;
}

@keyframes btnPulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
  50% { transform: translate(-50%, -50%) scale(1.3); opacity: 0; }
}

.launcher-tip {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: var(--text-muted);
  animation: tipFade 2s ease-in-out infinite;
}

.tip-icon {
  font-size: 16px;
}

@keyframes tipFade {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

.system-info-bar {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 40px;
  padding: 12px 30px;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(20px);
  border-radius: 25px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.info-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--text-secondary);
}

.info-icon {
  font-size: 14px;
}

.dispatch-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: dispatchFadeIn 0.4s ease-out;
}

@keyframes dispatchFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.dispatch-center {
  position: absolute;
  width: 140px;
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.center-glow {
  position: absolute;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, rgba(0, 212, 255, 0.3) 0%, transparent 70%);
  border-radius: 50%;
  animation: centerPulse 1.5s ease-in-out infinite;
}

.center-core {
  width: 30px;
  height: 30px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border-radius: 50%;
  box-shadow: 0 0 30px var(--accent-primary);
  z-index: 1;
}

.center-pulse {
  position: absolute;
  width: 30px;
  height: 30px;
  background: var(--accent-primary);
  border-radius: 50%;
  animation: centerRipple 1.5s ease-out infinite;
}

@keyframes centerPulse {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.6); opacity: 0.2; }
}

@keyframes centerRipple {
  0% { transform: scale(0.5); opacity: 1; }
  100% { transform: scale(6); opacity: 0; }
}

.dispatch-container {
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.module-card {
  position: absolute;
  width: 190px;
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  border-radius: var(--radius-xl);
  overflow: hidden;
  cursor: pointer;
  transform: translate(0, 0) scale(0);
  opacity: 0;
  animation: cardExpand 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

@keyframes cardExpand {
  0% {
    transform: translate(0, 0) scale(0);
    opacity: 0;
  }
  100% {
    transform: translate(var(--x), var(--y)) scale(1);
    opacity: 1;
  }
}

.module-card:hover {
  transform: translate(var(--x), var(--y)) scale(1.08) !important;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.35), 0 0 40px var(--glow-color);
}

.card-glow {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at center, var(--glow-color) 0%, transparent 70%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.module-card:hover .card-glow {
  opacity: 0.08;
}

.card-border {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border: 1px solid var(--accent);
  border-radius: var(--radius-xl);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.module-card:hover .card-border {
  opacity: 0.3;
}

.card-content {
  position: relative;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.card-icon-wrapper {
  width: 55px;
  height: 55px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.module-card:hover .card-icon-wrapper {
  background: var(--accent);
}

.card-icon {
  width: 30px;
  height: 30px;
  color: var(--accent-primary);
  transition: color 0.3s ease;
}

.module-card:hover .card-icon {
  color: white;
}

.card-info {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.card-name {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.card-desc {
  font-size: 12px;
  color: var(--text-muted);
}

.card-arrow {
  position: absolute;
  top: 22px;
  right: 22px;
  opacity: 0;
  transition: all 0.3s ease;
}

.module-card:hover .card-arrow {
  opacity: 1;
  transform: translateX(5px);
}

.arrow-icon {
  width: 18px;
  height: 18px;
  color: var(--accent-primary);
}

.card-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  transform: skewX(-20deg);
  transition: left 0.5s ease;
}

.module-card:hover .card-shine {
  left: 150%;
}

.control-bar {
  position: fixed;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.collapse-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 35px;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: var(--radius-xl);
  color: var(--text-primary);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.collapse-btn:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: var(--accent-primary);
  transform: translateX(-50%) translateY(-3px);
  box-shadow: 0 15px 40px rgba(0, 212, 255, 0.2);
}

.collapse-icon {
  width: 20px;
  height: 20px;
}

.control-hint {
  font-size: 12px;
  color: var(--text-muted);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.5s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(30px);
}
</style>