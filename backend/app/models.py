from pydantic import BaseModel
from typing import List

class Candle(BaseModel):
    open: float
    high: float
    low: float
    close: float

class MarketRequest(BaseModel):
    market: str
    timeframe: str
    candles: List[Candle]

class MarketRequestLive(BaseModel):
    symbol: str
    interval: str = "15m"
    n_candles: int = 50
