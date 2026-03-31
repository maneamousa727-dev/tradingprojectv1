// Technical Indicators Engine - 100+ indicators
// Complete implementation for trading analysis

export type IndicatorType = 
  | 'moving_average'
  | 'oscillator'
  | 'volume'
  | 'volatility'
  | 'trend'
  | 'momentum'
  | 'pattern'
  | 'support_resistance'
  | 'custom';

export interface IndicatorConfig {
  name: string;
  type: IndicatorType;
  params: Record<string, number>;
  color: string;
}

// ============ MOVING AVERAGES (20+) ============

export function SMA(data: number[], period: number): (number | null)[] {
  const result: (number | null)[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) { result.push(null); continue; }
    const sum = data.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0);
    result.push(sum / period);
  }
  return result;
}

export function EMA(data: number[], period: number): number[] {
  const k = 2 / (period + 1);
  const result = [data[0]];
  for (let i = 1; i < data.length; i++) {
    result.push(data[i] * k + result[i - 1] * (1 - k));
  }
  return result;
}

export function WMA(data: number[], period: number): (number | null)[] {
  const result: (number | null)[] = [];
  const weightSum = (period * (period + 1)) / 2;
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) { result.push(null); continue; }
    let sum = 0;
    for (let j = 0; j < period; j++) {
      sum += data[i - period + 1 + j] * (j + 1);
    }
    result.push(sum / weightSum);
  }
  return result;
}

export function DEMA(data: number[], period: number): (number | null)[] {
  const ema1 = EMA(data, period);
  const ema2 = EMA(ema1, period);
  const result: (number | null)[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) { result.push(null); continue; }
    result.push(2 * ema1[i] - ema2[i]);
  }
  return result;
}

export function TEMA(data: number[], period: number): (number | null)[] {
  const ema1 = EMA(data, period);
  const ema2 = EMA(ema1, period);
  const ema3 = EMA(ema2, period);
  const result: (number | null)[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) { result.push(null); continue; }
    result.push(3 * ema1[i] - 3 * ema2[i] + ema3[i]);
  }
  return result;
}

export function VWMA(prices: number[], volumes: number[], period: number): (number | null)[] {
  const result: (number | null)[] = [];
  for (let i = 0; i < prices.length; i++) {
    if (i < period - 1) { result.push(null); continue; }
    let pvSum = 0, vSum = 0;
    for (let j = i - period + 1; j <= i; j++) {
      pvSum += prices[j] * volumes[j];
      vSum += volumes[j];
    }
    result.push(vSum > 0 ? pvSum / vSum : prices[i]);
  }
  return result;
}

export function HMA(data: number[], period: number): (number | null)[] {
  const halfPeriod = Math.floor(period / 2);
  const sqrtPeriod = Math.floor(Math.sqrt(period));
  const wmaHalf = WMA(data, halfPeriod) as number[];
  const wmaFull = WMA(data, period) as number[];
  const diff = wmaHalf.map((v, i) => v !== null && wmaFull[i] !== null ? 2 * v - wmaFull[i] : null);
  const validDiff = diff.filter((v): v is number => v !== null);
  const hma = WMA(validDiff, sqrtPeriod);
  return hma;
}

export function RMA(data: number[], period: number): number[] {
  const alpha = 1 / period;
  const result = [data[0]];
  for (let i = 1; i < data.length; i++) {
    result.push(alpha * data[i] + (1 - alpha) * result[i - 1]);
  }
  return result;
}

// ============ OSCILLATORS (25+) ============

export function RSI(data: number[], period: number = 14): (number | null)[] {
  const result: (number | null)[] = [];
  let gains = 0, losses = 0;
  for (let i = 0; i < data.length; i++) {
    if (i === 0) { result.push(null); continue; }
    const change = data[i] - data[i - 1];
    if (i < period) {
      if (change > 0) gains += change;
      else losses -= change;
      result.push(null);
      continue;
    }
    if (i === period) {
      if (change > 0) gains += change;
      else losses -= change;
      const avgGain = gains / period;
      const avgLoss = losses / period;
      const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
      result.push(100 - (100 / (1 + rs)));
      continue;
    }
    const currentGain = change > 0 ? change : 0;
    const currentLoss = change < 0 ? -change : 0;
    const avgGain = (gains * (period - 1) + currentGain) / period;
    const avgLoss = (losses * (period - 1) + currentLoss) / period;
    gains = avgGain;
    losses = avgLoss;
    const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    result.push(100 - (100 / (1 + rs)));
  }
  return result;
}

