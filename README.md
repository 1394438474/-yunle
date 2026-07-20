# yunle

yunle 是一个基于 AI 的下一代操作系统，提供语音交互、AI 写作、代码生成、图片生成、视频生成等丰富功能。

## 功能特性

### 🎯 核心功能
- **语音交互** - 支持实时语音识别、唤醒词触发、语音合成
- **AI 写作** - 智能文本生成、SEO文章、PRD文档
- **代码生成** - 支持多种编程语言的代码自动生成
- **图片生成** - AI 驱动的创意图片生成
- **视频生成** - 文本到视频的创作工具

### 📊 系统模块
- **系统监控** - CPU、内存、进程实时监控
- **数据看板** - 股票行情、数据分析
- **项目管理** - 文档管理、知识库、任务追踪
- **日程管理** - 日历、会议安排
- **笔记系统** - 知识记录、快速笔记

### 🎨 设计工具
- **创意工坊** - 设计素材生成
- **主题切换** - 多种主题风格

### 🛠️ 开发工具
- **API管理** - 接口管理与测试
- **模型管理** - AI模型配置

### 💾 离线功能
- **离线模型** - 本地运行的AI模型
- **离线语音** - 离线语音识别

## 技术栈

### 前端
- Vue 3 + Vite
- Element Plus
- Pinia (状态管理)
- Vue Router (路由)
- ECharts (图表)

### 后端
- FastAPI
- Python 3.13+
- SQLite (默认数据库)
- Redis (缓存)

## 快速开始

### 环境要求
- Node.js >= 18.0.0
- Python >= 3.10.0
- npm >= 9.0.0

### 安装依赖

**前端**
```bash
cd frontend
npm install
```

**后端**
```bash
cd backend
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS/Linux
source .venv/bin/activate
pip install -r requirements.txt
```

### 启动服务

**前端**
```bash
cd frontend
npm run dev
```

**后端**
```bash
cd backend
# Windows
.venv\Scripts\python.exe -m uvicorn main:app --host 0.0.0.0 --port 8000
# macOS/Linux
uvicorn main:app --host 0.0.0.0 --port 8000
```

### 访问地址
- 前端: http://localhost:5173
- 后端API: http://localhost:8000

## 项目结构

```
yunle/
├── frontend/           # 前端应用
│   ├── src/
│   │   ├── components/ # 公共组件
│   │   ├── views/      # 页面视图
│   │   ├── stores/     # Pinia状态管理
│   │   ├── utils/      # 工具函数
│   │   ├── App.vue     # 根组件
│   │   └── main.js     # 入口文件
│   ├── public/         # 静态资源
│   └── package.json
├── backend/            # 后端服务
│   ├── routers/        # API路由
│   ├── services/       # 业务逻辑
│   ├── main.py         # FastAPI入口
│   └── config.py       # 配置文件
└── README.md
```

## API集成

yunle 使用 Agens API 进行 AI 功能：

1. 在 `backend/.env` 文件中设置 API Key：
```env
AGENS_API_KEY=your-api-key
```

2. 支持的功能：
- 文本生成
- 图片生成
- 视频生成
- 语音识别
- 关键词提取

## 贡献指南

欢迎贡献代码！请遵循以下流程：

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/your-feature`)
3. 提交更改 (`git commit -m 'Add some feature'`)
4. 推送到分支 (`git push origin feature/your-feature`)
5. 创建 Pull Request

## 许可证

MIT License

## 致谢

- Vue.js - 前端框架
- FastAPI - 后端框架
- Element Plus - UI组件库
- Agens API - AI能力支持
