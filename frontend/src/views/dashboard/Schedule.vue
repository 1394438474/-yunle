<template>
  <div class="schedule-view">
    <div class="view-layout">
      <div class="left-panel">
        <div class="current-time-card">
          <div class="time-display">
            <span class="time-value">{{ currentTime }}</span>
            <span class="date-value">{{ currentDate }}</span>
          </div>
        </div>
        
        <div class="todo-card">
          <div class="card-header">
            <h3 class="card-title">今日待办</h3>
            <button class="add-btn" @click="showAddModal = true">
              <Plus class="add-icon" />
            </button>
          </div>
          <div class="todo-list">
            <div v-for="todo in scheduleStore.todos" :key="todo.id" class="todo-item" :class="{ completed: todo.completed }">
              <button class="check-btn" @click="scheduleStore.toggleTodo(todo.id)">
                <Check v-if="todo.completed" class="check-icon" />
              </button>
              <div class="todo-content">
                <span class="todo-title">{{ todo.title }}</span>
                <span class="todo-time">{{ todo.time }}</span>
              </div>
              <button class="delete-btn" @click="scheduleStore.deleteTodo(todo.id)">
                <Delete class="delete-icon" />
              </button>
            </div>
          </div>
          <div class="todo-summary">
            <span class="completed-count">{{ scheduleStore.completedCount() }} 已完成</span>
            <span class="divider">|</span>
            <span class="pending-count">{{ scheduleStore.pendingCount() }} 待完成</span>
          </div>
        </div>
        
        <div class="events-card">
          <div class="card-header">
            <h3 class="card-title">今日日程</h3>
          </div>
          <div class="events-list">
            <div v-for="event in todayEvents" :key="event.id" class="event-item">
              <div class="event-time">
                <span class="time-start">{{ event.start }}</span>
                <span class="time-divider">-</span>
                <span class="time-end">{{ event.end }}</span>
              </div>
              <div class="event-info">
                <span class="event-title">{{ event.title }}</span>
                <span class="event-location">{{ event.location }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="right-panel">
        <div class="calendar-card">
          <div class="card-header">
            <h3 class="card-title">日历</h3>
            <div class="calendar-nav">
              <button class="nav-btn" @click="prevMonth">
                <ArrowLeft class="nav-icon" />
              </button>
              <span class="current-month">{{ currentMonth }}</span>
              <button class="nav-btn" @click="nextMonth">
                <ArrowRight class="nav-icon" />
              </button>
            </div>
          </div>
          <div class="calendar-grid">
            <div class="weekdays">
              <span v-for="day in weekdays" :key="day">{{ day }}</span>
            </div>
            <div class="days">
              <div 
                v-for="(day, index) in calendarDays" 
                :key="index" 
                class="day-item"
                :class="{ 
                  'other-month': !day.isCurrentMonth,
                  'today': day.isToday,
                  'selected': day.date === selectedDate
                }"
                @click="selectDate(day.date)"
              >
                {{ day.day }}
              </div>
            </div>
          </div>
        </div>
        
        <div class="add-event-card">
          <div class="card-header">
            <h3 class="card-title">添加日程</h3>
          </div>
          <form class="event-form" @submit.prevent="addEvent">
            <div class="form-group">
              <label class="form-label">标题</label>
              <input type="text" v-model="newEvent.title" class="form-input" placeholder="输入日程标题" />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">开始时间</label>
                <input type="time" v-model="newEvent.start" class="form-input" />
              </div>
              <div class="form-group">
                <label class="form-label">结束时间</label>
                <input type="time" v-model="newEvent.end" class="form-input" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">地点</label>
              <input type="text" v-model="newEvent.location" class="form-input" placeholder="输入地点" />
            </div>
            <button type="submit" class="submit-btn">
              添加日程
            </button>
          </form>
        </div>
      </div>
    </div>
    
    <div class="modal-overlay" v-if="showAddModal" @click.self="showAddModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title">添加待办</h3>
          <button class="close-btn" @click="showAddModal = false">
            <Close class="close-icon" />
          </button>
        </div>
        <form class="modal-form" @submit.prevent="addTodo">
          <div class="form-group">
            <label class="form-label">待办事项</label>
            <input type="text" v-model="newTodo.title" class="form-input" placeholder="输入待办事项" />
          </div>
          <div class="form-group">
            <label class="form-label">时间</label>
            <input type="time" v-model="newTodo.time" class="form-input" />
          </div>
          <button type="submit" class="submit-btn">添加</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, reactive } from 'vue'