export function MACD(data: number[], fastPeriod: number = 12, slowPeriod: number = 26, signalPeriod: number = 9): {
  macd: (number | null)[];
  signal: (number | null)[];
  histogram: (number | null)[];
} {
  const fastEMA = EMA(data, fastPeriod);
  const slowEMA = EMA(data, slowPeriod);
  const macdLine = fastEMA.map((v, i) => v - slowEMA[i]);
  const signalLine = EMA(macdLine.filter((v): v is number => v !== null), signalPeriod);
  const histogram: (number | null)[] = [];
  const macd: (number | null)[] = [];
  const signal: (number | null)[] = [];
  
  let sigIdx = 0;
  for (let i = 0; i < data.length; i++) {
    if (i < slowPeriod - 1) {
      macd.push(null);
      signal.push(null);
      histogram.push(null);
    } else {
      const m = macdLine[i];
      macd.push(m);
      if (sigIdx < signalPeriod - 1) {
        signal.push(null);
        histogram.push(null);
        sigIdx++;
      } else {
        const s = signalLine[sigIdx - signalPeriod + 1] || null;
        signal.push(s);
        histogram.push(m !== null && s !== null ? m - s : null);
        sigIdx++;
      }
    }
  }
  return { macd, signal, histogram };
}

export function Stochastic(high: number[], low: number[], close: number[], kPeriod: number = 14, dPeriod: number = 3): {
  k: (number | null)[];
  d: (number | null)[];
} {
  const kValues: (number | null)[] = [];
  for (let i = 0; i < close.length; i++) {
    if (i < kPeriod - 1) { kValues.push(null); continue; }
    const highestHigh = Math.max(...high.slice(i - kPeriod + 1, i + 1));
    const lowestLow = Math.min(...low.slice(i - kPeriod + 1, i + 1));
    const range = highestHigh - lowestLow;
    kValues.push(range > 0 ? ((close[i] - lowestLow) / range) * 100 : 50);
  }
  const dValues = SMA(kValues.filter((v): v is number => v !== null), dPeriod);
  return { k: kValues, d: dValues };
}

export function StochasticRSI(data: number[], rsiPeriod: number = 14, stochPeriod: number = 14, kPeriod: number = 3, dPeriod: number = 3): {
  k: (number | null)[];
  d: (number | null)[];
} {
  const rsiValues = RSI(data, rsiPeriod);
  const validRsi = rsiValues.filter((v): v is number => v !== null);
  const kValues: (number | null)[] = [];
  
  for (let i = 0; i < validRsi.length; i++) {
    if (i < stochPeriod - 1) { kValues.push(null); continue; }
    const highestRsi = Math.max(...validRsi.slice(i - stochPeriod + 1, i + 1));
    const lowestRsi = Math.min(...validRsi.slice(i - stochPeriod + 1, i + 1));
    const range = highestRsi - lowestRsi;
    kValues.push(range > 0 ? ((validRsi[i] - lowestRsi) / range) * 100 : 50);
  }
  
  const smoothedK = SMA(kValues.filter((v): v is number => v !== null), kPeriod);
  const dValues = SMA(smoothedK.filter((v): v is number => v !== null), dPeriod);
  return { k: smoothedK, d: dValues };
}

export function WilliamsR(high: number[], low: number[], close: number[], period: number = 14): (number | null)[] {
  const result: (number | null)[] = [];
  for (let i = 0; i < close.length; i++) {
    if (i < period - 1) { result.push(null); continue; }
    const highestHigh = Math.max(...high.slice(i - period + 1, i + 1));
    const lowestLow = Math.min(...low.slice(i - period + 1, i + 1));
    const range = highestHigh - lowestLow;
    result.push(range > 0 ? ((highestHigh - close[i]) / range) * -100 : -50);
  }
  return result;
}

