def calculate_risk(signal, candle):
    entry = candle.close

    if signal == "BUY":
        sl = candle.low
        tp = entry + (entry - sl) * 2

    elif signal == "SELL":
        sl = candle.high
        tp = entry - (sl - entry) * 2

    else:
        return None

    return {
        "entry": round(entry, 5),
        "stop_loss": round(sl, 5),
        "take_profit": round(tp, 5),
        "rr": "1:2"
    }