import { useScheduleStore } from '@/stores/schedule'
import { Plus, Check, Delete, ArrowLeft, ArrowRight, Close } from '@element-plus/icons-vue'

const scheduleStore = useScheduleStore()
const currentTime = ref('')
const currentDate = ref('')
const currentMonth = ref('')
const selectedDate = ref(new Date().toISOString().split('T')[0])
const showAddModal = ref(false)

const newTodo = reactive({
  title: '',
  time: '12:00'
})

const newEvent = reactive({
  title: '',
  start: '09:00',
  end: '10:00',
  location: ''
})

const weekdays = ['日', '一', '二', '三', '四', '五', '六']
const currentDateObj = ref(new Date())

let timeTimer = null

const todayEvents = computed(() => {
  const today = new Date().toISOString().split('T')[0]
  return scheduleStore.events.filter(e => e.date === today)
})

const calendarDays = computed(() => {
  const year = currentDateObj.value.getFullYear()
  const month = currentDateObj.value.getMonth()
  
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const daysInMonth = lastDay.getDate()
  const startDay = firstDay.getDay()
  
  const days = []
  
  for (let i = startDay - 1; i >= 0; i--) {
    const date = new Date(year, month, -i)
    days.push({
      day: date.getDate(),
      date: date.toISOString().split('T')[0],
      isCurrentMonth: false,
      isToday: false
    })
  }
  
  const today = new Date().toISOString().split('T')[0]
  
  for (let i = 1; i <= daysInMonth; i++) {
    const date = new Date(year, month, i).toISOString().split('T')[0]
    days.push({
      day: i,
      date,
      isCurrentMonth: true,
      isToday: date === today
    })
  }
  
  const remainingDays = 42 - days.length
  for (let i = 1; i <= remainingDays; i++) {
    const date = new Date(year, month + 1, i)
    days.push({
      day: i,
      date: date.toISOString().split('T')[0],
      isCurrentMonth: false,
      isToday: false
    })
  }
  
  return days
})

function updateTime() {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  currentDate.value = now.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })
  currentMonth.value = now.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' })
}

function prevMonth() {
  currentDateObj.value = new Date(currentDateObj.value.getFullYear(), currentDateObj.value.getMonth() - 1)
  currentMonth.value = currentDateObj.value.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' })
}

function nextMonth() {
  currentDateObj.value = new Date(currentDateObj.value.getFullYear(), currentDateObj.value.getMonth() + 1)
  currentMonth.value = currentDateObj.value.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' })
}

function selectDate(date) {
  selectedDate.value = date
}

function addTodo() {
  if (newTodo.title.trim()) {
    scheduleStore.addTodo(newTodo.title, newTodo.time)
    newTodo.title = ''
    newTodo.time = '12:00'
    showAddModal.value = false
  }
}

function addEvent() {
  if (newEvent.title.trim()) {
    scheduleStore.addEvent({
      ...newEvent,
      date: selectedDate.value
    })
    newEvent.title = ''
    newEvent.start = '09:00'
    newEvent.end = '10:00'
    newEvent.location = ''
  }
}

onMounted(() => {
  updateTime()
  timeTimer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (timeTimer) clearInterval(timeTimer)
})
</script>

<style scoped>
.schedule-view {
  padding: 20px;
}

