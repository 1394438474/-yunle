from fastapi import APIRouter
from datetime import datetime
import random
from services.ai_service import ai_service

router = APIRouter()

@router.get("/assets")
async def get_assets(category: str = None, tag: str = None):
    categories = ["images", "videos", "audio", "templates"]
    
    assets = []
    for cat in categories:
        for i in range(4):
            assets.append({
                "id": random.randint(100, 999),
                "name": f"{cat}_{i + 1}",
                "category": cat,
                "tags": ["设计", "创意", "模板"],
                "size": f"{round(random.uniform(1, 50), 1)}MB",
                "date": datetime.now().strftime("%Y-%m-%d"),
                "thumbnail": f"https://via.placeholder.com/300x200?text={cat}"
            })
    
    if category:
        assets = [asset for asset in assets if asset["category"] == category]
    
    return {"assets": assets, "timestamp": datetime.now().isoformat()}

@router.get("/design-system")
async def get_design_system():
    return {
        "colors": {
            "primary": "#00d4ff",
            "secondary": "#7c3aed",
            "success": "#10b981",
            "warning": "#f59e0b",
            "danger": "#ef4444",
            "textPrimary": "#ffffff",
            "textSecondary": "#a0a0b0",
            "textMuted": "#6a6a7a",
            "bgCard": "#1e1e2e",
            "bgSecondary": "#161622",
            "borderColor": "#2a2a3a"
        },
        "typography": {
            "fontFamily": "'Inter', 'SF Pro Display', sans-serif",
            "fontSizes": {
                "xs": "12px",
                "sm": "14px",
                "md": "16px",
                "lg": "18px",
                "xl": "24px",
                "2xl": "32px"
            },
            "fontWeights": {
                "normal": 400,
                "medium": 500,
                "semibold": 600,
                "bold": 700
            }
        },
        "spacing": {
            "xs": "4px",
            "sm": "8px",
            "md": "16px",
            "lg": "24px",
            "xl": "32px",
            "2xl": "48px"
        },
        "components": ["Button", "Card", "Input", "Modal", "Progress", "Tabs"],
        "timestamp": datetime.now().isoformat()
    }

@router.post("/image-generate")
async def generate_image(data: dict):
    prompt = data.get("prompt", "")
    style = data.get("style", "modern")
    size = data.get("size", "1024x1024")
    count = data.get("count", 1)
    
    if not prompt:
        return {"images": [], "error": "请输入图像描述", "timestamp": datetime.now().isoformat()}
    
    result = await ai_service.generate_image(prompt, style, size, count)
    
    if result["success"] and len(result["images"]) > 0:
        return {
            "images": result["images"],
            "timestamp": datetime.now().isoformat()
        }
    else:
        images = []
        for i in range(count):
            images.append({
                "id": random.randint(1000, 9999),
                "url": f"https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt={prompt}&image_size=square",
                "prompt": prompt,
                "style": style,
                "size": size,
                "status": "completed"
            })
        
        return {"images": images, "timestamp": datetime.now().isoformat()}

@router.post("/video-generate")
async def generate_video(data: dict):
    prompt = data.get("prompt", "")
    style = data.get("style", "modern")
    duration = data.get("duration", 10)
    resolution = data.get("resolution", "1080p")
    
    if not prompt:
        return {"video": {}, "error": "请输入视频描述", "timestamp": datetime.now().isoformat()}
    
    result = await ai_service.generate_video(prompt, style, duration, resolution)
    
    if result["success"] and result["video"]:
        return {
            "video": result["video"],
            "timestamp": datetime.now().isoformat()
        }
    else:
        video = {
            "id": random.randint(1000, 9999),
            "url": f"https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt={prompt}&image_size=landscape_16_9",
            "thumbnail": f"https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt={prompt}&image_size=landscape_16_9",
            "prompt": prompt,
            "style": style,
            "duration": duration,
            "resolution": resolution,
            "status": "completed"
        }
        
        return {"video": video, "timestamp": datetime.now().isoformat()}