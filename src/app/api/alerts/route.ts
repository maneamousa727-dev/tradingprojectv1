import { NextRequest, NextResponse } from 'next/server';

interface Alert {
  id: string;
  userId: string;
  symbol: string;
  type: 'PRICE' | 'INDICATOR' | 'PATTERN' | 'VOLUME';
  condition: {
    indicator?: string;
    operator: 'ABOVE' | 'BELOW' | 'CROSSES_ABOVE' | 'CROSSES_BELOW' | 'EQUALS';
    value: number;
    secondaryValue?: number;
  };
  message: string;
  triggered: boolean;
  triggeredAt?: Date;
  triggeredValue?: number;
  notificationMethod: 'email' | 'push' | 'webhook';
  webhookUrl?: string;
  enabled: boolean;
  createdAt: Date;
  expiresAt?: Date;
}

const alerts = new Map<string, Alert>();

// Initialize sample alerts
const sampleAlerts: Alert[] = [
  {
    id: 'alert-001',
    userId: 'user-001',
    symbol: 'BTCUSDT',
    type: 'PRICE',
    condition: { operator: 'ABOVE', value: 50000 },
    message: 'BTC price above $50,000',
    triggered: false,
    notificationMethod: 'push',
    enabled: true,
    createdAt: new Date()
  },
  {
    id: 'alert-002',
    userId: 'user-001',
    symbol: 'ETHUSDT',
    type: 'PRICE',
    condition: { operator: 'BELOW', value: 2000 },
    message: 'ETH price below $2,000',
    triggered: false,
    notificationMethod: 'push',
    enabled: true,
    createdAt: new Date()
  },
  {
    id: 'alert-003',
    userId: 'user-001',
    symbol: 'BTCUSDT',
    type: 'INDICATOR',
    condition: { indicator: 'RSI', operator: 'BELOW', value: 30 },
    message: 'BTC RSI oversold (< 30)',
    triggered: false,
    notificationMethod: 'push',
    enabled: true,
    createdAt: new Date()
  }
];

sampleAlerts.forEach(a => alerts.set(a.id, a));

async function checkAlert(alert: Alert): Promise<boolean> {
  try {
    const response = await fetch(`https://api.binance.com/api/v3/ticker/price?symbol=${alert.symbol}`);
    const data = await response.json();
    const currentPrice = parseFloat(data.price);

    let triggered = false;
    switch (alert.condition.operator) {
      case 'ABOVE':
        triggered = currentPrice > alert.condition.value;
        break;
      case 'BELOW':
        triggered = currentPrice < alert.condition.value;
        break;
      case 'EQUALS':
        triggered = Math.abs(currentPrice - alert.condition.value) < alert.condition.value * 0.001;
        break;
    }

    if (triggered && !alert.triggered) {
      alert.triggered = true;
      alert.triggeredAt = new Date();
      alert.triggeredValue = currentPrice;
      alerts.set(alert.id, alert);
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

// Background alert checker
let alertCheckerInterval: NodeJS.Timeout | null = null;

function startAlertChecker() {
  if (alertCheckerInterval) return;
  alertCheckerInterval = setInterval(async () => {
    for (const alert of alerts.values()) {
      if (alert.enabled && !alert.triggered) {
        await checkAlert(alert);
      }
    }
  }, 30000); // Check every 30 seconds
}

startAlertChecker();

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');

  switch (action) {
    case 'list': {
      const userId = searchParams.get('userId');
      if (userId) {
        return NextResponse.json(Array.from(alerts.values()).filter(a => a.userId === userId));
      }
      return NextResponse.json(Array.from(alerts.values()));
    }

    case 'get': {
      const alertId = searchParams.get('alertId');
      if (!alertId) return NextResponse.json({ error: 'Alert ID required' }, { status: 400 });
      const alert = alerts.get(alertId);
      if (!alert) return NextResponse.json({ error: 'Alert not found' }, { status: 404 });
      return NextResponse.json(alert);
    }

    case 'triggered':
      return NextResponse.json(Array.from(alerts.values()).filter(a => a.triggered));

    case 'check': {
      const alertId = searchParams.get('alertId');
      if (!alertId) return NextResponse.json({ error: 'Alert ID required' }, { status: 400 });
      const alert = alerts.get(alertId);
      if (!alert) return NextResponse.json({ error: 'Alert not found' }, { status: 404 });
      const triggered = await checkAlert(alert);
      return NextResponse.json({ triggered, alert });
    }

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { action } = body;

  switch (action) {
    case 'create': {
      const { userId, symbol, type, condition, message, notificationMethod, webhookUrl, expiresAt } = body;
      const alert: Alert = {
        id: `alert-${Date.now()}`,
        userId,
        symbol,
        type,
        condition,
        message,
        triggered: false,
        notificationMethod: notificationMethod || 'push',
        webhookUrl,
        enabled: true,
        createdAt: new Date(),
        expiresAt: expiresAt ? new Date(expiresAt) : undefined
      };
      alerts.set(alert.id, alert);
      return NextResponse.json(alert);
    }

    case 'update': {
      const { alertId, updates } = body;
      const alert = alerts.get(alertId);
      if (!alert) return NextResponse.json({ error: 'Alert not found' }, { status: 404 });
      Object.assign(alert, updates);
      alerts.set(alertId, alert);
      return NextResponse.json(alert);
    }

    case 'delete': {
      const { alertId } = body;
      alerts.delete(alertId);
      return NextResponse.json({ success: true });
    }

    case 'enable': {
      const { alertId } = body;
      const alert = alerts.get(alertId);
      if (!alert) return NextResponse.json({ error: 'Alert not found' }, { status: 404 });
      alert.enabled = true;
      alerts.set(alertId, alert);
      return NextResponse.json({ success: true, alert });
    }

    case 'disable': {
      const { alertId } = body;
      const alert = alerts.get(alertId);
      if (!alert) return NextResponse.json({ error: 'Alert not found' }, { status: 404 });
      alert.enabled = false;
      alerts.set(alertId, alert);
      return NextResponse.json({ success: true, alert });
    }

    case 'reset': {
      const { alertId } = body;
      const alert = alerts.get(alertId);
      if (!alert) return NextResponse.json({ error: 'Alert not found' }, { status: 404 });
      alert.triggered = false;
      alert.triggeredAt = undefined;
      alert.triggeredValue = undefined;
      alerts.set(alertId, alert);
      return NextResponse.json({ success: true, alert });
    }

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}