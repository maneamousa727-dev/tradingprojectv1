// Binance WebSocket Client for real-time data
// Based on official Binance WebSocket API documentation

export interface WebSocketConfig {
  baseURL?: string;
  testnet?: boolean;
}

export interface WebSocketMessage {
  e: string;  // Event type
  E: number;  // Event time
  s: string;  // Symbol
  [key: string]: any;
}

export interface KlineStream {
  e: string;      // Event type
  E: number;      // Event time
  s: string;      // Symbol
  k: {
    t: number;    // Kline start time
    T: number;    // Kline close time
    s: string;    // Symbol
    i: string;    // Interval
    f: number;    // First trade ID
    L: number;    // Last trade ID
    o: string;    // Open price
    c: string;    // Close price
    h: string;    // High price
    l: string;    // Low price
    v: string;    // Base asset volume
    n: number;    // Number of trades
    x: boolean;   // Is this kline closed?
    q: string;    // Quote asset volume
    V: string;    // Taker buy base asset volume
    Q: string;    // Taker buy quote asset volume
    B: string;    // Ignore
  };
}

export interface TradeStream {
  e: string;  // Event type
  E: number;  // Event time
  s: string;  // Symbol
  t: number;  // Trade ID
  p: string;  // Price
  q: string;  // Quantity
  b: number;  // Buyer order ID
  a: number;  // Seller order ID
  T: number;  // Trade time
  m: boolean; // Is buyer maker?
  M: boolean; // Ignore
}

export interface BookTickerStream {
  u: number;  // Order book updateId
  s: string;  // Symbol
  b: string;  // Best bid price
  B: string;  // Best bid qty
  a: string;  // Best ask price
  A: string;  // Best ask qty
}

export interface TickerStream {
  e: string;           // Event type
  E: number;           // Event time
  s: string;           // Symbol
  p: string;           // Price change
  P: string;           // Price change percent
  w: string;           // Weighted average price
  x: string;           // Previous day's close price
  c: string;           // Current day's close price
  Q: string;           // Close trade's quantity
  b: string;           // Best bid price
  B: string;           // Best bid quantity
  a: string;           // Best ask price
  A: string;           // Best ask quantity
  o: string;           // Open price
  h: string;           // High price
  l: string;           // Low price
  v: string;           // Total traded base asset volume
  q: string;           // Total traded quote asset volume
  O: number;           // Statistics open time
  C: number;           // Statistics close time
  F: number;           // First trade ID
  L: number;           // Last trade ID
  n: number;           // Total number of trades
}

export type StreamCallback<T = any> = (data: T) => void;

const WS_BASE_URL = 'wss://stream.binance.com:9443/ws';
const WS_TESTNET_URL = 'wss://testnet.binance.vision/ws';

export class BinanceWebSocket {
  private baseURL: string;
  private connections: Map<string, WebSocket> = new Map();
  private callbacks: Map<string, Map<string, StreamCallback[]>> = new Map();
  private reconnectAttempts: Map<string, number> = new Map();
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;

  constructor(config: WebSocketConfig = {}) {
    this.baseURL = config.testnet ? WS_TESTNET_URL : (config.baseURL || WS_BASE_URL);
  }

  private getStreamKey(stream: string): string {
    return stream.toLowerCase();
  }

  private async connect(stream: string): Promise<WebSocket> {
    const key = this.getStreamKey(stream);
    
    if (this.connections.has(key)) {
      const ws = this.connections.get(key)!;
      if (ws.readyState === WebSocket.OPEN) {
        return ws;
      }
      ws.close();
    }

    return new Promise((resolve, reject) => {
      const url = `${this.baseURL}/${key}`;
      const ws = new WebSocket(url);

      ws.onopen = () => {
        this.connections.set(key, ws);
        this.reconnectAttempts.set(key, 0);
        resolve(ws);
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          this.dispatchMessage(stream, data);
        } catch (e) {
          console.error('WebSocket parse error:', e);
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        reject(error);
      };

      ws.onclose = () => {
        this.connections.delete(key);
        this.handleReconnect(stream);
      };
    });
  }

  private dispatchMessage(stream: string, data: any) {
    const callbacks = this.callbacks.get(stream.toLowerCase());
    if (callbacks) {
      callbacks.forEach((handlers) => {
        handlers.forEach((callback) => {
          try {
            callback(data);
          } catch (e) {
            console.error('Callback error:', e);
          }
        });
      });
    }
  }

