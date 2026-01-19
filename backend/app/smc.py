    # =====================
    # Smart Money + Price Action + Risk
    # =====================
    def smc_trend_signal(candles):
        if len(candles) < 6:
            return "NEUTRAL", "Not enough data for SMC"

        highs = [c["high"] for c in candles]
        lows = [c["low"] for c in candles]

        higher_high = highs[-1] > highs[-2] > highs[-3]
        lower_low = lows[-1] < lows[-2] < lows[-3]

        if higher_high:
            trend = "BULLISH"
            reason = "Bullish structure (Higher Highs)"
        elif lower_low:
            trend = "BEARISH"
            reason = "Bearish structure (Lower Lows)"
        else:
            trend = "NEUTRAL"
            reason = "No clear market structure"

        return trend, reason

    def price_action_signal(candle):
        body = abs(candle["close"] - candle["open"])
        wick_up = candle["high"] - max(candle["open"], candle["close"])
        wick_down = min(candle["open"], candle["close"]) - candle["low"]

        if candle["close"] > candle["open"] and body > wick_up:
            return "BULLISH"
        elif candle["close"] < candle["open"] and body > wick_down:
            return "BEARISH"
        return "NEUTRAL"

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
            "rr": "1:2"
        }

    def analyze_market(candles):
        last_candle = candles[-1]
        smc_trend, smc_reason = smc_trend_signal(candles)
        pa_signal = price_action_signal(last_candle)

        # Combined Decision
        if smc_trend == "BULLISH" and pa_signal == "BULLISH":
            signal = "BUY"
        elif smc_trend == "BEARISH" and pa_signal == "BEARISH":
            signal = "SELL"
        else:
            signal = "WAIT"

        risk = risk_management(last_candle, signal)
        return {
            "smc_trend": smc_trend,
            "smc_reason": smc_reason,
            "price_action": pa_signal,
            "signal": signal,
            "reason": f"{smc_reason} + {pa_signal} Price Action",
            "risk": risk
        }
