from fastapi import APIRouter
from pydantic import BaseModel
from datetime import datetime
import random

router = APIRouter()

class TodoItem(BaseModel):
    id: int
    title: str
    time: str
    completed: bool

class EventItem(BaseModel):
    id: int
    title: str
    start: str
    end: str
    location: str
    date: str

@router.get("/todos")
async def get_todos():
    todos = [
        {"id": 1, "title": "完成系统架构设计", "time": "09:00", "completed": True},
        {"id": 2, "title": "语音交互模块开发", "time": "10:30", "completed": False},
        {"id": 3, "title": "数据看板测试", "time": "14:00", "completed": False},
        {"id": 4, "title": "离线功能部署", "time": "16:00", "completed": False},
        {"id": 5, "title": "代码审查", "time": "18:00", "completed": True}
    ]
    
    return {"todos": todos, "timestamp": datetime.now().isoformat()}

@router.post("/todos")
async def add_todo(todo: dict):
    new_todo = {
        "id": random.randint(100, 999),
        "title": todo.get("title", ""),
        "time": todo.get("time", "12:00"),
        "completed": False
    }
    return {"message": "Todo added", "todo": new_todo}

@router.put("/todos/{todo_id}/toggle")
async def toggle_todo(todo_id: int):
    return {"message": "Todo toggled", "id": todo_id}

@router.delete("/todos/{todo_id}")
async def delete_todo(todo_id: int):
    return {"message": "Todo deleted", "id": todo_id}

@router.get("/events")
async def get_events(date: str = None):
    today = date or datetime.now().strftime("%Y-%m-%d")
    
    events = [
        {"id": 1, "title": "团队会议", "start": "09:00", "end": "10:00", "location": "会议室A", "date": today},
        {"id": 2, "title": "代码评审", "start": "14:00", "end": "15:30", "location": "线上会议", "date": today},
        {"id": 3, "title": "产品演示", "start": "16:00", "end": "17:00", "location": "会议室B", "date": today}
    ]
    
    return {"events": events, "date": today, "timestamp": datetime.now().isoformat()}

@router.post("/events")
async def add_event(event: dict):
    new_event = {
        "id": random.randint(100, 999),
        "title": event.get("title", ""),
        "start": event.get("start", "09:00"),
        "end": event.get("end", "10:00"),
        "location": event.get("location", ""),
        "date": event.get("date", datetime.now().strftime("%Y-%m-%d"))
    }
    return {"message": "Event added", "event": new_event}