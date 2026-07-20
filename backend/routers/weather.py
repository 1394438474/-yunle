from fastapi import APIRouter
from datetime import datetime
import random

router = APIRouter()

@router.get("/weather")
async def get_weather(city: str = "北京"):
    conditions = ["sunny", "cloudy", "rainy", "thunderstorm", "snowy"]
    condition = random.choice(conditions)
    
    return {
        "city": city,
        "weather": {
            "temperature": random.randint(-10, 35),
            "feelsLike": random.randint(-15, 38),
            "humidity": random.randint(30, 95),
            "wind": f"{random.randint(0, 12)}级",
            "visibility": round(random.uniform(1, 20), 1),
            "pressure": random.randint(990, 1040),
            "uv": random.randint(0, 11),
            "condition": condition
        },
        "forecast": [
            {"day": "今天", "high": random.randint(15, 35), "low": random.randint(-5, 20), "condition": condition},
            {"day": "明天", "high": random.randint(15, 35), "low": random.randint(-5, 20), "condition": random.choice(conditions)},
            {"day": "后天", "high": random.randint(15, 35), "low": random.randint(-5, 20), "condition": random.choice(conditions)},
            {"day": "周三", "high": random.randint(15, 35), "low": random.randint(-5, 20), "condition": random.choice(conditions)},
            {"day": "周四", "high": random.randint(15, 35), "low": random.randint(-5, 20), "condition": random.choice(conditions)}
        ],
        "timestamp": datetime.now().isoformat()
    }

@router.get("/cities")
async def get_cities():
    cities = ["北京", "上海", "广州", "深圳", "杭州", "成都", "武汉", "西安", "南京", "天津"]
    return {"cities": cities}