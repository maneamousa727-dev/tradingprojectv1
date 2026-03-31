// Binance API Client - Complete implementation with HMAC signing
// Based on official Binance Spot API documentation

export interface BinanceConfig {
  apiKey: string;
  apiSecret: string;
  baseURL?: string;
  testnet?: boolean;
  recvWindow?: number;
}

export interface BinanceSymbol {
  symbol: string;
  status: string;
  baseAsset: string;
  baseAssetPrecision: number;
  quoteAsset: string;
  quotePrecision: number;
  quoteAssetPrecision: number;
  orderTypes: string[];
  icebergAllowed: boolean;
  ocoAllowed: boolean;
  isSpotTradingAllowed: boolean;
  isMarginTradingAllowed: boolean;
  filters: BinanceFilter[];
  permissions: string[][];
}

export interface BinanceFilter {
  filterType: string;
  minPrice?: string;
  maxPrice?: string;
  tickSize?: string;
  minQty?: string;
  maxQty?: string;
  stepSize?: string;
  minNotional?: string;
}

export interface BinanceKline {
  openTime: number;
  open: string;
  high: string;
  low: string;
  close: string;
  volume: string;
  closeTime: number;
  quoteAssetVolume: string;
  numberOfTrades: number;
  takerBuyBaseAssetVolume: string;
  takerBuyQuoteAssetVolume: string;
}

export interface BinanceTicker24hr {
  symbol: string;
  priceChange: string;
  priceChangePercent: string;
  weightedAvgPrice: string;
  prevClosePrice: string;
  lastPrice: string;
  lastQty: string;
  bidPrice: string;
  bidQty: string;
  askPrice: string;
  askQty: string;
  openPrice: string;
  highPrice: string;
  lowPrice: string;
  volume: string;
  quoteVolume: string;
  openTime: number;
  closeTime: number;
  firstId: number;
  lastId: number;
  count: number;
}

export interface BinanceOrderBook {
  lastUpdateId: number;
  bids: [string, string][];
  asks: [string, string][];
}

export interface BinanceTrade {
  id: number;
  price: string;
  qty: string;
  quoteQty: string;
  time: number;
  isBuyerMaker: boolean;
  isBestMatch: boolean;
}

export interface BinanceOrder {
  symbol: string;
  orderId: number;
  orderListId: number;
  clientOrderId: string;
  transactTime: number;
  price: string;
  origQty: string;
  executedQty: string;
  cummulativeQuoteQty: string;
  status: string;
  timeInForce: string;
  type: string;
  side: string;
  fills: BinanceFill[];
}

export interface BinanceFill {
  price: string;
  qty: string;
  commission: string;
  commissionAsset: string;
  tradeId: number;
}

export interface BinanceAccountInfo {
  makerCommission: number;
  takerCommission: number;
  buyerCommission: number;
  sellerCommission: number;
  canTrade: boolean;
  canWithdraw: boolean;
  canDeposit: boolean;
  updateTime: number;
  accountType: string;
  balances: BinanceBalance[];
  permissions: string[][];
}

export interface BinanceBalance {
  asset: string;
  free: string;
  locked: string;
}

const BINANCE_API_URL = 'https://api.binance.com';
const BINANCE_TESTNET_URL = 'https://testnet.binance.vision';

export class BinanceClient {
  private apiKey: string;
  private apiSecret: string;
  private baseURL: string;
  private recvWindow: number;

  constructor(config: BinanceConfig) {
    this.apiKey = config.apiKey;
    this.apiSecret = config.apiSecret;
    this.baseURL = config.testnet ? BINANCE_TESTNET_URL : (config.baseURL || BINANCE_API_URL);
    this.recvWindow = config.recvWindow || 5000;
  }

  private getTimestamp(): number {
    return Date.now();
  }

  private async createSignature(queryString: string): Promise<string> {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(this.apiSecret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );
    const signature = await crypto.subtle.sign(
      'HMAC',
      key,
      encoder.encode(queryString)
    );
    return Array.from(new Uint8Array(signature))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  }

  private buildQueryString(params: Record<string, any>): string {
    return Object.entries(params)
      .filter(([_, v]) => v !== undefined && v !== null)
      .map(([k, v]) => `${k}=${encodeURIComponent(String(v))}`)
      .join('&');
  }

