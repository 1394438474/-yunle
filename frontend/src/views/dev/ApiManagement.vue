<template>
  <div class="api-management-view">
    <div class="toolbar-section">
      <div class="toolbar-left">
        <el-button type="primary" @click="showAddModal = true">
          <Plus class="btn-icon" />
          添加接口
        </el-button>
        <el-button @click="exportToPostman">
          <Download class="btn-icon" />
          导出Postman
        </el-button>
      </div>
      <div class="toolbar-right">
        <el-input v-model="searchQuery" placeholder="搜索接口..." clearable style="width: 300px;" />
      </div>
    </div>

    <div class="api-table">
      <el-table :data="filteredApis" border>
        <el-table-column prop="name" label="接口名称" min-width="150" />
        <el-table-column prop="method" label="方法" width="80">
          <template #default="{ row }">
            <span class="method-tag" :class="row.method.toLowerCase()">{{ row.method }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="url" label="URL" min-width="250" />
        <el-table-column prop="status" label="状态" width="80">
          <template #default="{ row }">
            <span class="status-tag" :class="row.status">{{ row.status === 'active' ? '启用' : '禁用' }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="updatedAt" label="更新时间" width="150" />
        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button size="small" @click="viewApi(row)">
              <Search class="btn-icon" />
              查看
            </el-button>
            <el-button size="small" @click="testApi(row)">
              <Aim class="btn-icon" />
              测试
            </el-button>
            <el-button size="small" type="danger" @click="deleteApi(row.id)">
              <Delete class="btn-icon" />
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="showAddModal" title="添加接口" width="600px">
      <el-form :model="newApi" label-width="80px">
        <el-form-item label="接口名称">
          <el-input v-model="newApi.name" placeholder="输入接口名称" />
        </el-form-item>
        <el-form-item label="请求方法">
          <el-select v-model="newApi.method">
            <el-option label="GET" value="GET" />
            <el-option label="POST" value="POST" />
            <el-option label="PUT" value="PUT" />
            <el-option label="DELETE" value="DELETE" />
          </el-select>
        </el-form-item>
        <el-form-item label="URL">
          <el-input v-model="newApi.url" placeholder="输入接口URL" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="newApi.description" type="textarea" :rows="3" placeholder="输入接口描述" />
        </el-form-item>
        <el-form-item label="请求参数">
          <el-input v-model="newApi.params" type="textarea" :rows="3" placeholder='{"key": "value"}' />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddModal = false">取消</el-button>
        <el-button type="primary" @click="addApi">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="showDetailModal" title="接口详情" width="700px">
      <div v-if="selectedApi" class="api-detail">
        <div class="detail-row">
          <span class="detail-label">接口名称</span>
          <span class="detail-value">{{ selectedApi.name }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">请求方法</span>
          <span class="method-tag" :class="selectedApi.method.toLowerCase()">{{ selectedApi.method }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">URL</span>
          <span class="detail-value">{{ selectedApi.url }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">描述</span>
          <span class="detail-value">{{ selectedApi.description }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">请求参数</span>
          <pre class="detail-code">{{ selectedApi.params }}</pre>
        </div>
        <div class="detail-row">
          <span class="detail-label">响应示例</span>
          <pre class="detail-code">{{ selectedApi.response }}</pre>
        </div>
      </div>
      <template #footer>
        <el-button @click="showDetailModal = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="showTestModal" title="测试接口" width="600px">
      <div v-if="testingApi" class="api-test">
        <div class="test-info">
          <span class="method-tag" :class="testingApi.method.toLowerCase()">{{ testingApi.method }}</span>
          <span class="test-url">{{ testingApi.url }}</span>
        </div>
        <el-form :model="testParams" label-width="80px">
          <el-form-item label="请求参数">
            <el-input v-model="testParams.body" type="textarea" :rows="5" placeholder='{"key": "value"}' />
          </el-form-item>
        </el-form>
        <div v-if="testResult" class="test-result">
          <div class="result-header">
            <span class="result-label">响应结果</span>
            <span class="result-status" :class="testResult.success ? 'success' : 'error'">
              {{ testResult.success ? '成功' : '失败' }}
            </span>
          </div>
          <pre class="result-body">{{ testResult.data }}</pre>
        </div>
      </div>
      <template #footer>
        <el-button @click="showTestModal = false">关闭</el-button>
        <el-button type="primary" :loading="isTesting" @click="executeTest">执行测试</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Plus, Download, Search, Aim, Delete } from '@element-plus/icons-vue'

const searchQuery = ref('')
const showAddModal = ref(false)
const showDetailModal = ref(false)
const showTestModal = ref(false)
const selectedApi = ref(null)
const testingApi = ref(null)
const isTesting = ref(false)
const testResult = ref(null)

const newApi = ref({
  name: '',
  method: 'GET',
  url: '',
  description: '',
  params: '',
  response: ''
})

const testParams = ref({
  body: ''
})

const apis = ref([
  { id: 1, name: '获取股票列表', method: 'GET', url: '/api/stocks', status: 'active', description: '获取实时股票数据', params: '{}', response: '{"code": 200, "data": [...] }', updatedAt: '2024-01-15 10:30' },
  { id: 2, name: '添加日程', method: 'POST', url: '/api/schedule', status: 'active', description: '添加新的日程事件', params: '{"title": "string", "date": "string"}', response: '{"code": 200, "message": "success"}', updatedAt: '2024-01-14 15:20' },
  { id: 3, name: '获取天气', method: 'GET', url: '/api/weather/{city}', status: 'active', description: '获取指定城市天气', params: '{"city": "string"}', response: '{"code": 200, "data": {...}}', updatedAt: '2024-01-14 09:15' },
  { id: 4, name: 'AI代码生成', method: 'POST', url: '/api/workflow/code', status: 'active', description: '根据需求生成代码', params: '{"requirement": "string", "language": "string"}', response: '{"code": 200, "data": {...}}', updatedAt: '2024-01-13 14:45' },
  { id: 5, name: '获取系统状态', method: 'GET', url: '/api/system/status', status: 'active', description: '获取系统资源使用情况', params: '{}', response: '{"code": 200, "data": {...}}', updatedAt: '2024-01-12 11:00' },
  { id: 6, name: '上传文件', method: 'POST', url: '/api/files/upload', status: 'disabled', description: '上传文件到服务器', params: '{"file": "binary"}', response: '{"code": 200, "data": {...}}', updatedAt: '2024-01-10 16:30' }
])

const filteredApis = computed(() => {
  if (!searchQuery.value.trim()) return apis.value
  const query = searchQuery.value.toLowerCase()
  return apis.value.filter(api => 
    api.name.toLowerCase().includes(query) || 
    api.url.toLowerCase().includes(query)
  )
})

function addApi() {
  if (!newApi.value.name || !newApi.value.url) return
  
  apis.value.unshift({
    id: Date.now(),
    ...newApi.value,
    status: 'active',
    updatedAt: new Date().toLocaleString()
  })
  
  newApi.value = { name: '', method: 'GET', url: '', description: '', params: '', response: '' }
  showAddModal.value = false
}

function viewApi(api) {
  selectedApi.value = api
  showDetailModal.value = true
}

function testApi(api) {
  testingApi.value = api
  testParams.value = { body: api.params }
  testResult.value = null
  showTestModal.value = true
}

function executeTest() {
  if (!testingApi.value) return
  
  isTesting.value = true
  
  setTimeout(() => {
    testResult.value = {
      success: true,
      data: `{"code": 200, "message": "请求成功", "data": {"result": "测试数据"}, "time": "12ms"}`
    }
    isTesting.value = false
  }, 1500)
}

function deleteApi(id) {
  apis.value = apis.value.filter(api => api.id !== id)
}

function exportToPostman() {
  alert('导出Postman文件')
}
</script>

<style scoped>
.api-management-view {
  padding: 20px;
}

.toolbar-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.toolbar-left {
  display: flex;
  gap: 10px;
}

.btn-icon {
  margin-right: 5px;
}

.api-table {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.method-tag {
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  color: white;
}

.method-tag.get { background: var(--accent-success); }
.method-tag.post { background: var(--accent-primary); }
.method-tag.put { background: var(--accent-warning); }
.method-tag.delete { background: var(--accent-danger); }

.status-tag {
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
}

.status-tag.active { 
  background: rgba(34, 197, 94, 0.1); 
  color: var(--accent-success); 
}
.status-tag.disabled { 
  background: rgba(156, 163, 175, 0.1); 
  color: var(--text-muted); 
}

.api-detail {
  padding: 10px 0;
}

.detail-row {
  display: flex;
  margin-bottom: 15px;
}

.detail-label {
  width: 100px;
  font-size: 13px;
  color: var(--text-muted);
  flex-shrink: 0;
}

.detail-value {
  font-size: 13px;
  color: var(--text-primary);
  flex: 1;
}

.detail-code {
  flex: 1;
  background: var(--bg-secondary);
  padding: 10px;
  border-radius: var(--radius-sm);
  font-family: monospace;
  font-size: 12px;
  color: var(--accent-primary);
  max-height: 150px;
  overflow-y: auto;
}

.api-test {
  padding: 10px 0;
}

.test-info {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.test-url {
  font-size: 14px;
  color: var(--text-primary);
  font-family: monospace;
}

.test-result {
  margin-top: 15px;
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.result-label {
  font-size: 13px;
  color: var(--text-muted);
}

.result-status {
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
}

.result-status.success { 
  background: rgba(34, 197, 94, 0.1); 
  color: var(--accent-success); 
}
.result-status.error { 
  background: rgba(239, 68, 68, 0.1); 
  color: var(--accent-danger); 
}

.result-body {
  background: var(--bg-secondary);
  padding: 15px;
  border-radius: var(--radius-sm);
  font-family: monospace;
  font-size: 12px;
  color: var(--accent-success);
  max-height: 200px;
  overflow-y: auto;
}
</style>