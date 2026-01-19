// src/components/AnalysisResult.tsx

import {
  FaArrowUp,
  FaArrowDown,
  FaPause,
  FaChartLine,
  FaShieldAlt,
  FaExclamationTriangle,
  FaBullseye,
  FaHandHoldingUsd,
} from "react-icons/fa";
import { SMCAnalysis } from "../services/api";

interface AnalysisResultProps {
  market: string;
  timeframe: string;
  analysis: SMCAnalysis;
  candlesCount?: number;
}

export default function AnalysisResult({
  market,
  timeframe,
  analysis,
  candlesCount,
}: AnalysisResultProps) {
  // Signal styling
  const getSignalConfig = (signal: string) => {
    switch (signal) {
      case "BUY":
        return {
          color: "text-green-400",
          bg: "bg-green-500/10",
          border: "border-green-500/30",
          icon: FaArrowUp,
          gradient: "from-green-500/20 to-green-500/5",
        };
      case "SELL":
        return {
          color: "text-red-400",
          bg: "bg-red-500/10",
          border: "border-red-500/30",
          icon: FaArrowDown,
          gradient: "from-red-500/20 to-red-500/5",
        };
      default:
        return {
          color: "text-yellow-400",
          bg: "bg-yellow-500/10",
          border: "border-yellow-500/30",
          icon: FaPause,
          gradient: "from-yellow-500/20 to-yellow-500/5",
        };
    }
  };

  const getTrendConfig = (trend: string) => {
    switch (trend) {
      case "BULLISH":
        return { color: "text-green-400", bg: "bg-green-500/10" };
      case "BEARISH":
        return { color: "text-red-400", bg: "bg-red-500/10" };
      default:
        return { color: "text-gray-400", bg: "bg-gray-500/10" };
    }
  };

  const signalConfig = getSignalConfig(analysis.signal);
  const trendConfig = getTrendConfig(analysis.smc_trend);
  const paConfig = getTrendConfig(analysis.price_action);
  const SignalIcon = signalConfig.icon;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Main Signal Card */}
      <div
        className={`card p-6 border ${signalConfig.border} bg-gradient-to-br ${signalConfig.gradient}`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Signal Info */}
          <div className="flex items-center gap-5">
            <div
              className={`w-20 h-20 rounded-2xl ${signalConfig.bg} flex items-center justify-center`}
            >
              <SignalIcon className={`text-4xl ${signalConfig.color}`} />
            </div>
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="text-3xl font-bold text-white">{market}</h2>
                <span className="px-3 py-1 bg-dark-700/50 rounded-lg text-sm text-gray-400">
                  {timeframe}
                </span>
                {candlesCount && (
                  <span className="px-3 py-1 bg-dark-700/50 rounded-lg text-xs text-gray-500">
                    {candlesCount} candles
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 mt-2">
                <span className={`text-4xl font-black ${signalConfig.color}`}>
                  {analysis.signal}
                </span>
                {analysis.signal !== "WAIT" && (
                  <span className="text-gray-400">Signal</span>
                )}
              </div>
            </div>
          </div>

          {/* Signal Badge */}
          <div className="flex flex-col items-center">
            <div
              className={`px-6 py-3 rounded-2xl ${signalConfig.bg} ${signalConfig.border} border`}
            >
              <p className={`text-2xl font-bold ${signalConfig.color}`}>
                {analysis.signal === "BUY"
                  ? "🟢 LONG"
                  : analysis.signal === "SELL"
                  ? "🔴 SHORT"
                  : "⏸️ WAIT"}
              </p>
            </div>
            <p className="text-xs text-gray-500 mt-2">Recommended Action</p>
          </div>
        </div>

        {/* Reason */}
        <div className="mt-6 p-4 rounded-xl bg-dark-800/50 border border-white/5">
          <p className="text-gray-300">
            <span className="text-primary-300 font-medium">Analysis: </span>
            {analysis.reason}
          </p>
        </div>
      </div>

      {/* Analysis Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* SMC Trend */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <FaChartLine className="text-blue-400" />
            </div>
            <div>
              <h3 className="font-bold text-white">Smart Money Structure</h3>
              <p className="text-xs text-gray-500">Market Structure Analysis</p>
            </div>
          </div>

          <div className={`p-4 rounded-xl ${trendConfig.bg}`}>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Trend</span>
              <span className={`text-xl font-bold ${trendConfig.color}`}>
                {analysis.smc_trend}
              </span>
            </div>
          </div>

          <p className="mt-4 text-sm text-gray-400">{analysis.smc_reason}</p>
        </div>

        {/* Price Action */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
              <FaBullseye className="text-purple-400" />
            </div>
            <div>
              <h3 className="font-bold text-white">Price Action</h3>
              <p className="text-xs text-gray-500">Candlestick Analysis</p>
            </div>
          </div>

          <div className={`p-4 rounded-xl ${paConfig.bg}`}>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Signal</span>
              <span className={`text-xl font-bold ${paConfig.color}`}>
                {analysis.price_action}
              </span>
            </div>
          </div>

          <p className="mt-4 text-sm text-gray-400">
            Based on the latest candlestick pattern analysis
          </p>
        </div>
      </div>

      {/* Risk Management */}
      {analysis.risk ? (
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary-300/10 flex items-center justify-center">
              <FaShieldAlt className="text-primary-300" />
            </div>
            <div>
              <h3 className="font-bold text-white">Risk Management</h3>
              <p className="text-xs text-gray-500">
                Entry, Stop Loss & Take Profit Levels
              </p>
            </div>
            <span className="ml-auto px-3 py-1 bg-primary-300/10 text-primary-300 rounded-lg text-sm font-medium">
              R:R {analysis.risk.rr}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Entry */}
            <div className="p-4 rounded-xl bg-dark-700/50 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <FaHandHoldingUsd className="text-primary-300" />
                <span className="text-sm text-gray-400">Entry Price</span>
              </div>
              <p className="text-2xl font-bold text-primary-300">
                {analysis.risk.entry.toFixed(5)}
              </p>
            </div>

            {/* Take Profit */}
            <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/20">
              <div className="flex items-center gap-2 mb-2">
                <FaArrowUp className="text-green-400" />
                <span className="text-sm text-gray-400">Take Profit</span>
              </div>
              <p className="text-2xl font-bold text-green-400">
                {analysis.risk.take_profit.toFixed(5)}
              </p>
              <p className="text-xs text-green-400/60 mt-1">
                +
                {(
                  ((analysis.risk.take_profit - analysis.risk.entry) /
                    analysis.risk.entry) *
                  100
                ).toFixed(2)}
                %
              </p>
            </div>

            {/* Stop Loss */}
            <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/20">
              <div className="flex items-center gap-2 mb-2">
                <FaArrowDown className="text-red-400" />
                <span className="text-sm text-gray-400">Stop Loss</span>
              </div>
              <p className="text-2xl font-bold text-red-400">
                {analysis.risk.stop_loss.toFixed(5)}
              </p>
              <p className="text-xs text-red-400/60 mt-1">
                {(
                  ((analysis.risk.stop_loss - analysis.risk.entry) /
                    analysis.risk.entry) *
                  100
                ).toFixed(2)}
                %
              </p>
            </div>
          </div>

          {/* Visual Risk/Reward Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-xs text-gray-500 mb-2">
              <span>Stop Loss</span>
              <span>Entry</span>
              <span>Take Profit</span>
            </div>
            <div className="h-3 rounded-full bg-dark-600 overflow-hidden flex">
              <div className="w-1/3 bg-red-500/50" />
              <div className="w-1/3 bg-primary-300/50" />
              <div className="w-1/3 bg-green-500/50" />
            </div>
          </div>
        </div>
      ) : (
        /* No Trade Setup */
        <div className="card p-6 border border-yellow-500/20 bg-yellow-500/5">
          <div className="flex items-center gap-3">
            <FaExclamationTriangle className="text-2xl text-yellow-400" />
            <div>
              <h3 className="font-bold text-yellow-400">No Trade Setup</h3>
              <p className="text-sm text-gray-400">
                The current market conditions don't provide a clear trading
                opportunity. Wait for SMC trend and Price Action to align.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Analysis Summary */}
      <div className="card p-4 bg-dark-800/30">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <span className="text-gray-500">SMC:</span>
            <span className={trendConfig.color}>{analysis.smc_trend}</span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-500">PA:</span>
            <span className={paConfig.color}>{analysis.price_action}</span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-500">Signal:</span>
            <span className={signalConfig.color}>{analysis.signal}</span>
          </div>
          <span className="text-xs text-gray-600">
            Analyzed at {new Date().toLocaleTimeString()}
          </span>
        </div>
      </div>
    </div>
  );
}