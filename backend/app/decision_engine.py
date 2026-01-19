from app.smc import detect_structure
from app.price_action import price_action_signal
from app.risk import risk_management

def analyze_market(candles):
    structure = detect_structure(candles)
    pa = price_action_signal(candles[-1])

    if structure == "BULLISH" and pa == "BULLISH":
        signal = "BUY"
    elif structure == "BEARISH" and pa == "BEARISH":
        signal = "SELL"
    else:
        return {
            "signal": "WAIT",
            "reason": "Waiting for Smart Money + Price Action alignment"
        }

    risk = risk_management(candles[-1], signal)

    return {
        "signal": signal,
        "structure": structure,
        "price_action": pa,
        "risk": risk
    }
