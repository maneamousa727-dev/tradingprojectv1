import { NextRequest, NextResponse } from 'next/server';

// Subscription plans
const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    interval: 'monthly',
    features: ['demo_trading', 'basic_charts', 'community_support'],
    limits: { bots: 1, apiCalls: 100, copyTraders: 0 }
  },
  {
    id: 'basic',
    name: 'Basic',
    price: 29,
    interval: 'monthly',
    features: ['demo_trading', 'real_trading', 'basic_bots', 'basic_charts', 'email_support'],
    limits: { bots: 3, apiCalls: 1000, copyTraders: 2 }
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 79,
    interval: 'monthly',
    features: ['demo_trading', 'real_trading', 'advanced_bots', 'advanced_charts', 'copy_trading', 'ai_analysis', 'priority_support'],
    limits: { bots: 10, apiCalls: 10000, copyTraders: 10 }
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 199,
    interval: 'monthly',
    features: ['all'],
    limits: { bots: -1, apiCalls: -1, copyTraders: -1 }
  },
  {
    id: 'basic_yearly',
    name: 'Basic (Yearly)',
    price: 290,
    interval: 'yearly',
    features: ['demo_trading', 'real_trading', 'basic_bots', 'basic_charts', 'email_support'],
    limits: { bots: 3, apiCalls: 1000, copyTraders: 2 }
  },
  {
    id: 'pro_yearly',
    name: 'Pro (Yearly)',
    price: 790,
    interval: 'yearly',
    features: ['demo_trading', 'real_trading', 'advanced_bots', 'advanced_charts', 'copy_trading', 'ai_analysis', 'priority_support'],
    limits: { bots: 10, apiCalls: 10000, copyTraders: 10 }
  },
  {
    id: 'enterprise_yearly',
    name: 'Enterprise (Yearly)',
    price: 1990,
    interval: 'yearly',
    features: ['all'],
    limits: { bots: -1, apiCalls: -1, copyTraders: -1 }
  }
];

// Subscriptions store
const subscriptions = new Map<string, {
  id: string;
  userId: string;
  planId: string;
  status: 'active' | 'cancelled' | 'expired' | 'pending';
  startDate: Date;
  endDate: Date;
  paymentMethod?: string;
  amount: number;
  autoRenew: boolean;
}>();

// Payments store
const payments = new Map<string, {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  method: string;
  planId: string;
  createdAt: Date;
}>();

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');

  switch (action) {
    case 'plans':
      return NextResponse.json(PLANS);

    case 'plan': {
      const planId = searchParams.get('planId');
      const plan = PLANS.find(p => p.id === planId);
      if (!plan) return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
      return NextResponse.json(plan);
    }

    case 'subscriptions':
      return NextResponse.json(Array.from(subscriptions.values()));

    case 'user_subscription': {
      const userId = searchParams.get('userId');
      if (!userId) return NextResponse.json({ error: 'User ID required' }, { status: 400 });
      const userSub = Array.from(subscriptions.values()).find(s => s.userId === userId && s.status === 'active');
      return NextResponse.json(userSub || { planId: 'free', status: 'active' });
    }

    case 'payments':
      return NextResponse.json(Array.from(payments.values()));

    case 'user_payments': {
      const userId = searchParams.get('userId');
      if (!userId) return NextResponse.json({ error: 'User ID required' }, { status: 400 });
      const userPayments = Array.from(payments.values()).filter(p => p.userId === userId);
      return NextResponse.json(userPayments);
    }

    case 'stats': {
      const allPayments = Array.from(payments.values());
      const completedPayments = allPayments.filter(p => p.status === 'completed');
      return NextResponse.json({
        totalRevenue: completedPayments.reduce((sum, p) => sum + p.amount, 0),
        totalPayments: completedPayments.length,
        activeSubscriptions: Array.from(subscriptions.values()).filter(s => s.status === 'active').length,
        mrr: completedPayments.filter(p => {
          const sub = subscriptions.get(p.id);
          return sub?.planId.includes('monthly');
        }).reduce((sum, p) => sum + p.amount, 0)
      });
    }

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { action } = body;

  switch (action) {
    case 'subscribe': {
      const { userId, planId, paymentMethod } = body;
      const plan = PLANS.find(p => p.id === planId);
      if (!plan) return NextResponse.json({ error: 'Plan not found' }, { status: 404 });

      // Create payment
      const payment = {
        id: `pay-${Date.now()}`,
        userId,
        amount: plan.price,
        currency: 'USD',
        status: 'completed' as const,
        method: paymentMethod || 'card',
        planId,
        createdAt: new Date()
      };
      payments.set(payment.id, payment);

      // Create subscription
      const intervalDays = plan.interval === 'yearly' ? 365 : 30;
      const subscription = {
        id: `sub-${Date.now()}`,
        userId,
        planId,
        status: 'active' as const,
        startDate: new Date(),
        endDate: new Date(Date.now() + intervalDays * 24 * 60 * 60 * 1000),
        paymentMethod,
        amount: plan.price,
        autoRenew: true
      };
      subscriptions.set(subscription.id, subscription);

      return NextResponse.json({ subscription, payment });
    }

    case 'cancel': {
      const { subscriptionId } = body;
      const sub = subscriptions.get(subscriptionId);
      if (!sub) return NextResponse.json({ error: 'Subscription not found' }, { status: 404 });
      sub.status = 'cancelled';
      sub.autoRenew = false;
      subscriptions.set(subscriptionId, sub);
      return NextResponse.json({ success: true, subscription: sub });
    }

    case 'upgrade': {
      const { userId, newPlanId } = body;
      const existingSub = Array.from(subscriptions.values()).find(s => s.userId === userId && s.status === 'active');
      if (existingSub) {
        existingSub.status = 'cancelled';
        subscriptions.set(existingSub.id, existingSub);
      }
      // Create new subscription
      const plan = PLANS.find(p => p.id === newPlanId);
      if (!plan) return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
      
      const intervalDays = plan.interval === 'yearly' ? 365 : 30;
      const subscription = {
        id: `sub-${Date.now()}`,
        userId,
        planId: newPlanId,
        status: 'active' as const,
        startDate: new Date(),
        endDate: new Date(Date.now() + intervalDays * 24 * 60 * 60 * 1000),
        amount: plan.price,
        autoRenew: true
      };
      subscriptions.set(subscription.id, subscription);
      return NextResponse.json({ success: true, subscription });
    }

    case 'refund': {
      const { paymentId } = body;
      const payment = payments.get(paymentId);
      if (!payment) return NextResponse.json({ error: 'Payment not found' }, { status: 404 });
      payment.status = 'refunded';
      payments.set(paymentId, payment);
      return NextResponse.json({ success: true, payment });
    }

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}