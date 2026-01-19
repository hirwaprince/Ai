from fastapi import APIRouter
from app.smc.engine import analyze_market

router = APIRouter()

@router.post("/analyze-market")
def analyze(data: dict):
    candles = data["candles"]
    result = analyze_market(candles)

    return {
        "market": data.get("market"),
        "timeframe": data.get("timeframe"),
        "analysis": result
    }
