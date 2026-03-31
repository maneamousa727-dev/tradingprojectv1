export type AgentType = 'MARKET_ANALYZER' | 'STRATEGY_ADVISOR' | 'RISK_MANAGER' | 'PORTFOLIO_OPTIMIZER' | 'NEWS_ANALYZER' | 'SENTIMENT_ANALYZER' | 'PATTERN_DETECTOR' | 'EXECUTION_AGENT';
export type AgentStatus = 'ACTIVE' | 'IDLE' | 'ANALYZING' | 'ERROR' | 'LEARNING';
export type AgentPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface Agent {
  id: string;
  name: string;
  description: string;
  type: AgentType;
  status: AgentStatus;
  priority: AgentPriority;
  model: string;
  confidence: number;
  accuracy: number;
  analysesCount: number;
  successRate: number;
  lastActive: Date;
  settings: AgentSettings;
  capabilities: string[];
  performance: AgentPerformance;
  logs: AgentLog[];
}

export interface AgentSettings {
  scanInterval: number;
  maxAnalyses: number;
  autoExecute: boolean;
  riskTolerance: number;
  targetSymbols: string[];
  enabledStrategies: string[];
  notificationLevel: 'all' | 'important' | 'critical';
  learningMode: boolean;
  memorySize: number;
  confidenceThreshold: number;
}

export interface AgentPerformance {
  totalAnalyses: number;
  correctPredictions: number;
  avgConfidence: number;
  avgResponseTime: number;
  profitableTrades: number;
  totalTrades: number;
  winRate: number;
  avgProfit: number;
  maxDrawdown: number;
  sharpeRatio: number;
  profitChart: number[];
}

export interface AgentLog {
  id: string;
  agentId: string;
  timestamp: Date;
  type: 'ANALYSIS' | 'DECISION' | 'EXECUTION' | 'ERROR' | 'WARNING' | 'INFO';
  message: string;
  data?: Record<string, any>;
  confidence?: number;
  symbol?: string;
  result?: 'SUCCESS' | 'FAILURE' | 'PENDING';
}

export interface AgentAnalysis {
  id: string;
  agentId: string;
  agentName: string;
  symbol: string;
  timeframe: string;
  type: 'TREND' | 'PATTERN' | 'RISK' | 'PORTFOLIO' | 'NEWS' | 'SENTIMENT';
  signal: 'STRONG_BUY' | 'BUY' | 'NEUTRAL' | 'SELL' | 'STRONG_SELL';
  confidence: number;
  reasoning: string;
  indicators: AgentIndicator[];
  predictions: AgentPrediction[];
  timestamp: Date;
  validUntil: Date;
}

export interface AgentIndicator {
  name: string;
  value: number;
  signal: 'BUY' | 'SELL' | 'NEUTRAL';
  weight: number;
}

export interface AgentPrediction {
  timeframe: string;
  targetPrice: number;
  probability: number;
  support: number;
  resistance: number;
}

export interface AgentTask {
  id: string;
  agentId: string;
  type: 'ANALYZE' | 'EXECUTE' | 'MONITOR' | 'OPTIMIZE' | 'REPORT';
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
  priority: AgentPriority;
  data: Record<string, any>;
  result?: any;
  startedAt?: Date;
  completedAt?: Date;
  error?: string;
}

export interface AgentConversation {
  id: string;
  agentId: string;
  messages: AgentMessage[];
  startedAt: Date;
  lastMessageAt: Date;
}

export interface AgentMessage {
  id: string;
  role: 'USER' | 'ASSISTANT' | 'SYSTEM';
  content: string;
  timestamp: Date;
  attachments?: AgentAttachment[];
}

export interface AgentAttachment {
  type: 'CHART' | 'DATA' | 'ANALYSIS' | 'SIGNAL';
  url?: string;
  data?: any;
}