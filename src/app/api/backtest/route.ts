import { NextRequest, NextResponse } from 'next/server';

interface BacktestConfig {
  symbol: string;
  interval: string;
  strategy: string;
  startDate: string;
  endDate: string;
  initialCapital: number;
  positionSize: number;
  stopLoss?: number;
  takeProfit?: number;
  commission: number;
}

interface BacktestResult {
  id: string;
  config: BacktestConfig;
  trades: BacktestTrade[];
  stats: {
    totalTrades: number;
    winningTrades: number;
    losingTrades: number;
    winRate: number;
    totalProfit: number;
    totalReturn: number;
    maxDrawdown: number;
    profitFactor: number;
    sharpeRatio: number;
    avgWin: number;
    avgLoss: number;
    largestWin: number;
    largestLoss: number;
    finalCapital: number;
  };
  equityCurve: { date: string; equity: number }[];
  createdAt: Date;
}

interface BacktestTrade {
  id: string;
  entryTime: Date;
  exitTime: Date;
  side: 'LONG' | 'SHORT';
  entryPrice: number;
  exitPrice: number;
  quantity: number;
  profit: number;
  profitPercent: number;
  commission: number;
}

const backtests = new Map<string, BacktestResult>();

function calculateRSI(data: number[], period: number): number[] {
  const result: number[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period) { result.push(50); continue; }
    let gains = 0, losses = 0;
    for (let j = i - period + 1; j <= i; j++) {
      const change = data[j] - data[j - 1];
      if (change > 0) gains += change;
      else losses -= change;
    }
    const avgGain = gains / period;
    const avgLoss = losses / period;
    const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    result.push(100 - (100 / (1 + rs)));
  }
  return result;
}

function calculateMA(data: number[], period: number): number[] {
  const result: number[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) { result.push(data[i]); continue; }
    result.push(data.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0) / period);
  }
  return result;
}

