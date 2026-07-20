# 贡献指南

欢迎贡献代码！我们很高兴您有兴趣参与 yunle 的开发。

## 行为准则

在参与本项目之前，请阅读并遵守我们的 [行为准则](CODE_OF_CONDUCT.md)。

## 贡献方式

### 报告 Bug

如果您发现了 Bug，请按照以下步骤操作：

1. 搜索现有的 [issues](https://github.com/1394438474/-yunle/issues)，确保没有重复报告
2. 创建新 issue，提供详细信息：
   - 问题描述
   - 复现步骤
   - 预期行为
   - 实际行为
   - 截图（如果适用）
   - 环境信息（Node.js 版本、浏览器等）

### 提出功能建议

我们欢迎新功能建议！请创建 issue 并使用 "Feature Request" 标签。

### 提交代码

#### 1. Fork 仓库

点击 GitHub 页面上的 "Fork" 按钮。

#### 2. 克隆到本地

```bash
git clone https://github.com/your-username/-yunle.git
cd -yunle
```

#### 3. 创建分支

使用有意义的分支名称：

```bash
git checkout -b feature/your-feature-name
# 或者修复 Bug
git checkout -b fix/bug-description
```

#### 4. 安装依赖

```bash
# 前端
cd frontend
npm install

# 后端
cd backend
python -m venv .venv
.venv\Scripts\activate  # Windows
# source .venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
```

#### 5. 开发和测试

确保您的代码：
- 通过所有现有测试
- 遵循项目的代码风格
- 添加必要的文档
- 添加测试用例（如果适用）

#### 6. 提交代码

使用 [Conventional Commits](https://www.conventionalcommits.org/) 格式：

```bash
git add .
git commit -m "feat: add new feature"
# 或者
git commit -m "fix: resolve bug"
# 或者
git commit -m "docs: update documentation"
```

提交类型：
- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档更新
- `style`: 代码格式（不影响代码逻辑）
- `refactor`: 代码重构
- `test`: 添加或修改测试
- `chore`: 构建过程或辅助工具的变动

#### 7. 推送到远程

```bash
git push origin feature/your-feature-name
```

#### 8. 创建 Pull Request

在 GitHub 上创建 Pull Request，提供：
- 变更描述
- 相关 issue 链接（如果适用）
- 测试结果
- 截图（如果适用）

## 代码风格

### 前端

- 使用 Vue 3 Composition API
- 使用 TypeScript 类型声明
- 遵循 ESLint 规则
- 使用 2 空格缩进
- 使用单引号

### 后端

- 使用 Python 3.10+
- 遵循 PEP 8 规范
- 使用 type hints
- 使用 4 空格缩进

## 提交规范

- 使用英文提交信息
- 保持提交信息简洁明了
- 使用 Conventional Commits 格式

## 审查流程

1. 提交 PR 后，项目维护者会进行代码审查
2. 可能会要求修改某些部分
3. 通过审查后，代码将被合并到主分支

## 问题反馈

如果您有任何问题，请随时在 [issues](https://github.com/1394438474/-yunle/issues) 中提问。

再次感谢您的贡献！🎉
