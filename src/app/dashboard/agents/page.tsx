'use client';

import { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { useAgentsStore } from '@/stores/agentsStore';
import { Agent, AgentType } from '@/types/agents';
import Link from 'next/link';
import { 
  Cpu, TrendingUp, Bot, Copy, PieChart, Settings, Activity,
  Bell, Shield, Eye, Pause, Play, Trash2, BarChart3, Globe,
  Zap, Brain, Target, AlertTriangle, CheckCircle, Clock, Search
} from 'lucide-react';

const AGENT_TYPE_CONFIG: Record<AgentType, { icon: any; label: string; color: string; gradient: string }> = {
  MARKET_ANALYZER: { icon: BarChart3, label: 'Market Analyzer', color: '#3B82F6', gradient: 'from-blue-500 to-blue-600' },
  STRATEGY_ADVISOR: { icon: Brain, label: 'Strategy Advisor', color: '#8B5CF6', gradient: 'from-purple-500 to-purple-600' },
  RISK_MANAGER: { icon: Shield, label: 'Risk Guardian', color: '#22C55E', gradient: 'from-green-500 to-green-600' },
  PORTFOLIO_OPTIMIZER: { icon: PieChart, label: 'Portfolio Optimizer', color: '#F59E0B', gradient: 'from-yellow-500 to-yellow-600' },
  NEWS_ANALYZER: { icon: Bell, label: 'News Analyzer', color: '#EF4444', gradient: 'from-red-500 to-red-600' },
  SENTIMENT_ANALYZER: { icon: Activity, label: 'Sentiment Scanner', color: '#EC4899', gradient: 'from-pink-500 to-pink-600' },
  PATTERN_DETECTOR: { icon: Target, label: 'Pattern Detector', color: '#14B8A6', gradient: 'from-teal-500 to-teal-600' },
  EXECUTION_AGENT: { icon: Zap, label: 'Execution Agent', color: '#F97316', gradient: 'from-orange-500 to-orange-600' },
};

export default function AgentsPage() {
  const { agents, analyses, logs, activateAgent, deactivateAgent, selectedAgent, setSelectedAgent } = useAgentsStore();
  const [filterType, setFilterType] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredAgents = agents.filter(a => {
    if (filterType !== 'ALL' && a.type !== filterType) return false;
    if (searchQuery && !a.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const activeAgents = agents.filter(a => a.status === 'ACTIVE');
  const totalAnalyses = agents.reduce((sum, a) => sum + a.analysesCount, 0);
  const avgAccuracy = agents.reduce((sum, a) => sum + a.accuracy, 0) / agents.length;

  return (
    <div className="h-screen bg-neutral-900 flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-16 bg-neutral-800 border-r border-neutral-700 flex flex-col items-center py-4 shrink-0">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mb-6">
          <Cpu className="text-white" size={18} />
        </div>
        <nav className="space-y-2 w-full px-2">
          {[
            { href: '/dashboard', icon: Activity, label: 'Dashboard' },
            { href: '/dashboard/trading', icon: TrendingUp, label: 'Trading' },
            { href: '/dashboard/agents', icon: Cpu, label: 'AI Agents', active: true },
            { href: '/dashboard/bots', icon: Bot, label: 'Bots' },
            { href: '/dashboard/copy', icon: Copy, label: 'Copy Trade' },
            { href: '/dashboard/portfolio', icon: PieChart, label: 'Portfolio' },
          ].map((item) => (
            <Link key={item.href} href={item.href}
              className={`w-full aspect-square flex items-center justify-center rounded-xl transition-colors ${
                item.active ? 'bg-purple-600 text-white' : 'text-gray-400 hover:bg-neutral-700 hover:text-white'
              }`}
              title={item.label}
            >
              <item.icon size={18} />
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 bg-neutral-800 border-b border-neutral-700 flex items-center justify-between px-6 shrink-0">
          <div>
            <h1 className="text-lg font-bold text-white">AI Agents</h1>
            <p className="text-xs text-gray-500">Intelligent trading assistants powered by AI</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg">
              <Bell size={18} />
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium text-sm hover:opacity-90">
              <Cpu size={16} /> Create Agent
            </button>
          </div>
        </header>

        {/* Stats Bar */}
        <div className="bg-neutral-800/50 border-b border-neutral-700 px-6 py-3 shrink-0">
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: 'Total Agents', value: agents.length, icon: Cpu },
              { label: 'Active', value: activeAgents.length, icon: Play, color: 'text-green-400' },
              { label: 'Total Analyses', value: totalAnalyses.toLocaleString(), icon: BarChart3 },
              { label: 'Avg Accuracy', value: `${avgAccuracy.toFixed(1)}%`, icon: Target, color: 'text-blue-400' },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                <stat.icon size={18} className={stat.color || 'text-gray-400'} />
                <div>
                  <div className={`text-lg font-bold ${stat.color || 'text-white'}`}>{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* Filters */}
          <div className="flex items-center gap-3 mb-6">
            <div className="relative">
              <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search agents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-neutral-800 text-white rounded-lg pl-9 pr-3 py-2 text-sm border border-neutral-700 w-64 focus:ring-1 focus:ring-purple-500"
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-neutral-800 text-white text-sm rounded-lg px-3 py-2 border border-neutral-700"
            >
              <option value="ALL">All Types</option>
              {Object.entries(AGENT_TYPE_CONFIG).map(([key, val]) => (
                <option key={key} value={key}>{val.label}</option>
              ))}
            </select>
          </div>

          {/* Agents Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAgents.map((agent) => {
              const config = AGENT_TYPE_CONFIG[agent.type];
              const Icon = config.icon;
              const performanceChartOption = {
                grid: { left: 0, right: 0, top: 0, bottom: 0 },
                xAxis: { type: 'category' as const, show: false as const, data: agent.performance.profitChart.map((_, i) => i) },
                yAxis: { type: 'value' as const, show: false as const },
                series: [{
                  type: 'line' as const,
                  data: agent.performance.profitChart,
                  smooth: true as const,
                  showSymbol: false as const,
                  lineStyle: { color: config.color, width: 2 },
                  areaStyle: {
                    color: {
                      type: 'linear' as const,
                      x: 0, y: 0, x2: 0, y2: 1,
                      colorStops: [
                        { offset: 0, color: config.color + '40' },
                        { offset: 1, color: config.color + '00' }
                      ]
                    }
                  }
                }],
                tooltip: { show: false as const }
              };

              return (
                <div key={agent.id} className="bg-neutral-800 rounded-xl border border-neutral-700 hover:border-neutral-600 transition-all overflow-hidden group">
                  {/* Header */}
                  <div className={`p-4 bg-gradient-to-r ${config.gradient} relative`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                          <Icon size={20} className="text-white" />
                        </div>
                        <div>
                          <div className="text-white font-semibold">{agent.name}</div>
                          <div className="text-white/70 text-xs">{config.label}</div>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 text-xs rounded-full ${
                        agent.status === 'ACTIVE' ? 'bg-green-500/30 text-green-100' :
                        agent.status === 'ANALYZING' ? 'bg-yellow-500/30 text-yellow-100' :
                        'bg-gray-500/30 text-gray-100'
                      }`}>
                        {agent.status}
                      </span>
                    </div>
                    <div className="mt-3 h-12 -mx-4 -mb-4 opacity-50">
                      <ReactECharts option={performanceChartOption} style={{ height: '100%', width: '100%' }} opts={{ renderer: 'canvas' }} />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="p-4 space-y-3">
                    <p className="text-gray-400 text-sm line-clamp-2">{agent.description}</p>
                    
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-neutral-700 rounded p-2 text-center">
                        <div className="text-xs text-gray-500">Accuracy</div>
                        <div className="text-white font-bold">{agent.accuracy}%</div>
                      </div>
                      <div className="bg-neutral-700 rounded p-2 text-center">
                        <div className="text-xs text-gray-500">Analyses</div>
                        <div className="text-white font-bold">{agent.analysesCount}</div>
                      </div>
                      <div className="bg-neutral-700 rounded p-2 text-center">
                        <div className="text-xs text-gray-500">Success</div>
                        <div className="text-green-400 font-bold">{agent.successRate}%</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {agent.capabilities.slice(0, 3).map((cap, i) => (
                        <span key={i} className="px-2 py-0.5 bg-neutral-700 text-gray-400 text-xs rounded">
                          {cap}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2 border-t border-neutral-700">
                      {agent.status === 'ACTIVE' ? (
                        <button
                          onClick={() => deactivateAgent(agent.id)}
                          className="flex-1 flex items-center justify-center gap-1 py-2 bg-yellow-600/20 hover:bg-yellow-600/40 text-yellow-400 rounded-lg text-sm transition-colors"
                        >
                          <Pause size={14} /> Pause
                        </button>
                      ) : (
                        <button
                          onClick={() => activateAgent(agent.id)}
                          className="flex-1 flex items-center justify-center gap-1 py-2 bg-green-600/20 hover:bg-green-600/40 text-green-400 rounded-lg text-sm transition-colors"
                        >
                          <Play size={14} /> Activate
                        </button>
                      )}
                      <button className="p-2 bg-neutral-700 hover:bg-neutral-600 text-gray-400 hover:text-white rounded-lg transition-colors">
                        <Eye size={14} />
                      </button>
                      <button className="p-2 bg-neutral-700 hover:bg-neutral-600 text-gray-400 hover:text-white rounded-lg transition-colors">
                        <Settings size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Recent Analyses */}
          {analyses.length > 0 && (
            <div className="mt-8">
              <h2 className="text-white font-semibold mb-4">Recent Analyses</h2>
              <div className="space-y-3">
                {analyses.slice(0, 5).map((analysis) => (
                  <div key={analysis.id} className="bg-neutral-800 rounded-xl border border-neutral-700 p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${
                          analysis.signal === 'STRONG_BUY' || analysis.signal === 'BUY' ? 'bg-green-600/20' :
                          analysis.signal === 'SELL' || analysis.signal === 'STRONG_SELL' ? 'bg-red-600/20' :
                          'bg-gray-600/20'
                        }`}>
                          <Cpu size={18} className={
                            analysis.signal === 'STRONG_BUY' || analysis.signal === 'BUY' ? 'text-green-400' :
                            analysis.signal === 'SELL' || analysis.signal === 'STRONG_SELL' ? 'text-red-400' :
                            'text-gray-400'
                          } />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-white font-medium">{analysis.agentName}</span>
                            <span className={`px-2 py-0.5 text-xs rounded ${
                              analysis.signal === 'STRONG_BUY' || analysis.signal === 'BUY' ? 'bg-green-600/20 text-green-400' :
                              analysis.signal === 'SELL' || analysis.signal === 'STRONG_SELL' ? 'bg-red-600/20 text-red-400' :
                              'bg-gray-600/20 text-gray-400'
                            }`}>
                              {analysis.signal}
                            </span>
                            <span className="text-gray-500 text-sm">{analysis.symbol}</span>
                          </div>
                          <p className="text-gray-400 text-sm mt-1 line-clamp-2">{analysis.reasoning}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-medium">{analysis.confidence}%</div>
                        <div className="text-gray-500 text-xs">{new Date(analysis.timestamp).toLocaleTimeString()}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Agent Logs */}
          {logs.length > 0 && (
            <div className="mt-8">
              <h2 className="text-white font-semibold mb-4">Agent Activity Logs</h2>
              <div className="bg-neutral-800 rounded-xl border border-neutral-700 overflow-hidden">
                <div className="divide-y divide-neutral-700">
                  {logs.slice(0, 10).map((log) => (
                    <div key={log.id} className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded ${
                          log.type === 'ANALYSIS' ? 'bg-blue-600/20' :
                          log.type === 'DECISION' ? 'bg-purple-600/20' :
                          log.type === 'EXECUTION' ? 'bg-green-600/20' :
                          log.type === 'ERROR' ? 'bg-red-600/20' :
                          'bg-gray-600/20'
                        }`}>
                          {log.type === 'ANALYSIS' ? <BarChart3 size={14} className="text-blue-400" /> :
                           log.type === 'DECISION' ? <Brain size={14} className="text-purple-400" /> :
                           log.type === 'EXECUTION' ? <Zap size={14} className="text-green-400" /> :
                           <Activity size={14} className="text-gray-400" />}
                        </div>
                        <div>
                          <span className="text-white text-sm">{log.message}</span>
                          {log.symbol && <span className="text-gray-500 text-xs ml-2">({log.symbol})</span>}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {log.confidence && <span className="text-gray-500 text-sm">{log.confidence}%</span>}
                        <span className="text-gray-500 text-xs">{new Date(log.timestamp).toLocaleTimeString()}</span>
                        <span className={`px-2 py-0.5 text-xs rounded ${
                          log.result === 'SUCCESS' ? 'bg-green-600/20 text-green-400' :
                          log.result === 'FAILURE' ? 'bg-red-600/20 text-red-400' :
                          'bg-yellow-600/20 text-yellow-400'
                        }`}>
                          {log.result}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}