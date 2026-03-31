import { NextRequest, NextResponse } from 'next/server';

// Bot execution engine
interface BotInstance {
  id: string;
  name: string;
  type: 'DCA' | 'GRID' | 'SIGNAL' | 'AI' | 'ARBITRAGE';
  status: 'RUNNING' | 'PAUSED' | 'STOPPED';
  symbol: string;
  exchange: string;
  mode: 'demo' | 'real';
  config: Record<string, any>;
  deals: BotDeal[];
  stats: {
    totalTrades: number;
    winningTrades: number;
    totalProfit: number;
    winRate: number;
  };
  createdAt: Date;
  lastRun: Date;
}

interface BotDeal {
  id: string;
  botId: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  amount: number;
  entryPrice: number;
  exitPrice?: number;
  profit: number;
  status: 'OPEN' | 'CLOSED';
  safetyOrders: number;
  openedAt: Date;
  closedAt?: Date;
}

const bots = new Map<string, BotInstance>();
const botIntervals = new Map<string, NodeJS.Timeout>();

// Initialize sample bots
const sampleBots: BotInstance[] = [
  {
    id: 'bot-001',
    name: 'DCA BTC Long',
    type: 'DCA',
    status: 'RUNNING',
    symbol: 'BTCUSDT',
    exchange: 'binance',
    mode: 'demo',
    config: {
      baseOrderSize: 10,
      safetyOrderSize: 20,
      maxSafetyOrders: 5,
      takeProfitPercent: 1.5,
      stopLossPercent: 5,
      priceDeviation: 1
    },
    deals: [],
    stats: { totalTrades: 45, winningTrades: 31, totalProfit: 125.50, winRate: 68.9 },
    createdAt: new Date(),
    lastRun: new Date()
  },
  {
    id: 'bot-002',
    name: 'Grid ETH',
    type: 'GRID',
    status: 'RUNNING',
    symbol: 'ETHUSDT',
    exchange: 'binance',
    mode: 'demo',
    config: {
      gridLevels: 10,
      gridStep: 0.5,
      investmentPerGrid: 50,
      takeProfitPercent: 0.5
    },
    deals: [],
    stats: { totalTrades: 120, winningTrades: 90, totalProfit: 89.30, winRate: 75 },
    createdAt: new Date(),
    lastRun: new Date()
  },
  {
    id: 'bot-003',
    name: 'AI Signal Bot',
    type: 'AI',
    status: 'PAUSED',
    symbol: 'SOLUSDT',
    exchange: 'binance',
    mode: 'demo',
    config: {
      model: 'gpt-4',
      confidenceThreshold: 70,
      maxPositionSize: 100,
      indicators: ['RSI', 'MACD', 'BB']
    },
    deals: [],
    stats: { totalTrades: 15, winningTrades: 11, totalProfit: 45.20, winRate: 73.3 },
    createdAt: new Date(),
    lastRun: new Date()
  }
];

sampleBots.forEach(b => bots.set(b.id, b));

async function executeBot(bot: BotInstance) {
  if (bot.status !== 'RUNNING') return;

  try {
    // Fetch current price
    const priceResponse = await fetch(`https://api.binance.com/api/v3/ticker/price?symbol=${bot.symbol}`);
    const priceData = await priceResponse.json();
    const currentPrice = parseFloat(priceData.price);

    // Simulate bot logic based on type
    switch (bot.type) {
      case 'DCA':
        // DCA: Buy on dips, sell on peaks
        if (bot.deals.filter(d => d.status === 'OPEN').length < 3) {
          const shouldBuy = Math.random() > 0.7; // 30% chance to buy
          if (shouldBuy) {
            const deal: BotDeal = {
              id: `deal-${Date.now()}`,
              botId: bot.id,
              symbol: bot.symbol,
              side: 'BUY',
              amount: bot.config.baseOrderSize / currentPrice,
              entryPrice: currentPrice,
              profit: 0,
              status: 'OPEN',
              safetyOrders: 0,
              openedAt: new Date()
            };
            bot.deals.push(deal);
          }
        }
        break;

      case 'GRID':
        // Grid: Buy low, sell high within range
        const openDeals = bot.deals.filter(d => d.status === 'OPEN');
        for (const deal of openDeals) {
          const profitPercent = ((currentPrice - deal.entryPrice) / deal.entryPrice) * 100;
          if (profitPercent >= bot.config.takeProfitPercent) {
            deal.status = 'CLOSED';
            deal.exitPrice = currentPrice;
            deal.profit = (currentPrice - deal.entryPrice) * deal.amount;
            deal.closedAt = new Date();
            bot.stats.totalProfit += deal.profit;
            bot.stats.winningTrades++;
            bot.stats.totalTrades++;
          }
        }
        break;

      case 'AI':
        // AI: Use indicators to decide
        const rsiResponse = await fetch(`https://api.binance.com/api/v3/klines?symbol=${bot.symbol}&interval=1h&limit=15`);
        const klines = await rsiResponse.json();
        const closes = klines.map((k: any) => parseFloat(k[4]));
        
        // Calculate RSI
        let gains = 0, losses = 0;
        for (let i = 1; i < closes.length; i++) {
          const change = closes[i] - closes[i-1];
          if (change > 0) gains += change;
          else losses -= change;
        }
        const avgGain = gains / 14;
        const avgLoss = losses / 14;
        const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
        const rsi = 100 - (100 / (1 + rs));

        if (rsi < 30 && bot.deals.filter(d => d.status === 'OPEN').length < 2) {
          const deal: BotDeal = {
            id: `deal-${Date.now()}`,
            botId: bot.id,
            symbol: bot.symbol,
            side: 'BUY',
            amount: bot.config.maxPositionSize / currentPrice,
            entryPrice: currentPrice,
            profit: 0,
            status: 'OPEN',
            safetyOrders: 0,
            openedAt: new Date()
          };
          bot.deals.push(deal);
        }
        break;
    }

    bot.lastRun = new Date();
    bots.set(bot.id, bot);
  } catch (error) {
    console.error(`Bot ${bot.id} execution error:`, error);
  }
}

