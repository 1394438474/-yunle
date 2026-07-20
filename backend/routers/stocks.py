from fastapi import APIRouter
from pydantic import BaseModel
from datetime import datetime, timedelta
import random

router = APIRouter()

class Stock(BaseModel):
    symbol: str
    name: str
    price: float
    change: float
    industry: str
    rank: int

@router.get("")
async def get_stocks():
    stocks_data = [
        {"symbol": "00700.HK", "name": "腾讯控股", "price": 385.50, "change": 1.25, "industry": "互联网", "rank": 1},
        {"symbol": "BABA", "name": "阿里巴巴", "price": 85.20, "change": -0.85, "industry": "电商", "rank": 3},
        {"symbol": "01810.HK", "name": "小米集团", "price": 18.90, "change": 2.15, "industry": "智能硬件", "rank": 5}
    ]
    
    for stock in stocks_data:
        stock["price"] = round(stock["price"] * (1 + (random.random() - 0.5) * 0.02), 2)
        stock["change"] = round(stock["change"] + (random.random() - 0.5) * 0.5, 2)
    
    return {"stocks": stocks_data, "timestamp": datetime.now().isoformat()}

@router.get("/market")
async def get_market_overview():
    return {
        "shanghai": {"index": 3256.80, "change": 0.52, "status": "up"},
        "shenzhen": {"index": 10892.45, "change": -0.18, "status": "down"},
        "gem": {"index": 2215.67, "change": 1.23, "status": "up"},
        "hs300": {"index": 4128.90, "change": 0.35, "status": "up"},
        "timestamp": datetime.now().isoformat()
    }

@router.get("/kline/{symbol}")
async def get_kline_data(symbol: str):
    data = []
    now = datetime.now()
    
    for i in range(30):
        time = now - timedelta(minutes=30 - i)
        base_price = random.uniform(380, 390)
        open_price = base_price + random.uniform(-2, 2)
        close_price = open_price + random.uniform(-3, 3)
        low_price = min(open_price, close_price) - random.uniform(0, 2)
        high_price = max(open_price, close_price) + random.uniform(0, 2)
        
        data.append({
            "time": time.isoformat(),
            "open": round(open_price, 2),
            "close": round(close_price, 2),
            "low": round(low_price, 2),
            "high": round(high_price, 2),
            "volume": random.randint(10000, 50000)
        })
    
    return {"symbol": symbol, "data": data, "timestamp": datetime.now().isoformat()}