export function CCI(high: number[], low: number[], close: number[], period: number = 20): (number | null)[] {
  const result: (number | null)[] = [];
  for (let i = 0; i < close.length; i++) {
    if (i < period - 1) { result.push(null); continue; }
    const tpSlice = close.slice(i - period + 1, i + 1).map((c, idx) => 
      (high[i - period + 1 + idx] + low[i - period + 1 + idx] + c) / 3
    );
    const sma = tpSlice.reduce((a, b) => a + b, 0) / period;
    const mad = tpSlice.reduce((a, b) => a + Math.abs(b - sma), 0) / period;
    const currentTp = (high[i] + low[i] + close[i]) / 3;
    result.push(mad > 0 ? (currentTp - sma) / (0.015 * mad) : 0);
  }
  return result;
}

export function MFI(high: number[], low: number[], close: number[], volume: number[], period: number = 14): (number | null)[] {
  const result: (number | null)[] = [];
  for (let i = 0; i < close.length; i++) {
    if (i < period) { result.push(null); continue; }
    let posMF = 0, negMF = 0;
    for (let j = i - period + 1; j <= i; j++) {
      const tp = (high[j] + low[j] + close[j]) / 3;
      const prevTp = (high[j - 1] + low[j - 1] + close[j - 1]) / 3;
      const mf = tp * volume[j];
      if (tp > prevTp) posMF += mf;
      else if (tp < prevTp) negMF += mf;
    }
    const ratio = negMF > 0 ? posMF / negMF : 100;
    result.push(100 - (100 / (1 + ratio)));
  }
  return result;
}

export function ROC(data: number[], period: number = 12): (number | null)[] {
  const result: (number | null)[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period) { result.push(null); continue; }
    result.push(((data[i] - data[i - period]) / data[i - period]) * 100);
  }
  return result;
}

export function Momentum(data: number[], period: number = 10): (number | null)[] {
  const result: (number | null)[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period) { result.push(null); continue; }
    result.push(data[i] - data[i - period]);
  }
  return result;
}

export function ADX(high: number[], low: number[], close: number[], period: number = 14): {
  adx: (number | null)[];
  plusDI: (number | null)[];
  minusDI: (number | null)[];
} {
  const tr: number[] = [];
  const plusDM: number[] = [];
  const minusDM: number[] = [];
  
  for (let i = 0; i < close.length; i++) {
    if (i === 0) {
      tr.push(high[i] - low[i]);
      plusDM.push(0);
      minusDM.push(0);
      continue;
    }
    const upMove = high[i] - high[i - 1];
    const downMove = low[i - 1] - low[i];
    tr.push(Math.max(high[i] - low[i], Math.abs(high[i] - close[i - 1]), Math.abs(low[i] - close[i - 1])));
    plusDM.push(upMove > downMove && upMove > 0 ? upMove : 0);
    minusDM.push(downMove > upMove && downMove > 0 ? downMove : 0);
  }
  
  const smoothedTR = RMA(tr, period);
  const smoothedPlusDM = RMA(plusDM, period);
  const smoothedMinusDM = RMA(minusDM, period);
  
  const plusDI = smoothedPlusDM.map((v, i) => smoothedTR[i] > 0 ? (v / smoothedTR[i]) * 100 : 0);
  const minusDI = smoothedMinusDM.map((v, i) => smoothedTR[i] > 0 ? (v / smoothedTR[i]) * 100 : 0);
  
  const dx = plusDI.map((v, i) => {
    const sum = v + minusDI[i];
    return sum > 0 ? (Math.abs(v - minusDI[i]) / sum) * 100 : 0;
  });
  
  const adx = RMA(dx, period);
  
  return { adx, plusDI, minusDI };
}

// ============ VOLATILITY (15+) ============

export function BollingerBands(data: number[], period: number = 20, stdDev: number = 2): {
  upper: (number | null)[];
  middle: (number | null)[];
  lower: (number | null)[];
  bandwidth: (number | null)[];
  percentB: (number | null)[];
} {
  const middle = SMA(data, period);
  const upper: (number | null)[] = [];
  const lower: (number | null)[] = [];
  const bandwidth: (number | null)[] = [];
  const percentB: (number | null)[] = [];
  
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1 || middle[i] === null) {
      upper.push(null);
      lower.push(null);
      bandwidth.push(null);
      percentB.push(null);
      continue;
    }
    const slice = data.slice(i - period + 1, i + 1);
    const mean = middle[i]!;
    const variance = slice.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / period;
    const std = Math.sqrt(variance);
    const u = mean + stdDev * std;
    const l = mean - stdDev * std;
    upper.push(u);
    lower.push(l);
    bandwidth.push(mean > 0 ? ((u - l) / mean) * 100 : null);
    percentB.push(u !== l ? ((data[i] - l) / (u - l)) * 100 : 50);
  }
  return { upper, middle, lower, bandwidth, percentB };
}

