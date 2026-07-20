import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useScheduleStore = defineStore('schedule', () => {
  const todos = ref([
    { id: 1, title: '完成项目报告', completed: true, time: '09:00' },
    { id: 2, title: '团队会议', completed: false, time: '14:00' },
    { id: 3, title: '代码审查', completed: false, time: '16:30' },
    { id: 4, title: '邮件回复', completed: true, time: '10:30' }
  ])

  const events = ref([
    { id: 1, title: '周例会', date: new Date().toISOString().split('T')[0], start: '09:00', end: '10:00', location: '会议室A' },
    { id: 2, title: '客户演示', date: new Date().toISOString().split('T')[0], start: '14:00', end: '15:30', location: '线上' }
  ])

  function addTodo(title, time) {
    todos.value.push({
      id: Date.now(),
      title,
      time,
      completed: false
    })
  }

  function toggleTodo(id) {
    const todo = todos.value.find(t => t.id === id)
    if (todo) {
      todo.completed = !todo.completed
    }
  }

  function deleteTodo(id) {
    todos.value = todos.value.filter(t => t.id !== id)
  }

  function addEvent(event) {
    events.value.push({
      id: Date.now(),
      ...event
    })
  }

  function deleteEvent(id) {
    events.value = events.value.filter(e => e.id !== id)
  }

  const completedCount = () => todos.value.filter(t => t.completed).length
  const pendingCount = () => todos.value.filter(t => !t.completed).length

  return {
    todos,
    events,
    addTodo,
    toggleTodo,
    deleteTodo,
    addEvent,
    deleteEvent,
    completedCount,
    pendingCount
  }
})
