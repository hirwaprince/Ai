def price_action_signal(candle):
    body = abs(candle.close - candle.open)
    wick_up = candle.high - max(candle.open, candle.close)
    wick_down = min(candle.open, candle.close) - candle.low

    bullish = candle.close > candle.open and body > wick_up
    bearish = candle.close < candle.open and body > wick_down

    if bullish:
        return "BULLISH"
    if bearish:
        return "BEARISH"
    return "NEUTRAL"