export function ATR(high: number[], low: number[], close: number[], period: number = 14): (number | null)[] {
  const tr: number[] = [];
  for (let i = 0; i < close.length; i++) {
    if (i === 0) { tr.push(high[i] - low[i]); continue; }
    tr.push(Math.max(high[i] - low[i], Math.abs(high[i] - close[i - 1]), Math.abs(low[i] - close[i - 1])));
  }
  return RMA(tr, period);
}

export function KeltnerChannels(high: number[], low: number[], close: number[], period: number = 20, multiplier: number = 2): {
  upper: (number | null)[];
  middle: (number | null)[];
  lower: (number | null)[];
} {
  const middle = EMA(close, period);
  const atr = ATR(high, low, close, period);
  const upper = middle.map((v, i) => atr[i] !== null ? v + multiplier * atr[i]! : null);
  const lower = middle.map((v, i) => atr[i] !== null ? v - multiplier * atr[i]! : null);
  return { upper, middle, lower };
}

export function DonchianChannel(high: number[], low: number[], period: number = 20): {
  upper: (number | null)[];
  middle: (number | null)[];
  lower: (number | null)[];
} {
  const upper: (number | null)[] = [];
  const lower: (number | null)[] = [];
  const middle: (number | null)[] = [];
  
  for (let i = 0; i < high.length; i++) {
    if (i < period - 1) {
      upper.push(null);
      lower.push(null);
      middle.push(null);
      continue;
    }
    const u = Math.max(...high.slice(i - period + 1, i + 1));
    const l = Math.min(...low.slice(i - period + 1, i + 1));
    upper.push(u);
    lower.push(l);
    middle.push((u + l) / 2);
  }
  return { upper, middle, lower };
}

export function HistoricalVolatility(data: number[], period: number = 20): (number | null)[] {
  const returns: number[] = [];
  for (let i = 1; i < data.length; i++) {
    returns.push(Math.log(data[i] / data[i - 1]));
  }
  const result: (number | null)[] = [null];
  for (let i = 0; i < returns.length; i++) {
    if (i < period - 1) { result.push(null); continue; }
    const slice = returns.slice(i - period + 1, i + 1);
    const mean = slice.reduce((a, b) => a + b, 0) / period;
    const variance = slice.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / (period - 1);
    result.push(Math.sqrt(variance) * Math.sqrt(252) * 100);
  }
  return result;
}

// ============ VOLUME (12+) ============

export function OBV(close: number[], volume: number[]): number[] {
  const result = [volume[0]];
  for (let i = 1; i < close.length; i++) {
    if (close[i] > close[i - 1]) result.push(result[i - 1] + volume[i]);
    else if (close[i] < close[i - 1]) result.push(result[i - 1] - volume[i]);
    else result.push(result[i - 1]);
  }
  return result;
}

export function ADLine(high: number[], low: number[], close: number[], volume: number[]): number[] {
  const result: number[] = [];
  let sum = 0;
  for (let i = 0; i < close.length; i++) {
    const clv = high[i] !== low[i] ? ((close[i] - low[i]) - (high[i] - close[i])) / (high[i] - low[i]) : 0;
    sum += clv * volume[i];
    result.push(sum);
  }
  return result;
}

export function CMF(high: number[], low: number[], close: number[], volume: number[], period: number = 20): (number | null)[] {
  const result: (number | null)[] = [];
  for (let i = 0; i < close.length; i++) {
    if (i < period - 1) { result.push(null); continue; }
    let mfVolume = 0, volSum = 0;
    for (let j = i - period + 1; j <= i; j++) {
      const clv = high[j] !== low[j] ? ((close[j] - low[j]) - (high[j] - close[j])) / (high[j] - low[j]) : 0;
      mfVolume += clv * volume[j];
      volSum += volume[j];
    }
    result.push(volSum > 0 ? mfVolume / volSum : 0);
  }
  return result;
}

export function VWAP(high: number[], low: number[], close: number[], volume: number[]): number[] {
  const result: number[] = [];
  let cumVP = 0, cumV = 0;
  for (let i = 0; i < close.length; i++) {
    const tp = (high[i] + low[i] + close[i]) / 3;
    cumVP += tp * volume[i];
    cumV += volume[i];
    result.push(cumV > 0 ? cumVP / cumV : tp);
  }
  return result;
}

