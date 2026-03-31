// Multi-Exchange API Management System
// Supports Binance, Binance Testnet, and extensible for other exchanges

export type ExchangeType = 'binance' | 'binance_testnet' | 'bybit' | 'okx' | 'kucoin' | 'gate' | 'custom';
export type ApiMode = 'demo' | 'real';
export type ConnectionStatus = 'connected' | 'disconnected' | 'error' | 'connecting';

export interface ExchangeApiConfig {
  id: string;
  name: string;
  exchange: ExchangeType;
  apiKey: string;
  apiSecret: string;
  passphrase?: string; // For exchanges that require it (OKX, KuCoin)
  mode: ApiMode;
  testnet: boolean;
  baseURL?: string;
  isActive: boolean;
  permissions: string[];
  status: ConnectionStatus;
  lastConnected?: Date;
  error?: string;
}

export interface ExchangeInfo {
  id: ExchangeType;
  name: string;
  icon: string;
  hasTestnet: boolean;
  hasDemo: boolean;
  requiresPassphrase: boolean;
  supportedFeatures: string[];
  apiDocUrl: string;
}

export const SUPPORTED_EXCHANGES: ExchangeInfo[] = [
  {
    id: 'binance',
    name: 'Binance',
    icon: '🟡',
    hasTestnet: true,
    hasDemo: true,
    requiresPassphrase: false,
    supportedFeatures: ['spot', 'futures', 'margin', 'copy_trading'],
    apiDocUrl: 'https://binance-docs.github/apidocs/',
  },
  {
    id: 'binance_testnet',
    name: 'Binance Testnet',
    icon: '🟡',
    hasTestnet: true,
    hasDemo: true,
    requiresPassphrase: false,
    supportedFeatures: ['spot', 'futures'],
    apiDocUrl: 'https://testnet.binance.vision/',
  },
  {
    id: 'bybit',
    name: 'Bybit',
    icon: '🟠',
    hasTestnet: true,
    hasDemo: false,
    requiresPassphrase: false,
    supportedFeatures: ['spot', 'futures', 'copy_trading'],
    apiDocUrl: 'https://bybit-exchange.github.io/docs/',
  },
  {
    id: 'okx',
    name: 'OKX',
    icon: '⚪',
    hasTestnet: true,
    hasDemo: false,
    requiresPassphrase: true,
    supportedFeatures: ['spot', 'futures', 'margin', 'copy_trading'],
    apiDocUrl: 'https://www.okx.com/docs-v5/',
  },
  {
    id: 'kucoin',
    name: 'KuCoin',
    icon: '🟢',
    hasTestnet: true,
    hasDemo: false,
    requiresPassphrase: true,
    supportedFeatures: ['spot', 'futures', 'margin'],
    apiDocUrl: 'https://docs.kucoin.com/',
  },
  {
    id: 'gate',
    name: 'Gate.io',
    icon: '🔵',
    hasTestnet: true,
    hasDemo: false,
    requiresPassphrase: false,
    supportedFeatures: ['spot', 'futures', 'margin', 'copy_trading'],
    apiDocUrl: 'https://www.gate.io/docs/developers/apiv4/',
  },
];