  async publicRequest<T>(endpoint: string, params: Record<string, any> = {}): Promise<T> {
    const queryString = this.buildQueryString(params);
    const url = `${this.baseURL}${endpoint}${queryString ? '?' + queryString : ''}`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Binance API Error: ${error.msg || response.statusText}`);
    }

    return response.json();
  }

  async signedRequest<T>(method: 'GET' | 'POST' | 'DELETE', endpoint: string, params: Record<string, any> = {}): Promise<T> {
    const timestamp = this.getTimestamp();
    const allParams = { ...params, timestamp, recvWindow: this.recvWindow };
    const queryString = this.buildQueryString(allParams);
    const signature = await this.createSignature(queryString);
    const signedQueryString = `${queryString}&signature=${signature}`;
    
    const url = `${this.baseURL}${endpoint}?${signedQueryString}`;
    
    const response = await fetch(url, {
      method,
      headers: {
        'X-MBX-APIKEY': this.apiKey,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Binance API Error (${error.code}): ${error.msg}`);
    }

    return response.json();
  }

  // General endpoints
  async ping(): Promise<{}> {
    return this.publicRequest('/api/v3/ping');
  }

  async getServerTime(): Promise<{ serverTime: number }> {
    return this.publicRequest('/api/v3/time');
  }

  async getExchangeInfo(symbols?: string[]): Promise<{ symbols: BinanceSymbol[] }> {
    const params: Record<string, any> = {};
    if (symbols && symbols.length === 1) {
      params.symbol = symbols[0];
    } else if (symbols && symbols.length > 1) {
      params.symbols = JSON.stringify(symbols);
    }
    return this.publicRequest('/api/v3/exchangeInfo', params);
  }

  // Market data endpoints
  async getOrderBook(symbol: string, limit: number = 100): Promise<BinanceOrderBook> {
    return this.publicRequest('/api/v3/depth', { symbol, limit });
  }

  async getRecentTrades(symbol: string, limit: number = 500): Promise<BinanceTrade[]> {
    return this.publicRequest('/api/v3/trades', { symbol, limit });
  }

  async getKlines(symbol: string, interval: string, options: {
    startTime?: number;
    endTime?: number;
    limit?: number;
    timeZone?: string;
  } = {}): Promise<any[][]> {
    return this.publicRequest('/api/v3/klines', { 
      symbol, 
      interval, 
      ...options 
    });
  }

  async getUIKlines(symbol: string, interval: string, options: {
    startTime?: number;
    endTime?: number;
    limit?: number;
    timeZone?: string;
  } = {}): Promise<any[][]> {
    return this.publicRequest('/api/v3/uiKlines', { 
      symbol, 
      interval, 
      ...options 
    });
  }

  async getTicker24hr(symbol?: string): Promise<BinanceTicker24hr | BinanceTicker24hr[]> {
    const params: Record<string, any> = {};
    if (symbol) params.symbol = symbol;
    return this.publicRequest('/api/v3/ticker/24hr', params);
  }

  async getTicker24hrMultiple(symbols: string[]): Promise<BinanceTicker24hr[]> {
    return this.publicRequest('/api/v3/ticker/24hr', { symbols: JSON.stringify(symbols) });
  }

  async getPrice(symbol?: string): Promise<{ symbol: string; price: string } | { symbol: string; price: string }[]> {
    const params: Record<string, any> = {};
    if (symbol) params.symbol = symbol;
    return this.publicRequest('/api/v3/ticker/price', params);
  }

  async getAllPrices(): Promise<{ symbol: string; price: string }[]> {
    return this.publicRequest('/api/v3/ticker/price');
  }

  async getAvgPrice(symbol: string): Promise<{ mins: number; price: string; closeTime: number }> {
    return this.publicRequest('/api/v3/avgPrice', { symbol });
  }

  // Trading endpoints (SIGNED)
  async createOrder(params: {
    symbol: string;
    side: 'BUY' | 'SELL';
    type: 'MARKET' | 'LIMIT' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER';
    timeInForce?: 'GTC' | 'IOC' | 'FOK';
    quantity?: string;
    quoteOrderQty?: string;
    price?: string;
    newClientOrderId?: string;
    stopPrice?: string;
    trailingDelta?: number;
    newOrderRespType?: 'ACK' | 'RESULT' | 'FULL';
  }): Promise<BinanceOrder> {
    return this.signedRequest('POST', '/api/v3/order', params);
  }

  async testOrder(params: {
    symbol: string;
    side: 'BUY' | 'SELL';
    type: string;
    quantity?: string;
    price?: string;
    timeInForce?: string;
  }): Promise<{}> {
    return this.signedRequest('POST', '/api/v3/order/test', params);
  }

  async getOrder(symbol: string, orderId?: number, origClientOrderId?: string): Promise<any> {
    const params: Record<string, any> = { symbol };
    if (orderId) params.orderId = orderId;
    if (origClientOrderId) params.origClientOrderId = origClientOrderId;
    return this.signedRequest('GET', '/api/v3/order', params);
  }

  async cancelOrder(symbol: string, orderId?: number, origClientOrderId?: string): Promise<any> {
    const params: Record<string, any> = { symbol };
    if (orderId) params.orderId = orderId;
    if (origClientOrderId) params.origClientOrderId = origClientOrderId;
    return this.signedRequest('DELETE', '/api/v3/order', params);
  }

  async cancelAllOrders(symbol: string): Promise<any[]> {
    return this.signedRequest('DELETE', '/api/v3/openOrders', { symbol });
  }

  async getOpenOrders(symbol?: string): Promise<any[]> {
    const params: Record<string, any> = {};
    if (symbol) params.symbol = symbol;
    return this.signedRequest('GET', '/api/v3/openOrders', params);
  }

  async getAllOrders(symbol: string, options: {
    orderId?: number;
    startTime?: number;
    endTime?: number;
    limit?: number;
  } = {}): Promise<any[]> {
    return this.signedRequest('GET', '/api/v3/allOrders', { symbol, ...options });
  }

  // Account endpoints (SIGNED)
  async getAccountInfo(): Promise<BinanceAccountInfo> {
    return this.signedRequest('GET', '/api/v3/account');
  }

  async getMyTrades(symbol: string, options: {
    startTime?: number;
    endTime?: number;
    fromId?: number;
    limit?: number;
  } = {}): Promise<any[]> {
    return this.signedRequest('GET', '/api/v3/myTrades', { symbol, ...options });
  }

  async getCommissionRate(symbol: string): Promise<{
    symbol: string;
    standardCommission: { maker: string; taker: string };
    taxCommission: { maker: string; taker: string };
    discount: { enabledForAccount: boolean; enabledForSymbol: boolean; discountAsset: string; discount: string };
  }> {
    return this.signedRequest('GET', '/api/v3/account/commission', { symbol });
  }

  // OCO Order
  async createOCOOrder(params: {
    symbol: string;
    side: 'BUY' | 'SELL';
    quantity: string;
    aboveType: 'STOP_LOSS_LIMIT' | 'STOP_LOSS' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER';
    belowType: 'STOP_LOSS_LIMIT' | 'STOP_LOSS' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER';
    aboveClientOrderId?: string;
    aboveIcebergQty?: number;
    abovePrice?: string;
    aboveStopPrice?: string;
    aboveTrailingDelta?: number;
    aboveTimeInForce?: string;
    belowClientOrderId?: string;
    belowIcebergQty?: number;
    belowPrice?: string;
    belowStopPrice?: string;
    belowTrailingDelta?: number;
    belowTimeInForce?: string;
    newOrderRespType?: string;
    selfTradePreventionMode?: string;
    listClientOrderId?: string;
  }): Promise<any> {
    return this.signedRequest('POST', '/api/v3/orderList/oco', params);
  }

  // Helper methods
  formatKline(raw: any[]): BinanceKline {
    return {
      openTime: raw[0],
      open: raw[1],
      high: raw[2],
      low: raw[3],
      close: raw[4],
      volume: raw[5],
      closeTime: raw[6],
      quoteAssetVolume: raw[7],
      numberOfTrades: raw[8],
      takerBuyBaseAssetVolume: raw[9],
      takerBuyQuoteAssetVolume: raw[10],
    };
  }

  async testConnection(): Promise<boolean> {
    try {
      await this.ping();
      return true;
    } catch {
      return false;
    }
  }

  async getAccountBalance(): Promise<{ asset: string; free: number; locked: number; total: number }[]> {
    const account = await this.getAccountInfo();
    return account.balances
      .filter(b => parseFloat(b.free) > 0 || parseFloat(b.locked) > 0)
      .map(b => ({
        asset: b.asset,
        free: parseFloat(b.free),
        locked: parseFloat(b.locked),
        total: parseFloat(b.free) + parseFloat(b.locked),
      }));
  }

  async placeBuyMarket(symbol: string, quantity: number): Promise<BinanceOrder> {
    return this.createOrder({
      symbol,
      side: 'BUY',
      type: 'MARKET',
      quantity: quantity.toString(),
    });
  }

  async placeSellMarket(symbol: string, quantity: number): Promise<BinanceOrder> {
    return this.createOrder({
      symbol,
      side: 'SELL',
      type: 'MARKET',
      quantity: quantity.toString(),
    });
  }

  async placeBuyLimit(symbol: string, quantity: number, price: number, timeInForce: string = 'GTC'): Promise<BinanceOrder> {
    return this.createOrder({
      symbol,
      side: 'BUY',
      type: 'LIMIT',
      quantity: quantity.toString(),
      price: price.toString(),
      timeInForce: timeInForce as any,
    });
  }

  async placeSellLimit(symbol: string, quantity: number, price: number, timeInForce: string = 'GTC'): Promise<BinanceOrder> {
    return this.createOrder({
      symbol,
      side: 'SELL',
      type: 'LIMIT',
      quantity: quantity.toString(),
      price: price.toString(),
      timeInForce: timeInForce as any,
    });
  }
}

// Factory function
export function createBinanceClient(config: BinanceConfig): BinanceClient {
  return new BinanceClient(config);
}

// Demo client for testing
export function createDemoClient(): BinanceClient {
  return new BinanceClient({
    apiKey: '',
    apiSecret: '',
    testnet: true,
  });
}