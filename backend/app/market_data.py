import requests

def fetch_market_data(symbol: str, timeframe: str, limit: int = 50):
    """
    Example using AlphaVantage (works for Forex, Stocks, Indices)
    """

    API_KEY = "YOUR_ALPHA_VANTAGE_API_KEY"

    url = (
        "https://www.alphavantage.co/query"
        f"?function=FX_INTRADAY"
        f"&from_symbol={symbol[:3]}"
        f"&to_symbol={symbol[3:]}"
        f"&interval={timeframe}"
        f"&apikey={API_KEY}"
        f"&outputsize=compact"
    )

    response = requests.get(url)
    data = response.json()

    candles = []

    for k, v in list(data.values())[1].items():
        candles.append({
            "open": float(v["1. open"]),
            "high": float(v["2. high"]),
            "low": float(v["3. low"]),
            "close": float(v["4. close"])
        })

    return candles[-limit:]