.view-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.left-panel,
.right-panel {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.current-time-card {
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(124, 58, 237, 0.1));
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 30px;
  text-align: center;
}

.time-display {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.time-value {
  font-size: 48px;
  font-weight: 700;
  color: var(--text-primary);
  font-family: 'SF Mono', 'Monaco', monospace;
}

.date-value {
  font-size: 18px;
  color: var(--text-secondary);
}

.todo-card,
.events-card,
.calendar-card,
.add-event-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.add-btn {
  width: 32px;
  height: 32px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.add-btn:hover {
  background: var(--accent-primary);
  border-color: var(--accent-primary);
  color: white;
}

.add-icon {
  width: 18px;
  height: 18px;
}

.todo-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 12px;
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  transition: all 0.3s ease;
}

.todo-item.completed {
  opacity: 0.5;
}

.todo-item.completed .todo-title {
  text-decoration: line-through;
  color: var(--text-muted);
}

.check-btn {
  width: 24px;
  height: 24px;
  background: transparent;
  border: 2px solid var(--border-color);
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.todo-item.completed .check-btn {
  background: var(--accent-success);
  border-color: var(--accent-success);
}

.check-icon {
  width: 14px;
  height: 14px;
  color: white;
}

.todo-content {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.todo-title {
  font-size: 14px;
  color: var(--text-primary);
}

.todo-time {
  font-size: 12px;
  color: var(--text-muted);
}

.delete-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 5px;
  transition: color 0.3s ease;
}

.delete-btn:hover {
  color: var(--accent-danger);
}

.delete-icon {
  width: 16px;
  height: 16px;
}

.todo-summary {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  padding-top: 15px;
  border-top: 1px solid var(--border-color);
}

.completed-count {
  font-size: 14px;
  color: var(--accent-success);
}

.divider {
  color: var(--border-color);
}

.pending-count {
  font-size: 14px;
  color: var(--accent-warning);
}

.events-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.event-item {
  display: flex;
  gap: 15px;
  padding: 15px;
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  border-left: 3px solid var(--accent-primary);
}

.event-time {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  min-width: 80px;
}

.time-start,
.time-end {
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 600;
}

.time-divider {
  color: var(--text-muted);
}

.event-info {
  flex: 1;
}

.event-title {
  font-size: 14px;
  color: var(--text-primary);
  display: block;
  margin-bottom: 5px;
}

.event-location {
  font-size: 12px;
  color: var(--text-muted);
}

.calendar-nav {
  display: flex;
  align-items: center;
  gap: 15px;
}

.nav-btn {
  width: 32px;
  height: 32px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.nav-btn:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.nav-icon {
  width: 18px;
  height: 18px;
}

.current-month {
  font-size: 14px;
  color: var(--text-primary);
}

.calendar-grid {
  margin-top: 20px;
}

.weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: 10px;
}

.weekdays span {
  text-align: center;
  font-size: 13px;
  color: var(--text-muted);
  padding: 10px;
}

.days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 5px;
}

.day-item {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: var(--text-primary);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.3s ease;
}

.day-item:hover {
  background: var(--bg-secondary);
}

.day-item.other-month {
  color: var(--text-muted);
}

.day-item.today {
  background: var(--accent-primary);
  color: white;
}

.day-item.selected {
  background: var(--accent-secondary);
  color: white;
}

.event-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  font-size: 13px;
  color: var(--text-secondary);
}

.form-input {
  padding: 10px 12px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  font-size: 14px;
}

.form-input:focus {
  outline: none;
  border-color: var(--accent-primary);
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.submit-btn {
  padding: 12px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border: none;
  border-radius: var(--radius-md);
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  width: 90%;
  max-width: 400px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 25px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.close-btn {
  width: 32px;
  height: 32px;
  background: var(--bg-secondary);
  border: none;
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  color: var(--text-primary);
}

.close-icon {
  width: 18px;
  height: 18px;
}

.modal-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}
</style>
