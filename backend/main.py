from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from datetime import datetime, timedelta
import random
import json

from routers import system, stocks, earnings, schedule, weather, workflow, projects, design, dev, productivity, offline

@asynccontextmanager
async def lifespan(app: FastAPI):
    yield

app = FastAPI(
    title="yunle API",
    description="yunle 全功能整合系统后端API",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:5176"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(system, prefix="/api/system", tags=["系统管理"])
app.include_router(stocks, prefix="/api/stocks", tags=["股票数据"])
app.include_router(earnings, prefix="/api/earnings", tags=["收益数据"])
app.include_router(schedule, prefix="/api/schedule", tags=["日程管理"])
app.include_router(weather, prefix="/api/weather", tags=["天气数据"])
app.include_router(workflow, prefix="/api/workflow", tags=["AI工作流"])
app.include_router(projects, prefix="/api/projects", tags=["项目管理"])
app.include_router(design, prefix="/api/design", tags=["创意设计"])
app.include_router(dev, prefix="/api/dev", tags=["开发工具"])
app.include_router(productivity, prefix="/api/productivity", tags=["生产力"])
app.include_router(offline, prefix="/api/offline", tags=["离线功能"])

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

@app.websocket("/ws/system")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    while True:
        try:
            data = await websocket.receive_text()
            message = json.loads(data)
            
            if message["type"] == "system_status":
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
            elif message["type"] == "stock_update":
                await websocket.send_text(json.dumps({
                    "type": "stock_update",
                    "data": {
                        "timestamp": datetime.now().isoformat()
                    }
                }))
        except WebSocketDisconnect:
            break

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)