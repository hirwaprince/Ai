# main.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.models import MarketRequest, MarketRequestLive
from app.smc import analyze_market
from app.live_data import get_live_candles

app = FastAPI(title="AI Trading Backend - SMC Analysis")

# ✅ CORS Middleware - REQUIRED!
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "AI Trading Backend is running 🚀", "status": "ok"}

@app.get("/health")
def health():
    return {"status": "ok", "service": "SMC Analysis API"}

@app.post("/analyze-market")
def analyze(request: MarketRequest):
    try:
        result = analyze_market([c.dict() for c in request.candles])
        return {
            "success": True,
            "market": request.market,
            "timeframe": request.timeframe,
            "analysis": result
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/analyze-market-live")
def analyze_live(request: MarketRequestLive):
    try:
        candles = get_live_candles(
            symbol=request.symbol, 
            interval=request.interval, 
            n=request.n_candles
        )
        
        if not candles or len(candles) < 6:
            raise HTTPException(
                status_code=400, 
                detail=f"Not enough data for {request.symbol}. Try a different symbol or interval."
            )
        
        result = analyze_market(candles)
        return {
            "success": True,
            "market": request.symbol,
            "timeframe": request.interval,
            "candles_count": len(candles),
            "analysis": result
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))