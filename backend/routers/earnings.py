from fastapi import APIRouter
from datetime import datetime, timedelta
import random

router = APIRouter()

@router.get("/earnings")
async def get_earnings():
    today = datetime.now()
    
    return {
        "today": {
            "earnings": round(random.uniform(8000, 15000), 2),
            "change": round(random.uniform(-5, 5), 2)
        },
        "week": {
            "earnings": round(random.uniform(50000, 80000), 2),
            "change": round(random.uniform(-3, 8), 2)
        },
        "month": {
            "earnings": round(random.uniform(200000, 350000), 2),
            "change": round(random.uniform(-2, 10), 2)
        },
        "timestamp": today.isoformat()
    }

@router.get("/trend")
async def get_earnings_trend(mode: str = "day"):
    today = datetime.now()
    data = []
    
    if mode == "day":
        for i in range(24):
            time = today - timedelta(hours=24 - i)
            data.append({
                "time": time.strftime("%H:%M"),
                "value": round(random.uniform(500, 1200), 2)
            })
    elif mode == "week":
        for i in range(7):
            day = today - timedelta(days=7 - i)
            data.append({
                "day": day.strftime("%m-%d"),
                "value": round(random.uniform(8000, 15000), 2)
            })
    else:
        for i in range(30):
            day = today - timedelta(days=30 - i)
            data.append({
                "day": day.strftime("%m-%d"),
                "value": round(random.uniform(50000, 120000), 2)
            })
    
    return {"mode": mode, "data": data, "timestamp": today.isoformat()}

@router.get("/details")
async def get_earnings_details():
    today = datetime.now()
    details = []
    
    for i in range(7):
        day = today - timedelta(days=6 - i)
        income = round(random.uniform(10000, 25000), 2)
        expense = round(random.uniform(2000, 6000), 2)
        profit = income - expense
        
        details.append({
            "date": day.strftime("%m-%d"),
            "income": income,
            "expense": expense,
            "profit": profit,
            "rate": round(random.uniform(-2, 5), 2)
        })
    
    return {"details": details, "timestamp": today.isoformat()}