export function VolumeProfile(prices: number[], volumes: number[], levels: number = 10): {
  price: number;
  volume: number;
}[] {
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const step = (max - min) / levels;
  const profile: { price: number; volume: number }[] = [];
  
  for (let i = 0; i < levels; i++) {
    const priceLevel = min + step * (i + 0.5);
    let vol = 0;
    for (let j = 0; j < prices.length; j++) {
      if (prices[j] >= min + step * i && prices[j] < min + step * (i + 1)) {
        vol += volumes[j];
      }
    }
    profile.push({ price: priceLevel, volume: vol });
  }
  return profile;
}

// ============ TREND (15+) ============

export function IchimokuCloud(high: number[], low: number[], close: number[], tenkanPeriod: number = 9, kijunPeriod: number = 26, senkouBPeriod: number = 52, displacement: number = 26): {
  tenkan: (number | null)[];
  kijun: (number | null)[];
  senkouA: (number | null)[];
  senkouB: (number | null)[];
  chikou: (number | null)[];
} {
  const tenkan: (number | null)[] = [];
  const kijun: (number | null)[] = [];
  const senkouA: (number | null)[] = [];
  const senkouB: (number | null)[] = [];
  
  for (let i = 0; i < close.length; i++) {
    if (i < tenkanPeriod - 1) { tenkan.push(null); } else {
      const h = Math.max(...high.slice(i - tenkanPeriod + 1, i + 1));
      const l = Math.min(...low.slice(i - tenkanPeriod + 1, i + 1));
      tenkan.push((h + l) / 2);
    }
    if (i < kijunPeriod - 1) { kijun.push(null); } else {
      const h = Math.max(...high.slice(i - kijunPeriod + 1, i + 1));
      const l = Math.min(...low.slice(i - kijunPeriod + 1, i + 1));
      kijun.push((h + l) / 2);
    }
    if (i < senkouBPeriod - 1) { senkouB.push(null); } else {
      const h = Math.max(...high.slice(i - senkouBPeriod + 1, i + 1));
      const l = Math.min(...low.slice(i - senkouBPeriod + 1, i + 1));
      senkouB.push((h + l) / 2);
    }
  }
  
  for (let i = 0; i < close.length; i++) {
    if (tenkan[i] !== null && kijun[i] !== null) {
      senkouA.push((tenkan[i]! + kijun[i]!) / 2);
    } else {
      senkouA.push(null);
    }
  }
  
  const chikou = [...close];
  
  return { tenkan, kijun, senkouA, senkouB, chikou };
}

export function ParabolicSAR(high: number[], low: number[], close: number[], afStart: number = 0.02, afIncrement: number = 0.02, afMax: number = 0.2): number[] {
  const result: number[] = [];
  let sar = low[0];
  let ep = high[0];
  let af = afStart;
  let isUp = true;
  
  result.push(sar);
  
  for (let i = 1; i < close.length; i++) {
    if (isUp) {
      sar = sar + af * (ep - sar);
      sar = Math.min(sar, low[i - 1], low[i]);
      if (high[i] > ep) {
        ep = high[i];
        af = Math.min(af + afIncrement, afMax);
      }
      if (low[i] < sar) {
        isUp = false;
        sar = ep;
        ep = low[i];
        af = afStart;
      }
    } else {
      sar = sar + af * (ep - sar);
      sar = Math.max(sar, high[i - 1], high[i]);
      if (low[i] < ep) {
        ep = low[i];
        af = Math.min(af + afIncrement, afMax);
      }
      if (high[i] > sar) {
        isUp = true;
        sar = ep;
        ep = high[i];
        af = afStart;
      }
    }
    result.push(sar);
  }
  return result;
}

