import { NextRequest, NextResponse } from 'next/server';

const BINANCE_API = 'https://api.binance.com';
const BINANCE_TESTNET = 'https://testnet.binance.vision';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const endpoint = searchParams.get('endpoint') || 'ticker/price';
  const symbol = searchParams.get('symbol');
  const testnet = searchParams.get('testnet') === 'true';

  const baseUrl = testnet ? BINANCE_TESTNET : BINANCE_API;

  try {
    let url = `${baseUrl}/api/v3/${endpoint}`;
    const params = new URLSearchParams();

    if (symbol) params.set('symbol', symbol);
    
    const interval = searchParams.get('interval');
    const limit = searchParams.get('limit');
    const startTime = searchParams.get('startTime');
    const endTime = searchParams.get('endTime');

    if (interval) params.set('interval', interval);
    if (limit) params.set('limit', limit);
    if (startTime) params.set('startTime', startTime);
    if (endTime) params.set('endTime', endTime);

    const symbols = searchParams.get('symbols');
    if (symbols) params.set('symbols', symbols);

    if (params.toString()) url += `?${params.toString()}`;

    const response = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      next: { revalidate: endpoint === 'exchangeInfo' ? 3600 : 0 }
    });

    if (!response.ok) {
      const error = await response.json();
      return NextResponse.json({ error: error.msg || 'API Error' }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}