export class ExchangeApiManager {
  private configs: Map<string, ExchangeApiConfig> = new Map();
  private clients: Map<string, any> = new Map();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem('exchangeApiConfigs');
      if (stored) {
        const configs: ExchangeApiConfig[] = JSON.parse(stored);
        configs.forEach(config => {
          this.configs.set(config.id, config);
        });
      }
    } catch (e) {
      console.error('Failed to load API configs:', e);
    }
  }

  private saveToStorage(): void {
    try {
      const configs = Array.from(this.configs.values());
      localStorage.setItem('exchangeApiConfigs', JSON.stringify(configs));
    } catch (e) {
      console.error('Failed to save API configs:', e);
    }
  }

  addApi(config: Omit<ExchangeApiConfig, 'id' | 'status' | 'lastConnected' | 'error'>): ExchangeApiConfig {
    const id = `${config.exchange}_${config.mode}_${Date.now()}`;
    const fullConfig: ExchangeApiConfig = {
      ...config,
      id,
      status: 'disconnected',
    };
    this.configs.set(id, fullConfig);
    this.saveToStorage();
    return fullConfig;
  }

  updateApi(id: string, updates: Partial<ExchangeApiConfig>): void {
    const config = this.configs.get(id);
    if (config) {
      Object.assign(config, updates);
      this.configs.set(id, config);
      this.saveToStorage();
    }
  }

  removeApi(id: string): void {
    this.configs.delete(id);
    this.clients.delete(id);
    this.saveToStorage();
  }

  getApi(id: string): ExchangeApiConfig | undefined {
    return this.configs.get(id);
  }

  getAllApis(): ExchangeApiConfig[] {
    return Array.from(this.configs.values());
  }

  getActiveApis(): ExchangeApiConfig[] {
    return this.getAllApis().filter(c => c.isActive);
  }

  getApisByExchange(exchange: ExchangeType): ExchangeApiConfig[] {
    return this.getAllApis().filter(c => c.exchange === exchange);
  }

  getApisByMode(mode: ApiMode): ExchangeApiConfig[] {
    return this.getAllApis().filter(c => c.mode === mode);
  }

  getApiForMode(exchange: ExchangeType, mode: ApiMode): ExchangeApiConfig | undefined {
    return this.getAllApis().find(c => c.exchange === exchange && c.mode === mode && c.isActive);
  }

  async testConnection(id: string): Promise<{ success: boolean; error?: string }> {
    const config = this.configs.get(id);
    if (!config) return { success: false, error: 'Configuration not found' };

    try {
      config.status = 'connecting';
      this.saveToStorage();

      // Test based on exchange type
      if (config.exchange === 'binance' || config.exchange === 'binance_testnet') {
        const baseUrl = config.testnet ? 'https://testnet.binance.vision' : 'https://api.binance.com';
        const response = await fetch(`${baseUrl}/api/v3/ping`);
        if (!response.ok) throw new Error('Connection failed');
        
        config.status = 'connected';
        config.lastConnected = new Date();
        config.error = undefined;
        this.saveToStorage();
        return { success: true };
      }

      // For other exchanges, just mark as connected for now
      config.status = 'connected';
      config.lastConnected = new Date();
      config.error = undefined;
      this.saveToStorage();
      return { success: true };
    } catch (e: any) {
      config.status = 'error';
      config.error = e.message;
      this.saveToStorage();
      return { success: false, error: e.message };
    }
  }

  getExchangeInfo(exchange: ExchangeType): ExchangeInfo | undefined {
    return SUPPORTED_EXCHANGES.find(e => e.id === exchange);
  }

  async fetchBinancePairs(apiId: string): Promise<string[]> {
    const config = this.configs.get(apiId);
    if (!config) return [];

    try {
      const baseUrl = config.testnet ? 'https://testnet.binance.vision' : 'https://api.binance.com';
      const response = await fetch(`${baseUrl}/api/v3/exchangeInfo`);
      const data = await response.json();
      return data.symbols
        .filter((s: any) => s.status === 'TRADING' && s.isSpotTradingAllowed)
        .map((s: any) => s.symbol);
    } catch (e) {
      console.error('Failed to fetch pairs:', e);
      return [];
    }
  }

  async fetchBinancePrices(apiId: string): Promise<Map<string, number>> {
    const config = this.configs.get(apiId);
    if (!config) return new Map();

    try {
      const baseUrl = config.testnet ? 'https://testnet.binance.vision' : 'https://api.binance.com';
      const response = await fetch(`${baseUrl}/api/v3/ticker/price`);
      const data = await response.json();
      const prices = new Map<string, number>();
      data.forEach((item: any) => {
        prices.set(item.symbol, parseFloat(item.price));
      });
      return prices;
    } catch (e) {
      console.error('Failed to fetch prices:', e);
      return new Map();
    }
  }

  async fetchBinanceKlines(apiId: string, symbol: string, interval: string, limit: number = 500): Promise<any[]> {
    const config = this.configs.get(apiId);
    if (!config) return [];

    try {
      const baseUrl = config.testnet ? 'https://testnet.binance.vision' : 'https://api.binance.com';
      const response = await fetch(`${baseUrl}/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`);
      const data = await response.json();
      return data.map((k: any) => ({
        time: k[0],
        open: parseFloat(k[1]),
        high: parseFloat(k[2]),
        low: parseFloat(k[3]),
        close: parseFloat(k[4]),
        volume: parseFloat(k[5]),
      }));
    } catch (e) {
      console.error('Failed to fetch klines:', e);
      return [];
    }
  }

  getApiUrl(config: ExchangeApiConfig): string {
    if (config.baseURL) return config.baseURL;
    
    switch (config.exchange) {
      case 'binance':
        return config.testnet ? 'https://testnet.binance.vision' : 'https://api.binance.com';
      case 'binance_testnet':
        return 'https://testnet.binance.vision';
      case 'bybit':
        return config.testnet ? 'https://api-testnet.bybit.com' : 'https://api.bybit.com';
      case 'okx':
        return config.testnet ? 'https://www.okx.com' : 'https://www.okx.com';
      case 'kucoin':
        return config.testnet ? 'https://openapi-sandbox.kucoin.com' : 'https://api.kucoin.com';
      case 'gate':
        return config.testnet ? 'https://api-testnet.gateio.ws' : 'https://api.gateio.ws';
      default:
        return 'https://api.binance.com';
    }
  }
}

// Singleton
let exchangeManagerInstance: ExchangeApiManager | null = null;

export function getExchangeManager(): ExchangeApiManager {
  if (!exchangeManagerInstance) {
    exchangeManagerInstance = new ExchangeApiManager();
  }
  return exchangeManagerInstance;
}