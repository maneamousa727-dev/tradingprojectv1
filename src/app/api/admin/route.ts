import { NextRequest, NextResponse } from 'next/server';

// Admin panel data
interface AdminStats {
  users: {
    total: number;
    active: number;
    newToday: number;
    byPlan: Record<string, number>;
  };
  revenue: {
    total: number;
    mrr: number;
    today: number;
    thisMonth: number;
  };
  trading: {
    totalTrades: number;
    activeBots: number;
    totalVolume: number;
  };
  system: {
    uptime: number;
    apiCalls: number;
    errorRate: number;
  };
}

// In-memory stores (would be database in production)
const activityLog: { id: string; type: string; userId: string; action: string; details: string; timestamp: Date }[] = [];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');

  switch (action) {
    case 'stats': {
      const stats: AdminStats = {
        users: {
          total: 156,
          active: 89,
          newToday: 5,
          byPlan: { free: 78, basic: 45, pro: 25, enterprise: 8 }
        },
        revenue: {
          total: 45680,
          mrr: 8950,
          today: 320,
          thisMonth: 8950
        },
        trading: {
          totalTrades: 12456,
          activeBots: 45,
          totalVolume: 1250000
        },
        system: {
          uptime: 99.9,
          apiCalls: 1250000,
          errorRate: 0.02
        }
      };
      return NextResponse.json(stats);
    }

    case 'users': {
      const users = [
        { id: '1', email: 'user1@example.com', name: 'Ahmed', plan: 'pro', status: 'active', joinedAt: '2025-01-15', lastLogin: '2025-03-31' },
        { id: '2', email: 'user2@example.com', name: 'Mohammed', plan: 'basic', status: 'active', joinedAt: '2025-02-01', lastLogin: '2025-03-30' },
        { id: '3', email: 'user3@example.com', name: 'Ali', plan: 'enterprise', status: 'active', joinedAt: '2025-01-10', lastLogin: '2025-03-31' },
        { id: '4', email: 'user4@example.com', name: 'Omar', plan: 'free', status: 'inactive', joinedAt: '2025-03-01', lastLogin: '2025-03-15' },
        { id: '5', email: 'user5@example.com', name: 'Khalid', plan: 'pro', status: 'active', joinedAt: '2025-02-20', lastLogin: '2025-03-31' },
      ];
      return NextResponse.json(users);
    }

    case 'activity': {
      return NextResponse.json(activityLog.slice(-100));
    }

    case 'subscriptions': {
      const subs = [
        { id: '1', userId: '1', plan: 'pro', status: 'active', startDate: '2025-03-01', endDate: '2025-04-01', amount: 79 },
        { id: '2', userId: '2', plan: 'basic', status: 'active', startDate: '2025-03-15', endDate: '2025-04-15', amount: 29 },
        { id: '3', userId: '3', plan: 'enterprise', status: 'active', startDate: '2025-01-01', endDate: '2026-01-01', amount: 1990 },
      ];
      return NextResponse.json(subs);
    }

    case 'payments': {
      const payments = [
        { id: '1', userId: '1', amount: 79, status: 'completed', method: 'card', date: '2025-03-01' },
        { id: '2', userId: '2', amount: 29, status: 'completed', method: 'card', date: '2025-03-15' },
        { id: '3', userId: '3', amount: 1990, status: 'completed', method: 'bank', date: '2025-01-01' },
        { id: '4', userId: '5', amount: 79, status: 'completed', method: 'crypto', date: '2025-02-20' },
      ];
      return NextResponse.json(payments);
    }

    case 'banners': {
      return NextResponse.json([
        { id: '1', title: 'Special Offer', message: '50% off Pro plan!', active: true, type: 'promo' },
        { id: '2', title: 'Maintenance', message: 'Scheduled maintenance on April 5', active: false, type: 'info' }
      ]);
    }

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { action } = body;

  switch (action) {
    case 'update_user': {
      const { userId, updates } = body;
      activityLog.push({
        id: `log-${Date.now()}`,
        type: 'user_update',
        userId: 'admin',
        action: 'Updated user',
        details: `Updated user ${userId}: ${JSON.stringify(updates)}`,
        timestamp: new Date()
      });
      return NextResponse.json({ success: true });
    }

    case 'toggle_feature': {
      const { userId, feature, enabled } = body;
      activityLog.push({
        id: `log-${Date.now()}`,
        type: 'feature_toggle',
        userId: 'admin',
        action: `${enabled ? 'Enabled' : 'Disabled'} feature`,
        details: `${feature} for user ${userId}`,
        timestamp: new Date()
      });
      return NextResponse.json({ success: true });
    }

    case 'create_banner': {
      const { title, message, type, active } = body;
      activityLog.push({
        id: `log-${Date.now()}`,
        type: 'banner_create',
        userId: 'admin',
        action: 'Created banner',
        details: `${title}: ${message}`,
        timestamp: new Date()
      });
      return NextResponse.json({ success: true, id: `banner-${Date.now()}` });
    }

    case 'send_notification': {
      const { userId, message, type } = body;
      activityLog.push({
        id: `log-${Date.now()}`,
        type: 'notification',
        userId: 'admin',
        action: 'Sent notification',
        details: `To ${userId}: ${message}`,
        timestamp: new Date()
      });
      return NextResponse.json({ success: true });
    }

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}