async function runBacktest(config: BacktestConfig): Promise<BacktestResult> {
  // Fetch historical data
  const response = await fetch(
    `https://api.binance.com/api/v3/klines?symbol=${config.symbol}&interval=${config.interval}&limit=1000`
  );
  const klines = await response.json();

  const closes = klines.map((k: any) => parseFloat(k[4]));
  const times = klines.map((k: any) => new Date(k[0]));

  let capital = config.initialCapital;
  let position: { side: 'LONG' | 'SHORT'; entryPrice: number; quantity: number; entryTime: Date } | null = null;
  const trades: BacktestTrade[] = [];
  const equityCurve: { date: string; equity: number }[] = [];

  // Strategy logic
  for (let i = 50; i < closes.length; i++) {
    const ma20 = calculateMA(closes, 20);
    const ma50 = calculateMA(closes, 50);
    const rsi = calculateRSI(closes, 14);

    const currentPrice = closes[i];
    const currentTime = times[i];

    // Entry logic based on strategy
    if (!position) {
      let shouldEnter = false;
      let side: 'LONG' | 'SHORT' = 'LONG';

      switch (config.strategy) {
        case 'MA_CROSSOVER':
          shouldEnter = ma20[i] > ma50[i] && ma20[i - 1] <= ma50[i - 1];
          side = 'LONG';
          break;
        case 'RSI':
          shouldEnter = rsi[i] < 30;
          side = 'LONG';
          break;
        case 'MA_RSI':
          shouldEnter = ma20[i] > ma50[i] && rsi[i] < 40;
          side = 'LONG';
          break;
        default:
          shouldEnter = ma20[i] > ma50[i];
          side = 'LONG';
      }

      if (shouldEnter) {
        const quantity = (capital * config.positionSize / 100) / currentPrice;
        position = {
          side,
          entryPrice: currentPrice,
          quantity,
          entryTime: currentTime
        };
      }
    } else {
      // Exit logic
      let shouldExit = false;
      const pnlPercent = ((currentPrice - position.entryPrice) / position.entryPrice) * 100;

      if (config.takeProfit && pnlPercent >= config.takeProfit) shouldExit = true;
      if (config.stopLoss && pnlPercent <= -config.stopLoss) shouldExit = true;

      // Also exit on signal reversal
      if (config.strategy === 'MA_CROSSOVER' && ma20[i] < ma50[i]) shouldExit = true;
      if (config.strategy === 'RSI' && rsi[i] > 70) shouldExit = true;

      if (shouldExit) {
        const profit = (currentPrice - position.entryPrice) * position.quantity;
        const commission = Math.abs(profit) * config.commission / 100;
        capital += profit - commission;

        trades.push({
          id: `trade-${trades.length + 1}`,
          entryTime: position.entryTime,
          exitTime: currentTime,
          side: position.side,
          entryPrice: position.entryPrice,
          exitPrice: currentPrice,
          quantity: position.quantity,
          profit: profit - commission,
          profitPercent: pnlPercent,
          commission
        });

        position = null;
      }
    }

    // Record equity
    let unrealizedPnl = 0;
    if (position) {
      unrealizedPnl = (closes[i] - position.entryPrice) * position.quantity;
    }
    equityCurve.push({
      date: times[i].toISOString().split('T')[0],
      equity: capital + unrealizedPnl
    });
  }

  // Calculate statistics
  const winningTrades = trades.filter(t => t.profit > 0);
  const losingTrades = trades.filter(t => t.profit < 0);
  const totalProfit = trades.reduce((sum, t) => sum + t.profit, 0);
  const maxEquity = Math.max(...equityCurve.map(e => e.equity));
  const minEquityAfterMax = Math.min(...equityCurve.filter(e => e.equity <= maxEquity).map(e => e.equity));
  const maxDrawdown = ((maxEquity - minEquityAfterMax) / maxEquity) * 100;

  const result: BacktestResult = {
    id: `bt-${Date.now()}`,
    config,
    trades,
    stats: {
      totalTrades: trades.length,
      winningTrades: winningTrades.length,
      losingTrades: losingTrades.length,
      winRate: trades.length > 0 ? (winningTrades.length / trades.length) * 100 : 0,
      totalProfit,
      totalReturn: ((capital - config.initialCapital) / config.initialCapital) * 100,
      maxDrawdown,
      profitFactor: losingTrades.length > 0 
        ? Math.abs(winningTrades.reduce((s, t) => s + t.profit, 0) / losingTrades.reduce((s, t) => s + t.profit, 0))
        : winningTrades.length > 0 ? 999 : 0,
      sharpeRatio: calculateSharpe(equityCurve.map(e => e.equity)),
      avgWin: winningTrades.length > 0 ? winningTrades.reduce((s, t) => s + t.profit, 0) / winningTrades.length : 0,
      avgLoss: losingTrades.length > 0 ? losingTrades.reduce((s, t) => s + t.profit, 0) / losingTrades.length : 0,
      largestWin: winningTrades.length > 0 ? Math.max(...winningTrades.map(t => t.profit)) : 0,
      largestLoss: losingTrades.length > 0 ? Math.min(...losingTrades.map(t => t.profit)) : 0,
      finalCapital: capital
    },
    equityCurve,
    createdAt: new Date()
  };

  backtests.set(result.id, result);
  return result;
}

function calculateSharpe(equity: number[]): number {
  if (equity.length < 2) return 0;
  const returns = [];
  for (let i = 1; i < equity.length; i++) {
    returns.push((equity[i] - equity[i - 1]) / equity[i - 1]);
  }
  const avgReturn = returns.reduce((a, b) => a + b, 0) / returns.length;
  const variance = returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / returns.length;
  const stdDev = Math.sqrt(variance);
  return stdDev > 0 ? (avgReturn / stdDev) * Math.sqrt(252) : 0;
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { action } = body;

  switch (action) {
    case 'run': {
      const { config } = body;
      try {
        const result = await runBacktest(config);
        return NextResponse.json(result);
      } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
    }

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');

  switch (action) {
    case 'list':
      return NextResponse.json(Array.from(backtests.values()));

    case 'get': {
      const id = searchParams.get('id');
      if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });
      const bt = backtests.get(id);
      if (!bt) return NextResponse.json({ error: 'Not found' }, { status: 404 });
      return NextResponse.json(bt);
    }

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}