  private handleReconnect(stream: string) {
    const key = this.getStreamKey(stream);
    const attempts = this.reconnectAttempts.get(key) || 0;
    
    if (attempts < this.maxReconnectAttempts) {
      this.reconnectAttempts.set(key, attempts + 1);
      const delay = this.reconnectDelay * Math.pow(2, attempts);
      setTimeout(() => {
        this.connect(stream).catch(console.error);
      }, delay);
    }
  }

  subscribe(stream: string, callbackId: string, callback: StreamCallback): void {
    const key = stream.toLowerCase();
    if (!this.callbacks.has(key)) {
      this.callbacks.set(key, new Map());
    }
    const streamCallbacks = this.callbacks.get(key)!;
    if (!streamCallbacks.has(callbackId)) {
      streamCallbacks.set(callbackId, []);
    }
    streamCallbacks.get(callbackId)!.push(callback);
    this.connect(stream).catch(console.error);
  }

  unsubscribe(stream: string, callbackId: string): void {
    const key = stream.toLowerCase();
    const streamCallbacks = this.callbacks.get(key);
    if (streamCallbacks) {
      streamCallbacks.delete(callbackId);
      if (streamCallbacks.size === 0) {
        this.callbacks.delete(key);
        const ws = this.connections.get(key);
        if (ws) {
          ws.close();
          this.connections.delete(key);
        }
      }
    }
  }

  // Kline/Candlestick stream
  subscribeKline(symbol: string, interval: string, callbackId: string, callback: StreamCallback<KlineStream>): void {
    const stream = `${symbol.toLowerCase()}@kline_${interval}`;
    this.subscribe(stream, callbackId, callback);
  }

  // Aggregate trade stream
  subscribeAggTrade(symbol: string, callbackId: string, callback: StreamCallback<TradeStream>): void {
    const stream = `${symbol.toLowerCase()}@aggTrade`;
    this.subscribe(stream, callbackId, callback);
  }

  // Trade stream
  subscribeTrade(symbol: string, callbackId: string, callback: StreamCallback<TradeStream>): void {
    const stream = `${symbol.toLowerCase()}@trade`;
    this.subscribe(stream, callbackId, callback);
  }

  // Book ticker stream
  subscribeBookTicker(symbol: string, callbackId: string, callback: StreamCallback<BookTickerStream>): void {
    const stream = `${symbol.toLowerCase()}@bookTicker`;
    this.subscribe(stream, callbackId, callback);
  }

  // 24hr ticker stream
  subscribeTicker(symbol: string, callbackId: string, callback: StreamCallback<TickerStream>): void {
    const stream = `${symbol.toLowerCase()}@ticker`;
    this.subscribe(stream, callbackId, callback);
  }

  // Mini ticker stream
  subscribeMiniTicker(symbol: string, callbackId: string, callback: StreamCallback): void {
    const stream = `${symbol.toLowerCase()}@miniTicker`;
    this.subscribe(stream, callbackId, callback);
  }

  // All mini tickers
  subscribeAllMiniTickers(callbackId: string, callback: StreamCallback): void {
    this.subscribe('!miniTicker@arr', callbackId, callback);
  }

  // All tickers
  subscribeAllTickers(callbackId: string, callback: StreamCallback): void {
    this.subscribe('!ticker@arr', callbackId, callback);
  }

  // Partial book depth
  subscribePartialBookDepth(symbol: string, levels: number, callbackId: string, callback: StreamCallback): void {
    const stream = `${symbol.toLowerCase()}@depth${levels}@100ms`;
    this.subscribe(stream, callbackId, callback);
  }

  // Diff depth stream
  subscribeDiffDepth(symbol: string, callbackId: string, callback: StreamCallback): void {
    const stream = `${symbol.toLowerCase()}@depth@100ms`;
    this.subscribe(stream, callbackId, callback);
  }

