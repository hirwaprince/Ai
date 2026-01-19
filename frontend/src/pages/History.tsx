// src/pages/History.tsx

import { useState } from "react";
import {
  FaSearch,
  FaFilter,
  FaCalendarAlt,
  FaArrowUp,
  FaArrowDown,
  FaChartLine,
  FaEye,
  FaTrash,
  FaDownload,
  FaTimes,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";
import Layout from "../components/Layout";

interface AnalysisRecord {
  id: string;
  symbol: string;
  market: string;
  signal: "BUY" | "SELL" | "HOLD";
  confidence: number;
  entryPrice: string;
  targetPrice: string;
  stopLoss: string;
  status: "active" | "completed" | "stopped";
  result?: "profit" | "loss";
  profitLoss?: string;
  analyzedAt: string;
  completedAt?: string;
}

export default function History() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterMarket, setFilterMarket] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterSignal, setFilterSignal] = useState("all");
  const [selectedRecord, setSelectedRecord] = useState<AnalysisRecord | null>(null);

  // Mock data
  const records: AnalysisRecord[] = [
    {
      id: "1",
      symbol: "BTCUSD",
      market: "Crypto",
      signal: "BUY",
      confidence: 87,
      entryPrice: "67,432.00",
      targetPrice: "72,000.00",
      stopLoss: "65,000.00",
      status: "completed",
      result: "profit",
      profitLoss: "+6.78%",
      analyzedAt: "2024-12-10 14:30",
      completedAt: "2024-12-12 09:15",
    },
    {
      id: "2",
      symbol: "EURUSD",
      market: "Forex",
      signal: "SELL",
      confidence: 72,
      entryPrice: "1.0876",
      targetPrice: "1.0750",
      stopLoss: "1.0950",
      status: "active",
      analyzedAt: "2024-12-11 09:00",
    },
    {
      id: "3",
      symbol: "AAPL",
      market: "Stocks",
      signal: "BUY",
      confidence: 91,
      entryPrice: "189.45",
      targetPrice: "205.00",
      stopLoss: "180.00",
      status: "completed",
      result: "profit",
      profitLoss: "+8.21%",
      analyzedAt: "2024-12-08 10:30",
      completedAt: "2024-12-11 16:00",
    },
    {
      id: "4",
      symbol: "XAUUSD",
      market: "Commodities",
      signal: "BUY",
      confidence: 68,
      entryPrice: "2,345.00",
      targetPrice: "2,400.00",
      stopLoss: "2,300.00",
      status: "stopped",
      result: "loss",
      profitLoss: "-1.92%",
      analyzedAt: "2024-12-07 11:00",
      completedAt: "2024-12-09 08:30",
    },
    {
      id: "5",
      symbol: "ETHUSD",
      market: "Crypto",
      signal: "BUY",
      confidence: 84,
      entryPrice: "3,456.00",
      targetPrice: "3,800.00",
      stopLoss: "3,200.00",
      status: "active",
      analyzedAt: "2024-12-11 16:45",
    },
    {
      id: "6",
      symbol: "GBPUSD",
      market: "Forex",
      signal: "SELL",
      confidence: 76,
      entryPrice: "1.2654",
      targetPrice: "1.2500",
      stopLoss: "1.2750",
      status: "completed",
      result: "profit",
      profitLoss: "+1.22%",
      analyzedAt: "2024-12-06 08:00",
      completedAt: "2024-12-10 12:00",
    },
  ];

  // Filter records
  const filteredRecords = records.filter((record) => {
    const matchesSearch = record.symbol.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMarket = filterMarket === "all" || record.market === filterMarket;
    const matchesStatus = filterStatus === "all" || record.status === filterStatus;
    const matchesSignal = filterSignal === "all" || record.signal === filterSignal;
    return matchesSearch && matchesMarket && matchesStatus && matchesSignal;
  });

  // Stats
  const totalAnalyses = records.length;
  const profitableCount = records.filter((r) => r.result === "profit").length;
  const activeCount = records.filter((r) => r.status === "active").length;
  const winRate = totalAnalyses > 0 
    ? Math.round((profitableCount / records.filter(r => r.status !== "active").length) * 100) 
    : 0;

  return (
    <Layout>
      {/* Header */}
      <header className="sticky top-0 z-30 bg-dark-900/80 backdrop-blur-xl border-b border-white/5">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white">Analysis History</h1>
              <p className="text-sm text-gray-400">
                View all your past AI analyses and their results
              </p>
            </div>
            <button className="btn-secondary">
              <FaDownload />
              <span>Export</span>
            </button>
          </div>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Analyses", value: totalAnalyses, color: "text-white" },
            { label: "Active Signals", value: activeCount, color: "text-blue-400" },
            { label: "Profitable", value: profitableCount, color: "text-green-400" },
            { label: "Win Rate", value: `${winRate}%`, color: "text-primary-300" },
          ].map((stat, idx) => (
            <div key={idx} className="card p-4">
              <p className="text-sm text-gray-400">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color} mt-1`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="card p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by symbol..."
                className="input pl-12"
              />
            </div>

            {/* Market Filter */}
            <select
              value={filterMarket}
              onChange={(e) => setFilterMarket(e.target.value)}
              className="input w-full lg:w-40"
            >
              <option value="all">All Markets</option>
              <option value="Crypto">Crypto</option>
              <option value="Forex">Forex</option>
              <option value="Stocks">Stocks</option>
              <option value="Commodities">Commodities</option>
            </select>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input w-full lg:w-40"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="stopped">Stopped</option>
            </select>

            {/* Signal Filter */}
            <select
              value={filterSignal}
              onChange={(e) => setFilterSignal(e.target.value)}
              className="input w-full lg:w-32"
            >
              <option value="all">All Signals</option>
              <option value="BUY">BUY</option>
              <option value="SELL">SELL</option>
              <option value="HOLD">HOLD</option>
            </select>
          </div>
        </div>

        {/* Records Table */}
        <div className="card overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Symbol</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Market</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Signal</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Confidence</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Entry</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Target</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Status</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">P/L</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Date</th>
                  <th className="text-right p-4 text-sm font-medium text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="border-b border-white/5 hover:bg-dark-700/30 transition-colors"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          record.signal === "BUY" 
                            ? "bg-green-500/10" 
                            : record.signal === "SELL" 
                            ? "bg-red-500/10" 
                            : "bg-gray-500/10"
                        }`}>
                          {record.signal === "BUY" ? (
                            <FaArrowUp className="text-green-400" />
                          ) : record.signal === "SELL" ? (
                            <FaArrowDown className="text-red-400" />
                          ) : (
                            <FaChartLine className="text-gray-400" />
                          )}
                        </div>
                        <span className="font-medium text-white">{record.symbol}</span>
                      </div>
                    </td>
                    <td className="p-4 text-gray-400">{record.market}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-lg text-xs font-bold ${
                        record.signal === "BUY"
                          ? "bg-green-500/10 text-green-400"
                          : record.signal === "SELL"
                          ? "bg-red-500/10 text-red-400"
                          : "bg-gray-500/10 text-gray-400"
                      }`}>
                        {record.signal}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-dark-600 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              record.confidence >= 80
                                ? "bg-green-400"
                                : record.confidence >= 60
                                ? "bg-yellow-400"
                                : "bg-red-400"
                            }`}
                            style={{ width: `${record.confidence}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-400">{record.confidence}%</span>
                      </div>
                    </td>
                    <td className="p-4 text-white">{record.entryPrice}</td>
                    <td className="p-4 text-gray-400">{record.targetPrice}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                        record.status === "active"
                          ? "bg-blue-500/10 text-blue-400"
                          : record.status === "completed"
                          ? "bg-green-500/10 text-green-400"
                          : "bg-red-500/10 text-red-400"
                      }`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="p-4">
                      {record.profitLoss ? (
                        <span className={`font-medium ${
                          record.profitLoss.startsWith("+") ? "text-green-400" : "text-red-400"
                        }`}>
                          {record.profitLoss}
                        </span>
                      ) : (
                        <span className="text-gray-500">-</span>
                      )}
                    </td>
                    <td className="p-4 text-gray-400 text-sm">{record.analyzedAt}</td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedRecord(record)}
                          className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                        >
                          <FaEye />
                        </button>
                        <button className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="lg:hidden divide-y divide-white/5">
            {filteredRecords.map((record) => (
              <div key={record.id} className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      record.signal === "BUY" ? "bg-green-500/10" : "bg-red-500/10"
                    }`}>
                      {record.signal === "BUY" ? (
                        <FaArrowUp className="text-green-400" />
                      ) : (
                        <FaArrowDown className="text-red-400" />
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-white">{record.symbol}</p>
                      <p className="text-xs text-gray-500">{record.market}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-lg text-xs font-bold ${
                    record.signal === "BUY"
                      ? "bg-green-500/10 text-green-400"
                      : "bg-red-500/10 text-red-400"
                  }`}>
                    {record.signal}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Entry</p>
                    <p className="text-white">{record.entryPrice}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Target</p>
                    <p className="text-white">{record.targetPrice}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">P/L</p>
                    <p className={record.profitLoss?.startsWith("+") ? "text-green-400" : "text-red-400"}>
                      {record.profitLoss || "-"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                  <span className="text-xs text-gray-500">{record.analyzedAt}</span>
                  <button
                    onClick={() => setSelectedRecord(record)}
                    className="text-sm text-primary-300"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredRecords.length === 0 && (
            <div className="p-12 text-center">
              <FaChartLine className="text-4xl text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">No analyses found</p>
              <p className="text-sm text-gray-500 mt-1">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="card w-full max-w-lg p-6 animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Analysis Details</h3>
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5"
              >
                <FaTimes />
              </button>
            </div>

            <div className="space-y-4">
              {/* Symbol Header */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-dark-700/50">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  selectedRecord.signal === "BUY" ? "bg-green-500/10" : "bg-red-500/10"
                }`}>
                  {selectedRecord.signal === "BUY" ? (
                    <FaArrowUp className="text-xl text-green-400" />
                  ) : (
                    <FaArrowDown className="text-xl text-red-400" />
                  )}
                </div>
                <div>
                  <p className="text-xl font-bold text-white">{selectedRecord.symbol}</p>
                  <p className="text-sm text-gray-400">{selectedRecord.market}</p>
                </div>
                <span className={`ml-auto px-3 py-1 rounded-lg text-sm font-bold ${
                  selectedRecord.signal === "BUY"
                    ? "bg-green-500/10 text-green-400"
                    : "bg-red-500/10 text-red-400"
                }`}>
                  {selectedRecord.signal}
                </span>
              </div>

              {/* Price Info */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-3 rounded-xl bg-dark-700/30">
                  <p className="text-xs text-gray-500 mb-1">Entry Price</p>
                  <p className="font-bold text-white">{selectedRecord.entryPrice}</p>
                </div>
                <div className="p-3 rounded-xl bg-dark-700/30">
                  <p className="text-xs text-gray-500 mb-1">Target</p>
                  <p className="font-bold text-green-400">{selectedRecord.targetPrice}</p>
                </div>
                <div className="p-3 rounded-xl bg-dark-700/30">
                  <p className="text-xs text-gray-500 mb-1">Stop Loss</p>
                  <p className="font-bold text-red-400">{selectedRecord.stopLoss}</p>
                </div>
              </div>

              {/* Confidence */}
              <div className="p-4 rounded-xl bg-dark-700/30">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-400">AI Confidence</p>
                  <p className="font-bold text-primary-300">{selectedRecord.confidence}%</p>
                </div>
                <div className="h-2 bg-dark-600 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary-400 to-primary-300 rounded-full"
                    style={{ width: `${selectedRecord.confidence}%` }}
                  />
                </div>
              </div>

              {/* Status & Result */}
              <div className="flex items-center gap-4">
                <div className="flex-1 p-3 rounded-xl bg-dark-700/30">
                  <p className="text-xs text-gray-500 mb-1">Status</p>
                  <div className="flex items-center gap-2">
                    {selectedRecord.status === "completed" ? (
                      <FaCheckCircle className="text-green-400" />
                    ) : selectedRecord.status === "stopped" ? (
                      <FaTimesCircle className="text-red-400" />
                    ) : (
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                    )}
                    <span className="font-medium text-white capitalize">{selectedRecord.status}</span>
                  </div>
                </div>
                {selectedRecord.profitLoss && (
                  <div className="flex-1 p-3 rounded-xl bg-dark-700/30">
                    <p className="text-xs text-gray-500 mb-1">Profit/Loss</p>
                    <p className={`font-bold text-lg ${
                      selectedRecord.profitLoss.startsWith("+") ? "text-green-400" : "text-red-400"
                    }`}>
                      {selectedRecord.profitLoss}
                    </p>
                  </div>
                )}
              </div>

              {/* Dates */}
              <div className="text-sm text-gray-400 space-y-1">
                <p>Analyzed: {selectedRecord.analyzedAt}</p>
                {selectedRecord.completedAt && (
                  <p>Completed: {selectedRecord.completedAt}</p>
                )}
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button className="flex-1 btn-secondary">
                <FaChartLine />
                <span>View Chart</span>
              </button>
              <button
                onClick={() => setSelectedRecord(null)}
                className="flex-1 btn-primary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}