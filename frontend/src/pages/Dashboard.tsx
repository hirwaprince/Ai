// src/pages/Dashboard.tsx

import { useState, useEffect } from "react";
import {
  FaSearch,
  FaBell,
  FaRobot,
  FaLightbulb,
  FaExclamationTriangle,
  FaChartLine,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";
import Layout from "../components/Layout";
import { useAuth } from "../App";
import { api, AnalysisResponse } from "../services/api";
import AnalysisResult from "../components/AnalysisResult";

// Popular symbols for quick access
const QUICK_SYMBOLS = [
  { symbol: "BTCUSD", label: "BTC/USD", category: "Crypto" },
  { symbol: "ETHUSD", label: "ETH/USD", category: "Crypto" },
  { symbol: "EURUSD", label: "EUR/USD", category: "Forex" },
  { symbol: "GBPUSD", label: "GBP/USD", category: "Forex" },
  { symbol: "XAUUSD", label: "XAU/USD", category: "Commodity" },
  { symbol: "AAPL", label: "AAPL", category: "Stock" },
];

const TIMEFRAMES = [
  { value: "5m", label: "5M" },
  { value: "15m", label: "15M" },
  { value: "1h", label: "1H" },
  { value: "4h", label: "4H" },
  { value: "1d", label: "1D" },
];

export default function Dashboard() {
  const { user } = useAuth();
  
  // State
  const [symbolInput, setSymbolInput] = useState("");
  const [timeframe, setTimeframe] = useState("15m");
  const [nCandles, setNCandles] = useState(50);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [backendStatus, setBackendStatus] = useState<"checking" | "online" | "offline">("checking");

  // Check backend status on mount
  useEffect(() => {
    const checkBackend = async () => {
      try {
        await api.health();
        setBackendStatus("online");
      } catch {
        setBackendStatus("offline");
      }
    };
    checkBackend();
  }, []);

  // Get greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  // Handle analysis
  const handleAnalyze = async () => {
    if (!symbolInput.trim()) return;

    setIsAnalyzing(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await api.analyzeLive(
        symbolInput.toUpperCase(),
        timeframe,
        nCandles
      );
      setAnalysisResult(result);
    } catch (err: any) {
      console.error("Analysis failed:", err);
      setError(err.message || "Failed to analyze. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Handle quick symbol click
  const handleQuickSymbol = (symbol: string) => {
    setSymbolInput(symbol);
  };

  // Handle Enter key
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && symbolInput.trim() && !isAnalyzing) {
      handleAnalyze();
    }
  };

  return (
    <Layout>
      {/* Header */}
      <header className="sticky top-0 z-30 bg-dark-900/80 backdrop-blur-xl border-b border-white/5">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white">
                {getGreeting()}, {user?.name?.split(" ")[0] || "Trader"}!
              </h1>
              <p className="text-sm text-gray-400">
                Smart Money Concept Analysis
              </p>
            </div>

            <div className="flex items-center gap-4">
              {/* Backend Status */}
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-800/50 border border-white/5">
                {backendStatus === "checking" ? (
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                ) : backendStatus === "online" ? (
                  <FaCheckCircle className="text-green-400 text-sm" />
                ) : (
                  <FaTimesCircle className="text-red-400 text-sm" />
                )}
                <span className="text-xs text-gray-400">
                  API {backendStatus}
                </span>
              </div>

              <button className="relative p-2.5 rounded-xl bg-dark-800/50 border border-white/10 text-gray-400 hover:text-white transition-colors">
                <FaBell />
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary-300 rounded-full" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Backend Offline Warning */}
        {backendStatus === "offline" && (
          <div className="card p-4 border border-red-500/30 bg-red-500/10">
            <div className="flex items-center gap-3">
              <FaExclamationTriangle className="text-red-400 text-xl" />
              <div>
                <p className="font-medium text-red-400">Backend Offline</p>
                <p className="text-sm text-gray-400">
                  Cannot connect to the API server. Make sure your FastAPI backend is running on{" "}
                  <code className="px-1 py-0.5 bg-dark-700 rounded text-primary-300">
                    http://127.0.0.1:8000
                  </code>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Analysis Input Card */}
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4">
            <FaRobot className="text-primary-300 text-xl" />
            <h2 className="font-bold text-lg text-white">AI Market Analysis</h2>
            <span className="px-2 py-0.5 bg-primary-300/10 text-primary-300 text-xs rounded-full">
              SMC + Price Action
            </span>
          </div>

          <div className="space-y-4">
            {/* Symbol Input Row */}
            <div className="flex flex-col lg:flex-row gap-3">
              {/* Symbol Input */}
              <div className="flex-1 relative">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  value={symbolInput}
                  onChange={(e) => setSymbolInput(e.target.value.toUpperCase())}
                  onKeyDown={handleKeyDown}
                  placeholder="Enter symbol (BTCUSD, EURUSD, AAPL...)"
                  disabled={backendStatus === "offline"}
                  className="w-full pl-12 pr-4 py-4 bg-dark-700/50 border border-white/10 rounded-xl text-white text-lg placeholder-gray-500 focus:outline-none focus:border-primary-300/50 transition-colors disabled:opacity-50"
                />
              </div>

              {/* Timeframe Selector */}
              <div className="flex gap-1 p-1 bg-dark-700/30 rounded-xl">
                {TIMEFRAMES.map((tf) => (
                  <button
                    key={tf.value}
                    onClick={() => setTimeframe(tf.value)}
                    className={`px-4 py-3 rounded-lg font-medium text-sm transition-all ${
                      timeframe === tf.value
                        ? "bg-primary-300/20 text-primary-300"
                        : "text-gray-400 hover:text-white hover:bg-dark-600/50"
                    }`}
                  >
                    {tf.label}
                  </button>
                ))}
              </div>

              {/* Analyze Button */}
              <button
                onClick={handleAnalyze}
                disabled={!symbolInput.trim() || isAnalyzing || backendStatus === "offline"}
                className="px-8 py-4 bg-gradient-to-r from-primary-400 to-primary-500 hover:from-primary-300 hover:to-primary-400 disabled:from-gray-600 disabled:to-gray-700 text-dark-900 disabled:text-gray-400 font-bold rounded-xl transition-all disabled:cursor-not-allowed whitespace-nowrap"
              >
                {isAnalyzing ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin" />
                    Analyzing...
                  </span>
                ) : (
                  "Analyze"
                )}
              </button>
            </div>

            {/* Quick Symbols */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-gray-500">Quick:</span>
              {QUICK_SYMBOLS.map((item) => (
                <button
                  key={item.symbol}
                  onClick={() => handleQuickSymbol(item.symbol)}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                    symbolInput === item.symbol
                      ? "bg-primary-300/20 text-primary-300 border border-primary-300/30"
                      : "bg-dark-700/50 text-gray-400 hover:text-white hover:bg-dark-600/50 border border-transparent"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Info */}
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <FaLightbulb className="text-yellow-400" />
              <span>
                Analyzes market using Smart Money Concepts (Higher Highs/Lower Lows) + Price Action
              </span>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="card p-4 border border-red-500/30 bg-red-500/10 animate-fade-in">
            <div className="flex items-start gap-3">
              <FaExclamationTriangle className="text-red-400 mt-0.5" />
              <div>
                <p className="font-medium text-red-400">Analysis Failed</p>
                <p className="text-sm text-gray-400 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isAnalyzing && (
          <div className="card p-8">
            <div className="flex flex-col items-center justify-center py-12">
              <div className="relative w-24 h-24">
                <div className="absolute inset-0 border-4 border-primary-300/20 rounded-full" />
                <div className="absolute inset-0 border-4 border-primary-300 rounded-full border-t-transparent animate-spin" />
                <FaChartLine className="absolute inset-0 m-auto text-3xl text-primary-300 animate-pulse" />
              </div>
              <p className="text-white font-medium mt-6 text-lg">
                Analyzing {symbolInput}...
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Detecting Smart Money patterns
              </p>
              <div className="flex flex-wrap justify-center gap-2 mt-6">
                {["Market Structure", "Price Action", "Risk Levels"].map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 bg-dark-700/50 rounded-full text-xs text-gray-400 animate-pulse"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Analysis Result */}
        {analysisResult && !isAnalyzing && (
          <AnalysisResult
            market={analysisResult.market}
            timeframe={analysisResult.timeframe}
            analysis={analysisResult.analysis}
            candlesCount={analysisResult.candles_count}
          />
        )}

        {/* Empty State - Show instructions when nothing is happening */}
        {!analysisResult && !isAnalyzing && !error && (
          <div className="card p-8 text-center">
            <FaChartLine className="text-5xl text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">
              Ready to Analyze
            </h3>
            <p className="text-gray-400 max-w-md mx-auto">
              Enter any trading symbol above and click Analyze to get AI-powered
              Smart Money Concept analysis with entry, stop loss, and take profit levels.
            </p>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              {[
                { title: "SMC Structure", desc: "Higher Highs / Lower Lows detection" },
                { title: "Price Action", desc: "Candlestick pattern analysis" },
                { title: "Risk Management", desc: "Auto-calculated SL/TP with 1:2 R:R" },
              ].map((item) => (
                <div key={item.title} className="p-4 rounded-xl bg-dark-700/30">
                  <p className="font-medium text-primary-300">{item.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}