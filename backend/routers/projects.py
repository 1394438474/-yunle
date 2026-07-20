from fastapi import APIRouter
from datetime import datetime
import random

router = APIRouter()

@router.get("/files")
async def get_files():
    return {
        "incoming_files": [
            {"id": 1, "name": "项目需求文档.docx", "type": "docx", "size": "2.4MB", "modified": "今天 10:30"},
            {"id": 2, "name": "设计稿.png", "type": "image", "size": "15.8MB", "modified": "今天 09:15"},
            {"id": 3, "name": "会议记录.txt", "type": "txt", "size": "45KB", "modified": "昨天 18:45"},
            {"id": 4, "name": "数据分析报告.pdf", "type": "pdf", "size": "3.2MB", "modified": "昨天 16:20"}
        ],
        "capability_modules": [
            {"id": 5, "name": "语音识别模块.py", "type": "code", "size": "128KB", "modified": "今天 14:00"},
            {"id": 6, "name": "数据处理工具.js", "type": "code", "size": "89KB", "modified": "今天 11:30"},
            {"id": 7, "name": "AI模型封装.py", "type": "code", "size": "256KB", "modified": "昨天 20:15"},
            {"id": 8, "name": "API接口定义.json", "type": "json", "size": "12KB", "modified": "昨天 15:40"}
        ],
        "active_workspace": [
            {"id": 9, "name": "main.py", "type": "code", "size": "45KB", "modified": "今天 15:30"},
            {"id": 10, "name": "README.md", "type": "md", "size": "8KB", "modified": "今天 14:20"},
            {"id": 11, "name": "requirements.txt", "type": "txt", "size": "2KB", "modified": "今天 10:00"},
            {"id": 12, "name": "assets/", "type": "folder", "size": "128MB", "modified": "昨天 19:00"}
        ],
        "timestamp": datetime.now().isoformat()
    }

@router.delete("/files/{file_id}")
async def delete_file(file_id: int):
    return {"message": "File deleted", "id": file_id}

@router.get("/projects")
async def get_projects():
    return {
        "projects": [
            {
                "id": 1,
                "name": "yunle 开发",
                "dueDate": "2024-12-31",
                "progress": 75,
                "totalTasks": 12,
                "completedTasks": 9,
                "tasks": [
                    {"id": 1, "name": "核心系统初始化", "completed": True},
                    {"id": 2, "name": "动态桌面布局", "completed": True},
                    {"id": 3, "name": "系统状态监控", "completed": True},
                    {"id": 4, "name": "语音交互配置", "completed": False}
                ]
            },
            {
                "id": 2,
                "name": "AI模型优化",
                "dueDate": "2024-11-15",
                "progress": 45,
                "totalTasks": 8,
                "completedTasks": 4,
                "tasks": [
                    {"id": 5, "name": "模型性能测试", "completed": True},
                    {"id": 6, "name": "参数调优", "completed": True},
                    {"id": 7, "name": "推理速度优化", "completed": False}
                ]
            }
        ],
        "timestamp": datetime.now().isoformat()
    }

@router.post("/projects/{project_id}/tasks")
async def add_task(project_id: int, task: dict):
    new_task = {
        "id": random.randint(100, 999),
        "name": task.get("name", ""),
        "completed": False
    }
    return {"message": "Task added", "project_id": project_id, "task": new_task}

@router.put("/projects/{project_id}/tasks/{task_id}/toggle")
async def toggle_task(project_id: int, task_id: int):
    return {"message": "Task toggled", "project_id": project_id, "task_id": task_id}

@router.post("/batch-process")
async def batch_process(data: dict):
    action = data.get("action", "rename")
    files = data.get("files", [])
    
    results = []
    for file in files:
        results.append({
            "filename": file.get("name", ""),
            "status": random.choice(["success", "success", "success", "error"]),
            "progress": 100,
            "message": "处理成功" if random.random() > 0.1 else "处理失败"
        })
    
    return {"action": action, "results": results, "timestamp": datetime.now().isoformat()}

@router.get("/knowledge-base")
async def get_knowledge_base(query: str = None, category: str = None):
    items = [
        {
            "id": 1,
            "title": "yunle 架构设计",
            "category": "文档",
            "date": "2024-01-15",
            "summary": "本文档详细描述了yunle的系统架构设计，包括核心组件、模块划分、数据流和接口设计。",
            "keywords": ["架构", "微服务", "设计", "系统"]
        },
        {
            "id": 2,
            "title": "语音交互模块技术文档",
            "category": "文档",
            "date": "2024-01-14",
            "summary": "语音交互模块的技术实现细节，包括STT模型选择、实时录音处理、关键词提取算法。",
            "keywords": ["语音", "STT", "TTS", "交互"]
        },
        {
            "id": 3,
            "title": "代码生成引擎实现",
            "category": "代码",
            "date": "2024-01-12",
            "summary": "AI代码生成引擎的核心实现，包括需求解析、语言模型调用、代码优化和错误检测。",
            "keywords": ["代码", "AI", "生成", "引擎"]
        }
    ]
    
    if query:
        items = [item for item in items if query.lower() in item["title"].lower() or query.lower() in item["summary"].lower()]
    
    if category and category != "全部":
        items = [item for item in items if item["category"] == category]
    
    return {"items": items, "timestamp": datetime.now().isoformat()}

@router.post("/knowledge-base/upload")
async def upload_knowledge(file: dict):
    new_item = {
        "id": random.randint(100, 999),
        "title": file.get("title", "新上传的文件"),
        "category": file.get("category", "文档"),
        "date": datetime.now().strftime("%Y-%m-%d"),
        "summary": "新上传文件的自动生成摘要内容...",
        "keywords": ["新文件", "上传"]
    }
    return {"message": "File uploaded", "item": new_item}