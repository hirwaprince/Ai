from app.smc.structure import smart_money_trend
from app.smc.logic import price_action_signal, risk_management


def analyze_market(candles):
    last_candle = candles[-1]

    smc = smart_money_trend(candles)
    pa = price_action_signal(last_candle)

    # FINAL DECISION
    if smc == "BULLISH" and pa == "BULLISH":
        signal = "BUY"
    elif smc == "BEARISH" and pa == "BEARISH":
        signal = "SELL"
    else:
        signal = "WAIT"

    risk = risk_management(last_candle, signal)

    return {
        "smart_money": smc,
        "price_action": pa,
        "signal": signal,
        "risk_management": risk,
        "note": "WAIT means confirmation required"
    }
