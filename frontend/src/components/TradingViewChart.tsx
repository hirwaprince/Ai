// src/components/TradingViewChart.tsx

import { useEffect, useRef, memo } from "react";

interface TradingViewChartProps {
  symbol: string;
  theme?: "dark" | "light";
  interval?: string;
  height?: number;
  autosize?: boolean;
}

function TradingViewChart({
  symbol = "BINANCE:BTCUSDT",
  theme = "dark",
  interval = "D",
  height = 400,
  autosize = true,
}: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear previous widget
    containerRef.current.innerHTML = "";

    // Create script element
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      autosize: autosize,
      symbol: symbol,
      interval: interval,
      timezone: "Etc/UTC",
      theme: theme,
      style: "1",
      locale: "en",
      enable_publishing: false,
      allow_symbol_change: true,
      calendar: false,
      support_host: "https://www.tradingview.com",
      hide_top_toolbar: false,
      hide_legend: false,
      save_image: false,
      backgroundColor: theme === "dark" ? "rgba(6, 7, 7, 1)" : "rgba(255, 255, 255, 1)",
      gridColor: theme === "dark" ? "rgba(42, 46, 57, 0.3)" : "rgba(42, 46, 57, 0.1)",
      studies: [
        "RSI@tv-basicstudies",
        "MASimple@tv-basicstudies",
        "MACD@tv-basicstudies"
      ],
    });

    const widgetContainer = document.createElement("div");
    widgetContainer.className = "tradingview-widget-container__widget";
    widgetContainer.style.height = autosize ? "100%" : `${height}px`;
    widgetContainer.style.width = "100%";

    containerRef.current.appendChild(widgetContainer);
    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [symbol, theme, interval, height, autosize]);

  return (
    <div
      ref={containerRef}
      className="tradingview-widget-container"
      style={{ height: autosize ? "100%" : height, width: "100%" }}
    />
  );
}

export default memo(TradingViewChart);