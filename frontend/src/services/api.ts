// src/services/api.ts

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

// ============================================
// Types - Matching your FastAPI backend
// ============================================

export interface RiskManagement {
  entry: number;
  stop_loss: number;
  take_profit: number;
  rr: string;
}

export interface SMCAnalysis {
  smc_trend: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  smc_reason: string;
  price_action: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  signal: 'BUY' | 'SELL' | 'WAIT';
  reason: string;
  risk: RiskManagement | null;
}

export interface AnalysisResponse {
  success: boolean;
  market: string;
  timeframe: string;
  candles_count?: number;
  analysis: SMCAnalysis;
}

export interface HealthResponse {
  status: string;
  message?: string;
  service?: string;
}

// ============================================
// API Helper
// ============================================

async function fetchAPI<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Something went wrong');
    }

    return data;
  } catch (error: any) {
    if (error.message === 'Failed to fetch') {
      throw new Error('Cannot connect to server. Is the backend running?');
    }
    throw error;
  }
}

// ============================================
// API Methods
// ============================================

export const api = {
  // Health check
  health: async (): Promise<HealthResponse> => {
    return fetchAPI('/health');
  },

  // Test connection
  ping: async (): Promise<{ message: string }> => {
    return fetchAPI('/');
  },

  // Analyze with live data from yfinance
  analyzeLive: async (
    symbol: string,
    interval: string = '15m',
    nCandles: number = 50
  ): Promise<AnalysisResponse> => {
    return fetchAPI('/analyze-market-live', {
      method: 'POST',
      body: JSON.stringify({
        symbol: symbol.toUpperCase(),
        interval,
        n_candles: nCandles,
      }),
    });
  },

  // Analyze with custom candles (if needed)
  analyzeCustom: async (
    market: string,
    timeframe: string,
    candles: Array<{ open: number; high: number; low: number; close: number }>
  ): Promise<AnalysisResponse> => {
    return fetchAPI('/analyze-market', {
      method: 'POST',
      body: JSON.stringify({
        market,
        timeframe,
        candles,
      }),
    });
  },
};

export default api;