<template>
  <div class="progress-view">
    <div class="projects-list">
      <div v-for="project in projects" :key="project.id" class="project-card">
        <div class="project-header">
          <div class="project-info">
            <h3 class="project-name">{{ project.name }}</h3>
            <span class="project-due">截止日期: {{ project.dueDate }}</span>
          </div>
          <div class="project-progress-info">
            <span class="progress-value">{{ project.progress }}%</span>
          </div>
        </div>

        <div class="progress-bar-container">
          <el-progress :percentage="project.progress" :color="getProgressColor(project.progress)" :stroke-width="8" />
        </div>

        <div class="project-stats">
          <div class="stat-item">
            <span class="stat-label">总任务</span>
            <span class="stat-value">{{ project.totalTasks }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">已完成</span>
            <span class="stat-value completed">{{ project.completedTasks }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">剩余</span>
            <span class="stat-value">{{ project.totalTasks - project.completedTasks }}</span>
          </div>
        </div>

        <div class="task-list">
          <div v-for="task in project.tasks.slice(0, 3)" :key="task.id" class="task-item" :class="{ completed: task.completed }">
            <div class="task-checkbox" @click="toggleTask(task)">
              <Check v-if="task.completed" class="check-icon" />
            </div>
            <span class="task-name">{{ task.name }}</span>
          </div>
          <div v-if="project.tasks.length > 3" class="view-more" @click="viewProject(project)">查看全部任务 →</div>
        </div>

        <div class="project-actions">
          <el-button @click="viewProject(project)">查看详情</el-button>
          <el-button type="primary" @click="addTask(project)">添加任务</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Check } from '@element-plus/icons-vue'

const projects = ref([
  {
    id: 1,
    name: 'yunle 开发',
    dueDate: '2024-12-31',
    progress: 75,
    totalTasks: 12,
    completedTasks: 9,
    tasks: [
      { id: 1, name: '核心系统初始化', completed: true },
      { id: 2, name: '动态桌面布局', completed: true },
      { id: 3, name: '系统状态监控', completed: true },
      { id: 4, name: '语音交互配置', completed: false },
      { id: 5, name: '数据看板开发', completed: true },
      { id: 6, name: 'AI工作流实现', completed: true }
    ]
  },
  {
    id: 2,
    name: 'AI模型优化',
    dueDate: '2024-11-15',
    progress: 45,
    totalTasks: 8,
    completedTasks: 4,
    tasks: [
      { id: 7, name: '模型性能测试', completed: true },
      { id: 8, name: '参数调优', completed: true },
      { id: 9, name: '推理速度优化', completed: false },
      { id: 10, name: '文档编写', completed: false },
      { id: 11, name: '部署验证', completed: true },
      { id: 12, name: '性能报告', completed: true }
    ]
  },
  {
    id: 3,
    name: '离线功能开发',
    dueDate: '2024-12-01',
    progress: 30,
    totalTasks: 6,
    completedTasks: 2,
    tasks: [
      { id: 13, name: '离线模型加载', completed: true },
      { id: 14, name: '离线语音识别', completed: true },
      { id: 15, name: '离线知识库', completed: false },
      { id: 16, name: '离线代码生成', completed: false },
      { id: 17, name: '断网测试', completed: false },
      { id: 18, name: '数据本地化', completed: false }
    ]
  }
])

function getProgressColor(progress) {
  if (progress >= 80) return '#10b981'
  if (progress >= 50) return '#00d4ff'
  if (progress >= 30) return '#f59e0b'
  return '#ef4444'
}

function toggleTask(task) {
  task.completed = !task.completed
  const project = projects.value.find(p => p.tasks.includes(task))
  if (project) {
    project.completedTasks = project.tasks.filter(t => t.completed).length
    project.progress = Math.round((project.completedTasks / project.totalTasks) * 100)
  }
}

function viewProject(project) {
  alert(`查看项目详情: ${project.name}`)
}

function addTask(project) {
  const taskName = prompt('输入新任务名称:')
  if (taskName) {
    project.tasks.push({
      id: Date.now(),
      name: taskName,
      completed: false
    })
    project.totalTasks++
    project.progress = Math.round((project.completedTasks / project.totalTasks) * 100)
  }
}
</script>

<style scoped>
.progress-view {
  padding: 20px;
}

.projects-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.project-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 25px;
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.project-info {
  flex: 1;
}

.project-name {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 5px;
}

.project-due {
  font-size: 12px;
  color: var(--text-muted);
}

.progress-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--accent-primary);
}

.progress-bar-container {
  margin-bottom: 20px;
}

.project-stats {
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-color);
}

.stat-item {
  text-align: center;
}

.stat-label {
  font-size: 12px;
  color: var(--text-muted);
  display: block;
  margin-bottom: 5px;
}

.stat-value {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.stat-value.completed {
  color: var(--accent-success);
}

.task-list {
  margin-bottom: 20px;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid var(--border-color);
}

.task-item:last-child {
  border-bottom: none;
}

.task-item.completed .task-name {
  text-decoration: line-through;
  color: var(--text-muted);
}

.task-checkbox {
  width: 20px;
  height: 20px;
  border: 2px solid var(--border-color);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.task-item.completed .task-checkbox {
  background: var(--accent-success);
  border-color: var(--accent-success);
}

.check-icon {
  width: 14px;
  height: 14px;
  color: white;
}

.task-name {
  font-size: 13px;
  color: var(--text-secondary);
}

.view-more {
  padding: 10px 0;
  font-size: 12px;
  color: var(--accent-primary);
  cursor: pointer;
  text-align: right;
}

.project-actions {
  display: flex;
  gap: 10px;
}

@media (max-width: 1024px) {
  .projects-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .projects-list {
    grid-template-columns: 1fr;
  }
}
</style>