# -----------------------------
# PRICE ACTION ENGINE
# -----------------------------
def price_action_signal(candle):
    body = abs(candle["close"] - candle["open"])
    wick_up = candle["high"] - max(candle["open"], candle["close"])
    wick_down = min(candle["open"], candle["close"]) - candle["low"]

    if candle["close"] > candle["open"] and body > wick_up:
        return "BULLISH"
    elif candle["close"] < candle["open"] and body > wick_down:
        return "BEARISH"
    return "NEUTRAL"


# -----------------------------
# RISK MANAGEMENT ENGINE
# -----------------------------
def risk_management(candle, direction):
    entry = candle["close"]

    if direction == "BUY":
        sl = candle["low"]
        tp = entry + (entry - sl) * 2

    elif direction == "SELL":
        sl = candle["high"]
        tp = entry - (sl - entry) * 2

    else:
        return None

    return {
        "entry": round(entry, 5),
        "stop_loss": round(sl, 5),
        "take_profit": round(tp, 5),
        "risk_reward": "1:2"
    }
