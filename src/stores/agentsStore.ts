import { create } from 'zustand';
import { Agent, AgentAnalysis, AgentLog, AgentStatus, AgentType, AgentTask } from '@/types/agents';

interface AgentsState {
  agents: Agent[];
  analyses: AgentAnalysis[];
  logs: AgentLog[];
  tasks: AgentTask[];
  selectedAgent: Agent | null;
  isLoading: boolean;
  error: string | null;
  setAgents: (agents: Agent[]) => void;
  addAgent: (agent: Agent) => void;
  updateAgent: (id: string, updates: Partial<Agent>) => void;
  removeAgent: (id: string) => void;
  setAnalyses: (analyses: AgentAnalysis[]) => void;
  addAnalysis: (analysis: AgentAnalysis) => void;
  setLogs: (logs: AgentLog[]) => void;
  addLog: (log: AgentLog) => void;
  setTasks: (tasks: AgentTask[]) => void;
  addTask: (task: AgentTask) => void;
  setSelectedAgent: (agent: Agent | null) => void;
  activateAgent: (id: string) => void;
  deactivateAgent: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useAgentsStore = create<AgentsState>((set) => ({
  agents: [
    {
      id: 'agent-1',
      name: 'Market Analyzer',
      description: 'AI-powered market analysis with trend detection and pattern recognition',
      type: 'MARKET_ANALYZER',
      status: 'ACTIVE',
      priority: 'HIGH',
      model: 'GPT-4o-mini',
      confidence: 85,
      accuracy: 72,
      analysesCount: 1247,
      successRate: 68.5,
      lastActive: new Date(),
      settings: {
        scanInterval: 60,
        maxAnalyses: 100,
        autoExecute: false,
        riskTolerance: 50,
        targetSymbols: ['BTC/USDT', 'ETH/USDT', 'SOL/USDT'],
        enabledStrategies: ['RSI', 'MACD', 'BB'],
        notificationLevel: 'important',
        learningMode: true,
        memorySize: 1000,
        confidenceThreshold: 70,
      },
      capabilities: ['Trend Analysis', 'Pattern Detection', 'Volume Analysis', 'Support/Resistance'],
      performance: {
        totalAnalyses: 1247,
        correctPredictions: 854,
        avgConfidence: 78.5,
        avgResponseTime: 1.2,
        profitableTrades: 320,
        totalTrades: 467,
        winRate: 68.5,
        avgProfit: 2.3,
        maxDrawdown: -8.5,
        sharpeRatio: 1.8,
        profitChart: [100, 105, 103, 108, 112, 110, 115, 118, 120, 125, 128, 132],
      },
      logs: [],
    },
    {
      id: 'agent-2',
      name: 'Risk Guardian',
      description: 'Advanced risk management and portfolio protection agent',
      type: 'RISK_MANAGER',
      status: 'ACTIVE',
      priority: 'CRITICAL',
      model: 'GPT-4o-mini',
      confidence: 92,
      accuracy: 88,
      analysesCount: 3456,
      successRate: 94.2,
      lastActive: new Date(),
      settings: {
        scanInterval: 30,
        maxAnalyses: 200,
        autoExecute: true,
        riskTolerance: 30,
        targetSymbols: ['*'],
        enabledStrategies: ['StopLoss', 'PositionSizing', 'Diversification'],
        notificationLevel: 'critical',
        learningMode: false,
        memorySize: 2000,
        confidenceThreshold: 80,
      },
      capabilities: ['Position Sizing', 'Stop Loss Management', 'Portfolio Hedging', 'Drawdown Protection'],
      performance: {
        totalAnalyses: 3456,
        correctPredictions: 3255,
        avgConfidence: 92.3,
        avgResponseTime: 0.8,
        profitableTrades: 0,
        totalTrades: 0,
        winRate: 94.2,
        avgProfit: 0,
        maxDrawdown: -2.1,
        sharpeRatio: 2.5,
        profitChart: [100, 101, 102, 101, 103, 104, 105, 106, 107, 108, 109, 110],
      },
      logs: [],
    },
    {
      id: 'agent-3',
      name: 'Strategy Advisor',
      description: 'AI strategy optimization and recommendation engine',
      type: 'STRATEGY_ADVISOR',
      status: 'IDLE',
      priority: 'MEDIUM',
      model: 'GPT-4o-mini',
      confidence: 76,
      accuracy: 65,
      analysesCount: 567,
      successRate: 62.1,
      lastActive: new Date(Date.now() - 3600000),
      settings: {
        scanInterval: 120,
        maxAnalyses: 50,
        autoExecute: false,
        riskTolerance: 60,
        targetSymbols: ['BTC/USDT', 'ETH/USDT'],
        enabledStrategies: ['DCA', 'Grid', 'Trend'],
        notificationLevel: 'all',
        learningMode: true,
        memorySize: 500,
        confidenceThreshold: 60,
      },
      capabilities: ['Strategy Optimization', 'Backtest Analysis', 'Parameter Tuning', 'Performance Prediction'],
      performance: {
        totalAnalyses: 567,
        correctPredictions: 372,
        avgConfidence: 71.2,
        avgResponseTime: 2.5,
        profitableTrades: 0,
        totalTrades: 0,
        winRate: 65.6,
        avgProfit: 0,
        maxDrawdown: -5.2,
        sharpeRatio: 1.4,
        profitChart: [100, 98, 102, 105, 103, 108, 106, 110, 112, 115, 113, 118],
      },
      logs: [],
    },
    {
      id: 'agent-4',
      name: 'Sentiment Scanner',
      description: 'News and social sentiment analysis for market insights',
      type: 'SENTIMENT_ANALYZER',
      status: 'ACTIVE',
      priority: 'MEDIUM',
      model: 'GPT-4o-mini',
      confidence: 71,
      accuracy: 63,
      analysesCount: 2341,
      successRate: 59.8,
      lastActive: new Date(),
      settings: {
        scanInterval: 300,
        maxAnalyses: 500,
        autoExecute: false,
        riskTolerance: 70,
        targetSymbols: ['*'],
        enabledStrategies: ['NewsAnalysis', 'SocialSentiment', 'FearGreed'],
        notificationLevel: 'important',
        learningMode: true,
        memorySize: 3000,
        confidenceThreshold: 55,
      },
      capabilities: ['News Analysis', 'Social Sentiment', 'Market Mood', 'Trend Prediction'],
      performance: {
        totalAnalyses: 2341,
        correctPredictions: 1400,
        avgConfidence: 68.5,
        avgResponseTime: 3.2,
        profitableTrades: 0,
        totalTrades: 0,
        winRate: 59.8,
        avgProfit: 0,
        maxDrawdown: -3.5,
        sharpeRatio: 1.1,
        profitChart: [100, 102, 101, 105, 103, 107, 106, 108, 110, 109, 112, 115],
      },
      logs: [],
    },
  ],
  analyses: [
    {
      id: 'a1',
      agentId: 'agent-1',
      agentName: 'Market Analyzer',
      symbol: 'BTC/USDT',
      timeframe: '1H',
      type: 'TREND',
      signal: 'BUY',
      confidence: 78,
      reasoning: 'Strong bullish momentum detected with RSI showing oversold recovery. MACD bullish crossover confirmed. Support at 44,500 holding well.',
      indicators: [
        { name: 'RSI', value: 45, signal: 'BUY', weight: 0.3 },
        { name: 'MACD', value: 125, signal: 'BUY', weight: 0.4 },
        { name: 'BB', value: 0.65, signal: 'NEUTRAL', weight: 0.3 },
      ],
      predictions: [
        { timeframe: '1H', targetPrice: 46500, probability: 0.72, support: 44000, resistance: 46800 },
        { timeframe: '4H', targetPrice: 48000, probability: 0.58, support: 43500, resistance: 48500 },
      ],
      timestamp: new Date(),
      validUntil: new Date(Date.now() + 3600000),
    },
  ],
  logs: [
    { id: 'l1', agentId: 'agent-1', timestamp: new Date(), type: 'ANALYSIS', message: 'Completed trend analysis for BTC/USDT', confidence: 78, symbol: 'BTC/USDT', result: 'SUCCESS' },
    { id: 'l2', agentId: 'agent-2', timestamp: new Date(Date.now() - 300000), type: 'DECISION', message: 'Adjusted stop loss for ETH/USDT position', data: { oldStop: 2350, newStop: 2380 }, result: 'SUCCESS' },
    { id: 'l3', agentId: 'agent-4', timestamp: new Date(Date.now() - 600000), type: 'ANALYSIS', message: 'Sentiment analysis: Market neutral to slightly bullish', confidence: 65, result: 'SUCCESS' },
  ],
  tasks: [],
  selectedAgent: null,
  isLoading: false,
  error: null,
  setAgents: (agents) => set({ agents }),
  addAgent: (agent) => set((state) => ({ agents: [...state.agents, agent] })),
  updateAgent: (id, updates) => set((state) => ({
    agents: state.agents.map(a => a.id === id ? { ...a, ...updates } : a)
  })),
  removeAgent: (id) => set((state) => ({ agents: state.agents.filter(a => a.id !== id) })),
  setAnalyses: (analyses) => set({ analyses }),
  addAnalysis: (analysis) => set((state) => ({ analyses: [analysis, ...state.analyses] })),
  setLogs: (logs) => set({ logs }),
  addLog: (log) => set((state) => ({ logs: [log, ...state.logs].slice(0, 100) })),
  setTasks: (tasks) => set({ tasks }),
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
  setSelectedAgent: (selectedAgent) => set({ selectedAgent }),
  activateAgent: (id) => set((state) => ({
    agents: state.agents.map(a => a.id === id ? { ...a, status: 'ACTIVE' as AgentStatus } : a)
  })),
  deactivateAgent: (id) => set((state) => ({
    agents: state.agents.map(a => a.id === id ? { ...a, status: 'IDLE' as AgentStatus } : a)
  })),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));