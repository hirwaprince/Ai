// src/components/TradingViewMiniChart.tsx

import { useEffect, useRef, memo } from "react";

interface TradingViewMiniChartProps {
  symbol: string;
  theme?: "dark" | "light";
  width?: string | number;
  height?: number;
}

function TradingViewMiniChart({
  symbol = "BINANCE:BTCUSDT",
  theme = "dark",
  width = "100%",
  height = 220,
}: TradingViewMiniChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbol: symbol,
      width: width,
      height: height,
      locale: "en",
      dateRange: "12M",
      colorTheme: theme,
      isTransparent: true,
      autosize: false,
      largeChartUrl: "",
    });

    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [symbol, theme, width, height]);

  return (
    <div
      ref={containerRef}
      className="tradingview-widget-container"
      style={{ height, width }}
    />
  );
}

export default memo(TradingViewMiniChart);