import { NextRequest, NextResponse } from 'next/server';

// AI Integration - supports OpenAI, Claude, and local models (Ollama/LM Studio)
interface AIConfig {
  provider: 'openai' | 'claude' | 'ollama' | 'lmstudio';
  model: string;
  apiKey?: string;
  baseUrl?: string;
}

interface MarketAnalysis {
  symbol: string;
  timeframe: string;
  signal: 'STRONG_BUY' | 'BUY' | 'NEUTRAL' | 'SELL' | 'STRONG_SELL';
  confidence: number;
  reasoning: string;
  indicators: { name: string; value: number; signal: string }[];
  predictions: { timeframe: string; target: number; probability: number }[];
  timestamp: Date;
}

// In-memory analysis store
const analyses: MarketAnalysis[] = [];

async function analyzeWithOpenAI(apiKey: string, prompt: string): Promise<string> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: 'You are an expert crypto trading analyst. Provide analysis in JSON format.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.3
    })
  });
  const data = await response.json();
  return data.choices[0].message.content;
}

async function analyzeWithClaude(apiKey: string, prompt: string): Promise<string> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-3-sonnet-20240229',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }]
    })
  });
  const data = await response.json();
  return data.content[0].text;
}

async function analyzeWithOllama(baseUrl: string, model: string, prompt: string): Promise<string> {
  const response = await fetch(`${baseUrl}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      prompt,
      stream: false
    })
  });
  const data = await response.json();
  return data.response;
}

async function analyzeWithLMStudio(baseUrl: string, prompt: string): Promise<string> {
  const response = await fetch(`${baseUrl}/v1/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'local',
      messages: [
        { role: 'system', content: 'You are an expert crypto trading analyst.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.3
    })
  });
  const data = await response.json();
  return data.choices[0].message.content;
}

async function fetchMarketData(symbol: string, interval: string) {
  const response = await fetch(`https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=100`);
  const klines = await response.json();
  
  const closes = klines.map((k: any) => parseFloat(k[4]));
  const highs = klines.map((k: any) => parseFloat(k[2]));
  const lows = klines.map((k: any) => parseFloat(k[3]));
  const volumes = klines.map((k: any) => parseFloat(k[5]));

  // Calculate indicators
  const rsi = calculateRSI(closes, 14);
  const ma20 = calculateMA(closes, 20);
  const ma50 = calculateMA(closes, 50);
  const currentPrice = closes[closes.length - 1];

  return {
    currentPrice,
    closes,
    highs,
    lows,
    volumes,
    rsi: rsi[rsi.length - 1],
    ma20: ma20[ma20.length - 1],
    ma50: ma50[ma50.length - 1],
    priceChange24h: ((currentPrice - closes[closes.length - 25]) / closes[closes.length - 25]) * 100
  };
}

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

function generateAnalysisPrompt(symbol: string, marketData: any, timeframe: string): string {
  return `Analyze ${symbol} on ${timeframe} timeframe:

Current Price: $${marketData.currentPrice}
24h Change: ${marketData.priceChange24h.toFixed(2)}%
RSI(14): ${marketData.rsi?.toFixed(2) || 'N/A'}
MA20: $${marketData.ma20?.toFixed(2) || 'N/A'}
MA50: $${marketData.ma50?.toFixed(2) || 'N/A'}

Recent prices (last 10): ${marketData.closes.slice(-10).map((p: number) => p.toFixed(2)).join(', ')}

Provide a JSON response with:
{
  "signal": "STRONG_BUY|BUY|NEUTRAL|SELL|STRONG_SELL",
  "confidence": 0-100,
  "reasoning": "detailed analysis",
  "predictions": [{"timeframe": "1h", "target": price, "probability": 0-1}]
}`;
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { action } = body;

  switch (action) {
    case 'analyze': {
      const { symbol, timeframe, provider, apiKey, baseUrl, model } = body;
      
      try {
        const marketData = await fetchMarketData(symbol, timeframe);
        const prompt = generateAnalysisPrompt(symbol, marketData, timeframe);

        let response: string;
        switch (provider) {
          case 'openai':
            response = await analyzeWithOpenAI(apiKey, prompt);
            break;
          case 'claude':
            response = await analyzeWithClaude(apiKey, prompt);
            break;
          case 'ollama':
            response = await analyzeWithOllama(baseUrl || 'http://localhost:11434', model || 'llama2', prompt);
            break;
          case 'lmstudio':
            response = await analyzeWithLMStudio(baseUrl || 'http://localhost:1234', prompt);
            break;
          default:
            // Generate mock analysis if no provider
            const signal = marketData.rsi < 30 ? 'STRONG_BUY' : marketData.rsi > 70 ? 'STRONG_SELL' : 'NEUTRAL';
            response = JSON.stringify({
              signal,
              confidence: 70 + Math.random() * 20,
              reasoning: `Based on RSI(${marketData.rsi?.toFixed(2)}) and price action, ${signal.toLowerCase()} signal detected.`,
              predictions: [
                { timeframe: '1h', target: marketData.currentPrice * 1.01, probability: 0.6 },
                { timeframe: '4h', target: marketData.currentPrice * 1.02, probability: 0.5 }
              ]
            });
        }

        let analysis: Partial<MarketAnalysis>;
        try {
          analysis = JSON.parse(response);
        } catch {
          analysis = {
            signal: 'NEUTRAL',
            confidence: 50,
            reasoning: response,
            predictions: []
          };
        }

        const fullAnalysis: MarketAnalysis = {
          symbol,
          timeframe,
          signal: analysis.signal || 'NEUTRAL',
          confidence: analysis.confidence || 50,
          reasoning: analysis.reasoning || '',
          indicators: [
            { name: 'RSI', value: marketData.rsi, signal: marketData.rsi < 30 ? 'BUY' : marketData.rsi > 70 ? 'SELL' : 'NEUTRAL' },
            { name: 'MA20', value: marketData.ma20, signal: marketData.currentPrice > marketData.ma20 ? 'BUY' : 'SELL' },
            { name: 'MA50', value: marketData.ma50, signal: marketData.currentPrice > marketData.ma50 ? 'BUY' : 'SELL' }
          ],
          predictions: analysis.predictions || [],
          timestamp: new Date()
        };

        analyses.unshift(fullAnalysis);
        if (analyses.length > 100) analyses.pop();

        return NextResponse.json(fullAnalysis);
      } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
    }

    case 'chat': {
      const { message, provider, apiKey, baseUrl, model } = body;
      
      try {
        let response: string;
        switch (provider) {
          case 'openai':
            response = await analyzeWithOpenAI(apiKey, message);
            break;
          case 'claude':
            response = await analyzeWithClaude(apiKey, message);
            break;
          case 'ollama':
            response = await analyzeWithOllama(baseUrl || 'http://localhost:11434', model || 'llama2', message);
            break;
          case 'lmstudio':
            response = await analyzeWithLMStudio(baseUrl || 'http://localhost:1234', message);
            break;
          default:
            response = 'AI provider not configured. Please set up OpenAI, Claude, Ollama, or LM Studio.';
        }
        return NextResponse.json({ response });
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
    case 'analyses':
      return NextResponse.json(analyses.slice(0, 50));

    case 'latest': {
      const symbol = searchParams.get('symbol');
      if (symbol) {
        return NextResponse.json(analyses.filter(a => a.symbol === symbol).slice(0, 5));
      }
      return NextResponse.json(analyses.slice(0, 5));
    }

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}