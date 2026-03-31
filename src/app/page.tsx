'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [hasApi, setHasApi] = useState(false);
  const initRef = useRef(false);

  useEffect(() => {
    if (!initRef.current) {
      initRef.current = true;
      const saved = localStorage.getItem('tradeflow_api_config');
      setHasApi(!!saved);
    }
  }, []);

  const EXCHANGES = [
    { name: 'Binance', icon: '🟡' },
    { name: 'Bybit', icon: '🟠' },
    { name: 'OKX', icon: '⚪' },
    { name: 'KuCoin', icon: '🟢' },
    { name: 'Gate.io', icon: '🔵' },
  ];

  const FEATURES = [
    { title: 'Live Charts', desc: 'TradingView-style with 100+ indicators', icon: '📊' },
    { title: 'Trading Bots', desc: 'DCA, Grid, AI, Signal automation', icon: '🤖' },
    { title: 'Copy Trading', desc: 'Follow successful traders', icon: '👥' },
    { title: 'AI Analysis', desc: 'GPT-4 powered market insights', icon: '🧠' },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <span className="text-xl font-bold">TradeFlow Pro</span>
            <span className="text-xs bg-purple-600 px-2 py-0.5 rounded">MAX</span>
          </div>
          <Link href="/dashboard" className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors">
            Launch App
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Professional Trading Platform
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Connect your exchange API and start trading with advanced charts, AI bots, and copy trading.
          </p>
          <Link href="/dashboard" className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl font-semibold text-lg transition-all">
            {hasApi ? "Go to Dashboard" : "Get Started"}
          </Link>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Supported Exchanges</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {EXCHANGES.map((ex) => (
              <div key={ex.name} className="bg-neutral-900 border border-neutral-800 rounded-xl px-6 py-4 flex items-center gap-3 hover:border-neutral-700 transition-colors">
                <span className="text-2xl">{ex.icon}</span>
                <span className="font-medium">{ex.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {FEATURES.map((f, i) => (
            <div key={i} className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 hover:border-neutral-700 transition-colors">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Start?</h2>
          <p className="text-gray-400 mb-6">Connect your exchange API and begin trading in minutes.</p>
          <Link href="/dashboard/settings" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium transition-colors">
            Connect API Key
          </Link>
        </div>
      </main>

      <footer className="border-t border-neutral-800 mt-16">
        <div className="max-w-6xl mx-auto px-6 py-8 text-center text-gray-600">
          <p>© 2026 TradeFlow Pro MAX</p>
        </div>
      </footer>
    </div>
  );
}