  // Combined streams via single connection
  subscribeCombined(streams: string[], callbackId: string, callback: StreamCallback): void {
    const combinedStream = streams.join('/');
    const key = combinedStream.toLowerCase().replace(/\//g, '_');
    
    if (!this.callbacks.has(key)) {
      this.callbacks.set(key, new Map());
    }
    const streamCallbacks = this.callbacks.get(key)!;
    if (!streamCallbacks.has(callbackId)) {
      streamCallbacks.set(callbackId, []);
    }
    streamCallbacks.get(callbackId)!.push(callback);

    const wsKey = `combined_${key}`;
    if (!this.connections.has(wsKey)) {
      const url = `wss://stream.binance.com:9443/stream?streams=${combinedStream}`;
      const ws = new WebSocket(url);
      
      ws.onopen = () => {
        this.connections.set(wsKey, ws);
      };

      ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          const data = message.data;
          if (data && data.e) {
            this.dispatchMessage(data.s.toLowerCase() + '@' + data.e, data);
          }
          this.dispatchMessage(key, data);
        } catch (e) {
          console.error('Combined WebSocket parse error:', e);
        }
      };

      ws.onclose = () => {
        this.connections.delete(wsKey);
      };
    }
  }

  unsubscribeAll(): void {
    this.connections.forEach((ws) => {
      ws.close();
    });
    this.connections.clear();
    this.callbacks.clear();
  }

  disconnect(stream: string): void {
    const key = this.getStreamKey(stream);
    const ws = this.connections.get(key);
    if (ws) {
      ws.close();
      this.connections.delete(key);
    }
    this.callbacks.delete(key);
  }

  isConnected(stream: string): boolean {
    const key = this.getStreamKey(stream);
    const ws = this.connections.get(key);
    return ws ? ws.readyState === WebSocket.OPEN : false;
  }
}

// User Data Stream (requires listen key from REST API)
export class BinanceUserDataStream {
  private listenKey: string | null = null;
  private ws: WebSocket | null = null;
  private callbacks: Map<string, StreamCallback> = new Map();
  private keepAliveInterval: NodeJS.Timeout | null = null;
  private client: any;

  constructor(client: any) {
    this.client = client;
  }

  async start(): Promise<void> {
    // Get listen key
    const response = await fetch(`${this.client.baseURL}/api/v3/userDataStream`, {
      method: 'POST',
      headers: {
        'X-MBX-APIKEY': this.client.apiKey,
      },
    });
    const data = await response.json();
    this.listenKey = data.listenKey;

    // Connect WebSocket
    const wsUrl = `wss://stream.binance.com:9443/ws/${this.listenKey}`;
    this.ws = new WebSocket(wsUrl);

    this.ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        this.handleUserData(data);
      } catch (e) {
        console.error('User data parse error:', e);
      }
    };

    // Keep alive every 30 minutes
    this.keepAliveInterval = setInterval(() => {
      this.keepAlive();
    }, 30 * 60 * 1000);
  }

  private async keepAlive(): Promise<void> {
    if (!this.listenKey) return;
    await fetch(`${this.client.baseURL}/api/v3/userDataStream?listenKey=${this.listenKey}`, {
      method: 'PUT',
      headers: {
        'X-MBX-APIKEY': this.client.apiKey,
      },
    });
  }

  private handleUserData(data: any) {
    const callback = this.callbacks.get(data.e);
    if (callback) {
      callback(data);
    }
  }

  onExecutionReport(callback: StreamCallback): void {
    this.callbacks.set('executionReport', callback);
  }

  onBalanceUpdate(callback: StreamCallback): void {
    this.callbacks.set('balanceUpdate', callback);
  }

  onListStatus(callback: StreamCallback): void {
    this.callbacks.set('listStatus', callback);
  }

  onAccountUpdate(callback: StreamCallback): void {
    this.callbacks.set('outboundAccountPosition', callback);
  }

  stop(): void {
    if (this.keepAliveInterval) {
      clearInterval(this.keepAliveInterval);
    }
    if (this.ws) {
      this.ws.close();
    }
    if (this.listenKey) {
      fetch(`${this.client.baseURL}/api/v3/userDataStream?listenKey=${this.listenKey}`, {
        method: 'DELETE',
        headers: {
          'X-MBX-APIKEY': this.client.apiKey,
        },
      }).catch(console.error);
    }
  }
}

// Singleton instances
let wsInstance: BinanceWebSocket | null = null;

export function getWebSocket(): BinanceWebSocket {
  if (!wsInstance) {
    wsInstance = new BinanceWebSocket();
  }
  return wsInstance;
}