from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from pydantic import BaseModel
from datetime import datetime, timedelta
import random
import json
import asyncio

router = APIRouter()

class SystemStatus(BaseModel):
    cpu: float
    memory: float
    disk: float
    timestamp: str

class UserInfo(BaseModel):
    username: str
    email: str
    avatar: str
    role: str

@router.get("/status", response_model=SystemStatus)
async def get_system_status():
    cpu = round(random.uniform(20, 80), 1)
    memory = round(random.uniform(40, 70), 1)
    disk = round(random.uniform(30, 60), 1)
    
    return {
        "cpu": cpu,
        "memory": memory,
        "disk": disk,
        "timestamp": datetime.now().isoformat()
    }

@router.get("/user")
async def get_user_info():
    return {
        "username": "yunle",
        "email": "user@yunle.local",
        "avatar": "",
        "role": "admin",
        "login_time": datetime.now().isoformat()
    }

@router.get("/components")
async def get_components():
    return {
        "market_pulse": True,
        "live_record": True,
        "offline": True,
        "voice_interaction": True,
        "theme": "dark"
    }

@router.post("/settings")
async def update_settings(settings: dict):
    return {"message": "Settings updated", "settings": settings}

@router.get("/processes")
async def get_processes():
    processes = []
    names = ["Python", "Node.js", "Chrome", "VS Code", "Redis", "PostgreSQL", "Docker", "nginx"]
    
    for i in range(8):
        processes.append({
            "id": i + 1,
            "name": names[i],
            "pid": random.randint(1000, 9999),
            "cpu": round(random.uniform(0.1, 25.0), 1),
            "memory": round(random.uniform(10, 500), 1),
            "status": random.choice(["running", "sleeping", "idle"]),
            "start_time": (datetime.now() - timedelta(minutes=random.randint(10, 120))).isoformat()
        })
    
    return {"processes": processes}

@router.websocket("/ws/status")
async def websocket_status(websocket: WebSocket):
    await websocket.accept()
    subscribed = False
    
    while True:
        try:
            data = await websocket.receive_text()
            message = json.loads(data)
            
            if message["type"] == "subscribe":
                subscribed = True
                
                while subscribed:
                    cpu = round(random.uniform(20, 80), 1)
                    memory = round(random.uniform(40, 70), 1)
                    disk = round(random.uniform(30, 60), 1)
                    
                    await websocket.send_text(json.dumps({
                        "type": "system_update",
                        "data": {
                            "cpu": cpu,
                            "memory": memory,
                            "disk": disk,
                            "timestamp": datetime.now().isoformat()
                        }
                    }))
                    
                    await asyncio.sleep(3)
            
            elif message["type"] == "unsubscribe":
                subscribed = False
                
        except WebSocketDisconnect:
            break
        except asyncio.CancelledError:
            break