function startBotExecution(bot: BotInstance) {
  if (botIntervals.has(bot.id)) return;
  
  const interval = setInterval(() => {
    const currentBot = bots.get(bot.id);
    if (currentBot && currentBot.status === 'RUNNING') {
      executeBot(currentBot);
    }
  }, 10000); // Execute every 10 seconds

  botIntervals.set(bot.id, interval);
}

function stopBotExecution(botId: string) {
  const interval = botIntervals.get(botId);
  if (interval) {
    clearInterval(interval);
    botIntervals.delete(botId);
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');
  const botId = searchParams.get('botId');

  switch (action) {
    case 'list':
      return NextResponse.json(Array.from(bots.values()));

    case 'get':
      if (!botId) return NextResponse.json({ error: 'Bot ID required' }, { status: 400 });
      const bot = bots.get(botId);
      if (!bot) return NextResponse.json({ error: 'Bot not found' }, { status: 404 });
      return NextResponse.json(bot);

    case 'deals':
      if (!botId) return NextResponse.json({ error: 'Bot ID required' }, { status: 400 });
      const dealsBot = bots.get(botId);
      if (!dealsBot) return NextResponse.json({ error: 'Bot not found' }, { status: 404 });
      return NextResponse.json(dealsBot.deals);

    case 'stats':
      const allBots = Array.from(bots.values());
      return NextResponse.json({
        totalBots: allBots.length,
        running: allBots.filter(b => b.status === 'RUNNING').length,
        totalProfit: allBots.reduce((sum, b) => sum + b.stats.totalProfit, 0),
        totalTrades: allBots.reduce((sum, b) => sum + b.stats.totalTrades, 0),
        avgWinRate: allBots.reduce((sum, b) => sum + b.stats.winRate, 0) / allBots.length
      });

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { action } = body;

  switch (action) {
    case 'create': {
      const { name, type, symbol, exchange, mode, config } = body;
      const newBot: BotInstance = {
        id: `bot-${Date.now()}`,
        name,
        type,
        status: 'STOPPED',
        symbol,
        exchange: exchange || 'binance',
        mode: mode || 'demo',
        config: config || {},
        deals: [],
        stats: { totalTrades: 0, winningTrades: 0, totalProfit: 0, winRate: 0 },
        createdAt: new Date(),
        lastRun: new Date()
      };
      bots.set(newBot.id, newBot);
      return NextResponse.json(newBot);
    }

    case 'start': {
      const { botId } = body;
      const bot = bots.get(botId);
      if (!bot) return NextResponse.json({ error: 'Bot not found' }, { status: 404 });
      bot.status = 'RUNNING';
      bots.set(botId, bot);
      startBotExecution(bot);
      return NextResponse.json({ success: true, bot });
    }

    case 'stop': {
      const { botId } = body;
      const bot = bots.get(botId);
      if (!bot) return NextResponse.json({ error: 'Bot not found' }, { status: 404 });
      bot.status = 'STOPPED';
      bots.set(botId, bot);
      stopBotExecution(botId);
      return NextResponse.json({ success: true, bot });
    }

    case 'pause': {
      const { botId } = body;
      const bot = bots.get(botId);
      if (!bot) return NextResponse.json({ error: 'Bot not found' }, { status: 404 });
      bot.status = 'PAUSED';
      bots.set(botId, bot);
      stopBotExecution(botId);
      return NextResponse.json({ success: true, bot });
    }

    case 'delete': {
      const { botId } = body;
      stopBotExecution(botId);
      bots.delete(botId);
      return NextResponse.json({ success: true });
    }

    case 'update_config': {
      const { botId, config } = body;
      const bot = bots.get(botId);
      if (!bot) return NextResponse.json({ error: 'Bot not found' }, { status: 404 });
      bot.config = { ...bot.config, ...config };
      bots.set(botId, bot);
      return NextResponse.json({ success: true, bot });
    }

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}