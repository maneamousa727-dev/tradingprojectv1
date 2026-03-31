'use client';

import { useState, useEffect } from 'react';

export default function TestPage() {
  const [price, setPrice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    fetch('/api/binance?endpoint=ticker/price&symbol=BTCUSDT')
      .then(res => res.json())
      .then(data => {
        if (data.price) setPrice(data.price);
        else if (data.error) setError(data.error);
      })
      .catch(err => setError(err.message));
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center space-y-6 p-8">
        <h1 className="text-4xl font-bold text-green-400">TradeFlow Pro MAX</h1>
        <p className="text-gray-400">Platform is running!</p>
        
        <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-700">
          <h2 className="text-xl font-semibold mb-4">Live BTC Price from Binance</h2>
          {price ? (
            <div className="text-3xl font-bold text-green-400">${parseFloat(price).toLocaleString()}</div>
          ) : error ? (
            <div className="text-red-400">Error: {error}</div>
          ) : (
            <div className="text-gray-400">Loading...</div>
          )}
        </div>

        <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-700">
          <h2 className="text-lg font-semibold mb-2">Navigation</h2>
          <div className="space-y-2">
            <a href="/dashboard" className="block text-blue-400 hover:text-blue-300">→ Dashboard</a>
            <a href="/dashboard/trading" className="block text-blue-400 hover:text-blue-300">→ Trading</a>
            <a href="/dashboard/bots" className="block text-blue-400 hover:text-blue-300">→ Bots</a>
            <a href="/dashboard/settings" className="block text-blue-400 hover:text-blue-300">→ Settings</a>
            <a href="/admin" className="block text-blue-400 hover:text-blue-300">→ Admin Panel</a>
          </div>
        </div>

        <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-700">
          <h2 className="text-lg font-semibold mb-2">API Test Links</h2>
          <div className="space-y-2 text-sm">
            <a href="/api/binance?endpoint=ticker/price&symbol=BTCUSDT" className="block text-green-400 hover:text-green-300" target="_blank">→ Binance BTC Price API</a>
            <a href="/api/binance?endpoint=ticker/24hr&symbol=ETHUSDT" className="block text-green-400 hover:text-green-300" target="_blank">→ Binance ETH 24hr API</a>
            <a href="/api/bots?action=list" className="block text-green-400 hover:text-green-300" target="_blank">→ Bots API</a>
          </div>
        </div>

        <p className="text-xs text-gray-600">Last updated: {time}</p>
      </div>
    </div>
  );
}