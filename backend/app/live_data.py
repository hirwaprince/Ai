# app/live_data.py
import yfinance as yf

# Symbol mapping for common trading symbols
SYMBOL_MAP = {
    # Forex (add =X suffix)
    "EURUSD": "EURUSD=X",
    "GBPUSD": "GBPUSD=X",
    "USDJPY": "USDJPY=X",
    "AUDUSD": "AUDUSD=X",
    "USDCAD": "USDCAD=X",
    "USDCHF": "USDCHF=X",
    "NZDUSD": "NZDUSD=X",
    "EURGBP": "EURGBP=X",
    "EURJPY": "EURJPY=X",
    "GBPJPY": "GBPJPY=X",
    
    # Crypto (format: XXX-USD)
    "BTCUSD": "BTC-USD",
    "BTCUSDT": "BTC-USD",
    "ETHUSD": "ETH-USD",
    "ETHUSDT": "ETH-USD",
    "BNBUSD": "BNB-USD",
    "XRPUSD": "XRP-USD",
    "SOLUSD": "SOL-USD",
    "ADAUSD": "ADA-USD",
    "DOGEUSD": "DOGE-USD",
    "DOTUSD": "DOT-USD",
    "MATICUSD": "MATIC-USD",
    "AVAXUSD": "AVAX-USD",
    
    # Commodities
    "XAUUSD": "GC=F",      # Gold Futures
    "XAGUSD": "SI=F",      # Silver Futures
    "WTIUSD": "CL=F",      # Crude Oil
    "CRUDEOIL": "CL=F",
    
    # Indices
    "US30": "^DJI",        # Dow Jones
    "US500": "^GSPC",      # S&P 500
    "SPX": "^GSPC",
    "NAS100": "^IXIC",     # NASDAQ
    "NASDAQ": "^IXIC",
}

def convert_symbol(symbol: str) -> str:
    """Convert common trading symbol to yfinance format"""
    symbol = symbol.upper().strip()
    
    # Check if it's in our mapping
    if symbol in SYMBOL_MAP:
        return SYMBOL_MAP[symbol]
    
    # If it already has special characters, use as-is
    if "=" in symbol or "-" in symbol or "^" in symbol:
        return symbol
    
    # For stocks, use as-is (AAPL, GOOGL, etc.)
    return symbol

def get_live_candles(symbol: str, interval: str = "15m", n: int = 50):
    """
    Fetch live candle data from yfinance
    
    symbol: Market symbol (will be auto-converted)
    interval: '1m', '5m', '15m', '1h', '1d'
    n: number of candles
    """
    # Convert symbol to yfinance format
    yf_symbol = convert_symbol(symbol)
    
    # Determine period based on interval
    period_map = {
        "1m": "1d",
        "2m": "1d",
        "5m": "5d",
        "15m": "5d",
        "30m": "5d",
        "60m": "5d",
        "1h": "5d",
        "4h": "1mo",
        "1d": "3mo",
        "1wk": "1y",
    }
    period = period_map.get(interval, "5d")
    
    try:
        df = yf.download(
            tickers=yf_symbol, 
            period=period, 
            interval=interval,
            progress=False  # Disable progress bar
        )
        
        if df.empty:
            print(f"No data returned for {yf_symbol}")
            return []
        
        df = df.tail(n)
        
        candles = []
        for index, row in df.iterrows():
            candles.append({
                "time": str(index),
                "open": float(row["Open"]),
                "high": float(row["High"]),
                "low": float(row["Low"]),
                "close": float(row["Close"]),
                "volume": float(row["Volume"]) if "Volume" in row else 0
            })
        
        return candles
        
    except Exception as e:
        print(f"Error fetching data for {yf_symbol}: {e}")
        return []