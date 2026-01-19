def calculate_risk(signal, candles, rr=2):
    last = candles[-1]

    if signal == "BUY":
        entry = last.close
        sl = min(c.low for c in candles[-3:])
        tp = entry + (entry - sl) * rr

    elif signal == "SELL":
        entry = last.close
        sl = max(c.high for c in candles[-3:])
        tp = entry - (sl - entry) * rr

    else:
        return None

    return {
        "entry": round(entry, 5),
        "stop_loss": round(sl, 5),
        "take_profit": round(tp, 5),
        "rr": rr
    }