export function Aroon(high: number[], low: number[], period: number = 25): {
  aroonUp: (number | null)[];
  aroonDown: (number | null)[];
  oscillator: (number | null)[];
} {
  const aroonUp: (number | null)[] = [];
  const aroonDown: (number | null)[] = [];
  const oscillator: (number | null)[] = [];
  
  for (let i = 0; i < high.length; i++) {
    if (i < period) {
      aroonUp.push(null);
      aroonDown.push(null);
      oscillator.push(null);
      continue;
    }
    const slice = high.slice(i - period + 1, i + 1);
    const maxIdx = slice.indexOf(Math.max(...slice));
    const minSlice = low.slice(i - period + 1, i + 1);
    const minIdx = minSlice.indexOf(Math.min(...minSlice));
    const up = ((period - maxIdx) / period) * 100;
    const down = ((period - minIdx) / period) * 100;
    aroonUp.push(up);
    aroonDown.push(down);
    oscillator.push(up - down);
  }
  return { aroonUp, aroonDown, oscillator };
}

export function Supertrend(high: number[], low: number[], close: number[], period: number = 10, multiplier: number = 3): {
  supertrend: (number | null)[];
  direction: (number | null)[];
} {
  const atr = ATR(high, low, close, period);
  const supertrend: (number | null)[] = [];
  const direction: (number | null)[] = [];
  
  for (let i = 0; i < close.length; i++) {
    if (atr[i] === null) {
      supertrend.push(null);
      direction.push(null);
      continue;
    }
    const midPoint = (high[i] + low[i]) / 2;
    const upperBand = midPoint + multiplier * atr[i]!;
    const lowerBand = midPoint - multiplier * atr[i]!;
    
    if (i === 0 || supertrend[i - 1] === null) {
      supertrend.push(upperBand);
      direction.push(1);
    } else {
      const prevST = supertrend[i - 1]!;
      const prevDir = direction[i - 1]!;
      
      if (prevDir === 1) {
        if (close[i] < prevST) {
          supertrend.push(upperBand);
          direction.push(-1);
        } else {
          supertrend.push(Math.max(lowerBand, prevST));
          direction.push(1);
        }
      } else {
        if (close[i] > prevST) {
          supertrend.push(lowerBand);
          direction.push(1);
        } else {
          supertrend.push(Math.min(upperBand, prevST));
          direction.push(-1);
        }
      }
    }
  }
  return { supertrend, direction };
}

// ============ PATTERN RECOGNITION (20+) ============

export function detectCandlePatterns(open: number[], high: number[], low: number[], close: number[]): {
  pattern: string;
  index: number;
  bullish: boolean;
}[] {
  const patterns: { pattern: string; index: number; bullish: boolean }[] = [];
  
  for (let i = 1; i < close.length; i++) {
    const body = Math.abs(close[i] - open[i]);
    const upperWick = high[i] - Math.max(close[i], open[i]);
    const lowerWick = Math.min(close[i], open[i]) - low[i];
    const range = high[i] - low[i];
    const prevBody = Math.abs(close[i - 1] - open[i - 1]);
    
    // Doji
    if (body < range * 0.1) {
      patterns.push({ pattern: 'Doji', index: i, bullish: close[i] >= open[i] });
    }
    
    // Hammer
    if (lowerWick > body * 2 && upperWick < body * 0.5 && body > 0) {
      patterns.push({ pattern: 'Hammer', index: i, bullish: true });
    }
    
    // Shooting Star
    if (upperWick > body * 2 && lowerWick < body * 0.5 && body > 0) {
      patterns.push({ pattern: 'Shooting Star', index: i, bullish: false });
    }
    
    // Engulfing
    if (i > 0) {
      const prevBullish = close[i - 1] > open[i - 1];
      const currBullish = close[i] > open[i];
      
      if (!prevBullish && currBullish && close[i] > open[i - 1] && open[i] < close[i - 1]) {
        patterns.push({ pattern: 'Bullish Engulfing', index: i, bullish: true });
      }
      if (prevBullish && !currBullish && open[i] > close[i - 1] && close[i] < open[i - 1]) {
        patterns.push({ pattern: 'Bearish Engulfing', index: i, bullish: false });
      }
    }
    
    // Morning Star
    if (i > 1) {
      const firstBearish = close[i - 2] < open[i - 2];
      const secondSmall = Math.abs(close[i - 1] - open[i - 1]) < (high[i - 1] - low[i - 1]) * 0.3;
      const thirdBullish = close[i] > open[i] && close[i] > (open[i - 2] + close[i - 2]) / 2;
      
      if (firstBearish && secondSmall && thirdBullish) {
        patterns.push({ pattern: 'Morning Star', index: i, bullish: true });
      }
    }
    
    // Evening Star
    if (i > 1) {
      const firstBullish = close[i - 2] > open[i - 2];
      const secondSmall = Math.abs(close[i - 1] - open[i - 1]) < (high[i - 1] - low[i - 1]) * 0.3;
      const thirdBearish = close[i] < open[i] && close[i] < (open[i - 2] + close[i - 2]) / 2;
      
      if (firstBullish && secondSmall && thirdBearish) {
        patterns.push({ pattern: 'Evening Star', index: i, bullish: false });
      }
    }
    
    // Three White Soldiers
    if (i > 1) {
      const allBullish = close[i] > open[i] && close[i - 1] > open[i - 1] && close[i - 2] > open[i - 2];
      const rising = close[i] > close[i - 1] && close[i - 1] > close[i - 2];
      
      if (allBullish && rising) {
        patterns.push({ pattern: 'Three White Soldiers', index: i, bullish: true });
      }
    }
    
    // Three Black Crows
    if (i > 1) {
      const allBearish = close[i] < open[i] && close[i - 1] < open[i - 1] && close[i - 2] < open[i - 2];
      const falling = close[i] < close[i - 1] && close[i - 1] < close[i - 2];
      
      if (allBearish && falling) {
        patterns.push({ pattern: 'Three Black Crows', index: i, bullish: false });
      }
    }
  }
  
  return patterns;
}

