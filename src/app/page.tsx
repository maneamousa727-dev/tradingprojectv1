'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [btcPrice, setBtcPrice] = useState<string | null>(null);
  const [ethPrice, setEthPrice] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/binance?endpoint=ticker/price&symbol=BTCUSDT').then(r => r.json()),
      fetch('/api/binance?endpoint=ticker/price&symbol=ETHUSDT').then(r => r.json()),
    ]).then(([btc, eth]) => {
      if (btc.price) setBtcPrice(btc.price);
      if (eth.price) setEthPrice(eth.price);
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
      {/* Header */}
      <header className="border-b border-neutral-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <span className="text-xl font-bold">TradeFlow Pro</span>
              <span className="text-xs bg-purple-600 text-white px-2 py-0.5 rounded ml-2">MAX</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors">
              Launch App
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              AI-Powered Trading
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Advanced trading platform combining TradingView charts, 3Commas bots, and Cryptohopper copy trading with real Binance integration.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/dashboard" className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl font-semibold text-lg transition-all transform hover:scale-105">
              Get Started Free
            </Link>
            <Link href="/dashboard/trading" className="px-8 py-3 border border-neutral-600 hover:border-neutral-500 rounded-xl font-semibold text-lg transition-colors">
              View Live Charts
            </Link>
          </div>
        </div>

        {/* Live Prices */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <div className="bg-neutral-800/50 backdrop-blur border border-neutral-700 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-orange-500/20 rounded-full flex items-center justify-center">
                <span className="text-orange-400 font-bold">₿</span>
              </div>
              <div>
                <div className="text-white font-semibold">Bitcoin</div>
                <div className="text-gray-500 text-sm">BTC/USDT</div>
              </div>
            </div>
            <div className="text-3xl font-bold text-white">
              {loading ? '...' : btcPrice ? `$${parseFloat(btcPrice).toLocaleString()}` : 'N/A'}
            </div>
            <div className="text-green-400 text-sm mt-1">Live from Binance</div>
          </div>

          <div className="bg-neutral-800/50 backdrop-blur border border-neutral-700 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                <span className="text-blue-400 font-bold">Ξ</span>
              </div>
              <div>
                <div className="text-white font-semibold">Ethereum</div>
                <div className="text-gray-500 text-sm">ETH/USDT</div>
              </div>
            </div>
            <div className="text-3xl font-bold text-white">
              {loading ? '...' : ethPrice ? `$${parseFloat(ethPrice).toLocaleString()}` : 'N/A'}
            </div>
            <div className="text-green-400 text-sm mt-1">Live from Binance</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Platform Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Advanced Charts', desc: 'TradingView-style charts with 100+ indicators', icon: '📊' },
            { title: 'Trading Bots', desc: 'DCA, Grid, AI, and Signal trading bots', icon: '🤖' },
            { title: 'Copy Trading', desc: 'Follow top traders and copy their strategies', icon: '👥' },
            { title: 'AI Analysis', desc: 'GPT-4 powered market analysis and signals', icon: '🧠' },
          ].map((feature, i) => (
            <div key={i} className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6 hover:border-neutral-600 transition-colors">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold mb-6">Quick Access</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { href: '/dashboard', label: 'Dashboard', icon: '📈' },
            { href: '/dashboard/trading', label: 'Trading', icon: '💹' },
            { href: '/dashboard/bots', label: 'Bots', icon: '🤖' },
            { href: '/dashboard/agents', label: 'AI Agents', icon: '🧠' },
            { href: '/dashboard/copy', label: 'Copy Trade', icon: '👥' },
            { href: '/dashboard/portfolio', label: 'Portfolio', icon: '💼' },
            { href: '/dashboard/settings', label: 'Settings', icon: '⚙️' },
            { href: '/admin', label: 'Admin', icon: '🛡️' },
          ].map((link, i) => (
            <Link key={i} href={link.href} className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all group">
              <span className="text-2xl">{link.icon}</span>
              <div className="text-white font-medium mt-2 group-hover:text-blue-400">{link.label}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-700 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center text-gray-500">
          <p>© 2026 TradeFlow Pro MAX. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}