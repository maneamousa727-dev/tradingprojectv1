'use client';

import { useState, useEffect, useCallback } from 'react';
import { TrendingUp, TrendingDown, Wifi, WifiOff, RefreshCw } from 'lucide-react';

interface PriceData {
  symbol: string;
  price: number;
  change24h: number;
  changePercent: number;
  high24h: number;
  low24h: number;
  volume: number;
}

const DEFAULT_PAIRS = ['BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'BNBUSDT', 'XRPUSDT', 'ADAUSDT', 'DOGEUSDT', 'DOTUSDT'];

export function RealTimePriceTicker({ pairs = DEFAULT_PAIRS, onPairClick }: { pairs?: string[]; onPairClick?: (symbol: string) => void }) {
  const [prices, setPrices] = useState<Map<string, PriceData>>(new Map());
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [isLoading, setIsLoading] = useState(true);

  const fetchPrices = useCallback(async () => {
    try {
      const response = await fetch('/api/binance?endpoint=ticker/24hr');
      const data = await response.json();
      
      if (Array.isArray(data)) {
        const newPrices = new Map<string, PriceData>();
        data.filter((t: any) => pairs.includes(t.symbol)).forEach((ticker: any) => {
          newPrices.set(ticker.symbol, {
            symbol: ticker.symbol,
            price: parseFloat(ticker.lastPrice),
            change24h: parseFloat(ticker.priceChange),
            changePercent: parseFloat(ticker.priceChangePercent),
            high24h: parseFloat(ticker.highPrice),
            low24h: parseFloat(ticker.lowPrice),
            volume: parseFloat(ticker.volume)
          });
        });
        setPrices(newPrices);
        setIsConnected(true);
        setLastUpdate(new Date());
      }
    } catch (error) {
      console.error('Failed to fetch prices:', error);
      setIsConnected(false);
    } finally {
      setIsLoading(false);
    }
  }, [pairs]);

  useEffect(() => {
    fetchPrices();
    const interval = setInterval(fetchPrices, 5000); // Update every 5 seconds
    return () => clearInterval(interval);
  }, [fetchPrices]);

  const formatPrice = (price: number) => {
    if (price >= 1000) return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (price >= 1) return price.toFixed(2);
    return price.toFixed(6);
  };

  const formatVolume = (vol: number) => {
    if (vol >= 1e9) return (vol / 1e9).toFixed(2) + 'B';
    if (vol >= 1e6) return (vol / 1e6).toFixed(2) + 'M';
    if (vol >= 1e3) return (vol / 1e3).toFixed(2) + 'K';
    return vol.toFixed(2);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <RefreshCw className="animate-spin text-blue-500" size={24} />
        <span className="ml-2 text-gray-400">Loading prices...</span>
      </div>
    );
  }

  return (
    <div className="bg-neutral-800 rounded-xl border border-neutral-700 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-neutral-700">
        <div className="flex items-center gap-2">
          {isConnected ? (
            <Wifi size={16} className="text-green-400" />
          ) : (
            <WifiOff size={16} className="text-red-400" />
          )}
          <span className="text-white font-medium">Live Prices</span>
          <span className="text-xs text-gray-500">
            Updated: {lastUpdate.toLocaleTimeString()}
          </span>
        </div>
        <button
          onClick={fetchPrices}
          className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg transition-colors"
        >
          <RefreshCw size={16} />
        </button>
      </div>

      {/* Price Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-0">
        {pairs.map((symbol) => {
          const data = prices.get(symbol);
          if (!data) return null;

          const isPositive = data.changePercent >= 0;
          const baseAsset = symbol.replace('USDT', '');

          return (
            <button
              key={symbol}
              onClick={() => onPairClick?.(symbol)}
              className="p-3 border-b border-r border-neutral-700 hover:bg-neutral-700/50 transition-colors text-left"
            >
              <div className="flex items-center gap-1 mb-1">
                <span className="text-white font-medium text-sm">{baseAsset}</span>
                <span className="text-gray-500 text-xs">/USDT</span>
              </div>
              <div className="text-white font-bold text-sm mb-1">
                ${formatPrice(data.price)}
              </div>
              <div className={`flex items-center gap-1 text-xs ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                <span>{isPositive ? '+' : ''}{data.changePercent.toFixed(2)}%</span>
              </div>
              <div className="text-gray-500 text-xs mt-1">
                Vol: {formatVolume(data.volume)}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PriceCard({ symbol }: { symbol: string }) {
  const [data, setData] = useState<PriceData | null>(null);

  useEffect(() => {
    const fetchPrice = async () => {
      try {
        const response = await fetch(`/api/binance?endpoint=ticker/24hr&symbol=${symbol}`);
        const ticker = await response.json();
        setData({
          symbol: ticker.symbol,
          price: parseFloat(ticker.lastPrice),
          change24h: parseFloat(ticker.priceChange),
          changePercent: parseFloat(ticker.priceChangePercent),
          high24h: parseFloat(ticker.highPrice),
          low24h: parseFloat(ticker.lowPrice),
          volume: parseFloat(ticker.volume)
        });
      } catch (error) {
        console.error('Failed to fetch price:', error);
      }
    };

    fetchPrice();
    const interval = setInterval(fetchPrice, 3000);
    return () => clearInterval(interval);
  }, [symbol]);

  if (!data) return null;

  const isPositive = data.changePercent >= 0;

  return (
    <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-white font-bold text-lg">{symbol}</span>
        <span className={`px-2 py-0.5 rounded text-xs ${isPositive ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'}`}>
          {isPositive ? '+' : ''}{data.changePercent.toFixed(2)}%
        </span>
      </div>
      <div className="text-3xl font-bold text-white mb-3">
        ${data.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </div>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <span className="text-gray-500">24h High</span>
          <div className="text-green-400">${data.high24h.toLocaleString()}</div>
        </div>
        <div>
          <span className="text-gray-500">24h Low</span>
          <div className="text-red-400">${data.low24h.toLocaleString()}</div>
        </div>
        <div>
          <span className="text-gray-500">24h Change</span>
          <div className={isPositive ? 'text-green-400' : 'text-red-400'}>
            {isPositive ? '+' : ''}${data.change24h.toFixed(2)}
          </div>
        </div>
        <div>
          <span className="text-gray-500">Volume</span>
          <div className="text-white">{(data.volume / 1e6).toFixed(2)}M</div>
        </div>
      </div>
    </div>
  );
}