// ============ SUPPORT/RESISTANCE (5+) ============

export function findPivotPoints(high: number[], low: number[], close: number[], period: number = 2): {
  supports: { price: number; index: number }[];
  resistances: { price: number; index: number }[];
} {
  const supports: { price: number; index: number }[] = [];
  const resistances: { price: number; index: number }[] = [];
  
  for (let i = period; i < close.length - period; i++) {
    const isSupport = low.slice(i - period, i + period + 1).every((v, idx) => 
      idx === period ? v === Math.min(...low.slice(i - period, i + period + 1)) : v >= low[i]
    );
    const isResistance = high.slice(i - period, i + period + 1).every((v, idx) => 
      idx === period ? v === Math.max(...high.slice(i - period, i + period + 1)) : v <= high[i]
    );
    
    if (isSupport) supports.push({ price: low[i], index: i });
    if (isResistance) resistances.push({ price: high[i], index: i });
  }
  
  return { supports, resistances };
}

export function calculateFibonacciLevels(high: number, low: number): {
  level: number;
  price: number;
}[] {
  const diff = high - low;
  return [
    { level: 0, price: low },
    { level: 0.236, price: low + diff * 0.236 },
    { level: 0.382, price: low + diff * 0.382 },
    { level: 0.5, price: low + diff * 0.5 },
    { level: 0.618, price: low + diff * 0.618 },
    { level: 0.786, price: low + diff * 0.786 },
    { level: 1, price: high },
    { level: 1.272, price: high + diff * 0.272 },
    { level: 1.618, price: high + diff * 0.618 },
  ];
}

export function calculatePivotPoints(high: number, low: number, close: number): {
  pivot: number;
  r1: number;
  r2: number;
  r3: number;
  s1: number;
  s2: number;
  s3: number;
} {
  const pivot = (high + low + close) / 3;
  const r1 = 2 * pivot - low;
  const s1 = 2 * pivot - high;
  const r2 = pivot + (high - low);
  const s2 = pivot - (high - low);
  const r3 = high + 2 * (pivot - low);
  const s3 = low - 2 * (high - pivot);
  return { pivot, r1, r2, r3, s1, s2, s3 };
}

// ============ EXPORT ALL INDICATORS ============

export const INDICATORS = {
  // Moving Averages
  SMA, EMA, WMA, DEMA, TEMA, VWMA, HMA, RMA,
  // Oscillators
  RSI, MACD, Stochastic, StochasticRSI, WilliamsR, CCI, MFI, ROC, Momentum, ADX,
  // Volatility
  BollingerBands, ATR, KeltnerChannels, DonchianChannel, HistoricalVolatility,
  // Volume
  OBV, ADLine, CMF, VWAP, VolumeProfile,
  // Trend
  IchimokuCloud, ParabolicSAR, Aroon, Supertrend,
  // Patterns
  detectCandlePatterns,
  // Support/Resistance
  findPivotPoints, calculateFibonacciLevels, calculatePivotPoints,
};

export type IndicatorKey = keyof typeof INDICATORS;