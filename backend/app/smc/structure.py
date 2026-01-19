def smart_money_trend(candles):
    highs = [c["high"] for c in candles]
    lows = [c["low"] for c in candles]

    if highs[-1] > highs[-2] > highs[-3]:
        return "BULLISH"
    elif lows[-1] < lows[-2] < lows[-3]:
        return "BEARISH"
    return "RANGE"
