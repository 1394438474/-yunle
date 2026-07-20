# yunle

[![License](https://img.shields.io/github/license/1394438474/-yunle)](https://github.com/1394438474/-yunle/blob/master/LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/1394438474/-yunle)](https://github.com/1394438474/-yunle/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/1394438474/-yunle)](https://github.com/1394438474/-yunle/network/members)
[![GitHub Issues](https://img.shields.io/github/issues/1394438474/-yunle)](https://github.com/1394438474/-yunle/issues)
[![GitHub Pull Requests](https://img.shields.io/github/issues-pr/1394438474/-yunle)](https://github.com/1394438474/-yunle/pulls)

yunle 是一个基于 AI 的下一代操作系统，提供语音交互、AI 写作、代码生成、图片生成、视频生成等丰富功能。

## 🌟 项目预览

![yunle Desktop](screenshots/desktop.png)

## 🎯 功能特性

### 核心功能
- **语音交互** - 支持实时语音识别、唤醒词触发、语音合成
- **AI 写作** - 智能文本生成、SEO文章、PRD文档
- **代码生成** - 支持多种编程语言的代码自动生成
- **图片生成** - AI 驱动的创意图片生成
- **视频生成** - 文本到视频的创作工具

### 系统模块
- **系统监控** - CPU、内存、进程实时监控
- **数据看板** - 股票行情、数据分析
- **项目管理** - 文档管理、知识库、任务追踪
- **日程管理** - 日历、会议安排
- **笔记系统** - 知识记录、快速笔记

### 设计工具
- **创意工坊** - 设计素材生成
- **主题切换** - 多种主题风格

### 开发工具
- **API管理** - 接口管理与测试
- **模型管理** - AI模型配置

### 离线功能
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

## 🚀 快速开始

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

## 📖 使用指南

### 1. 启动界面

访问 http://localhost:5173 后，您将看到启动动画：

1. **启动动画** - 小球旋转变成 ∞ 符号，再生成大 logo
2. **进度条** - 系统初始化进度展示
3. **欢迎界面** - 显示系统名称和版本信息

### 2. 桌面操作

进入桌面后，您会看到：

- **总控按钮** - 位于屏幕中央，点击后展开功能模块
- **旋转图标** - 模块图标围绕总控按钮缓慢旋转
- **侧边栏** - 右侧竖条按钮，点击展开功能列表

#### 操作步骤：

1. **点击总控按钮** - 功能模块图标围绕总控旋转展开
2. **点击旋转的图标** - 在图标位置弹出功能面板
3. **使用功能** - 在弹出面板中直接使用 AI 写作、代码生成等功能
4. **再次点击总控** - 收回所有模块

### 3. AI 功能使用

#### AI 写作
1. 在弹出面板中选择 "AI写作"
2. 输入主题和类型（SEO文章、PRD文档等）
3. 点击生成按钮
4. 等待生成结果并查看

#### 代码生成
1. 在弹出面板中选择 "代码生成"
2. 输入代码需求描述
3. 选择编程语言（JavaScript、Python、Vue、React等）
4. 点击生成按钮
5. 复制生成的代码

#### 图片生成
1. 在弹出面板中选择 "图片生成"
2. 输入图片描述
3. 选择风格（写实、动漫、数字艺术等）
4. 点击生成按钮
5. 预览和下载图片

### 4. 语音交互

1. 在系统设置中配置语音
2. 使用唤醒词触发语音助手
3. 说出指令（如："帮我写一篇文章"、"生成一张图片"）
4. 语音助手执行相应操作

## 📁 项目结构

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
├── screenshots/        # 截图资源
├── .github/            # GitHub配置
│   └── ISSUE_TEMPLATE/ # Issue模板
├── CONTRIBUTING.md     # 贡献指南
├── CODE_OF_CONDUCT.md  # 行为准则
├── SECURITY.md         # 安全策略
├── LICENSE             # 许可证
└── README.md
```

## 🔌 API集成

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

## 🤝 贡献指南

欢迎贡献代码！请阅读我们的 [贡献指南](CONTRIBUTING.md) 了解详细流程。

### 贡献流程
1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/your-feature`)
3. 提交更改（使用 [Conventional Commits](https://www.conventionalcommits.org/) 格式）
4. 推送到分支 (`git push origin feature/your-feature`)
5. 创建 Pull Request

## 📋 行为准则

我们致力于营造一个友好、开放和包容的社区。请阅读并遵守我们的 [行为准则](CODE_OF_CONDUCT.md)。

## 🔒 安全

如果您发现安全漏洞，请阅读我们的 [安全策略](SECURITY.md) 了解如何报告。

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE)

## 🙏 致谢

- Vue.js - 前端框架
- FastAPI - 后端框架
- Element Plus - UI组件库
- Agens API - AI能力支持

## 📞 联系方式

- GitHub: [https://github.com/1394438474/-yunle](https://github.com/1394438474/-yunle)
- Issues: [https://github.com/1394438474/-yunle/issues](https://github.com/1394438474/-yunle/issues)
