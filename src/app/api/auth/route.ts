import { NextRequest, NextResponse } from 'next/server';

// In-memory user store (replace with database in production)
const users = new Map<string, {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin' | 'premium';
  subscription: {
    plan: 'free' | 'basic' | 'pro' | 'enterprise';
    status: 'active' | 'expired' | 'cancelled';
    startDate: Date;
    endDate: Date;
    features: string[];
  };
  apiKeys: {
    exchange: string;
    name: string;
    hasReal: boolean;
    hasDemo: boolean;
  }[];
  createdAt: Date;
  lastLogin: Date;
}>();

// Initialize with admin user
users.set('admin@tradeflow.com', {
  id: 'admin-001',
  email: 'admin@tradeflow.com',
  name: 'Admin',
  role: 'admin',
  subscription: {
    plan: 'enterprise',
    status: 'active',
    startDate: new Date(),
    endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    features: ['all']
  },
  apiKeys: [],
  createdAt: new Date(),
  lastLogin: new Date()
});

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { action } = body;

  switch (action) {
    case 'register': {
      const { email, name, password } = body;
      if (users.has(email)) {
        return NextResponse.json({ error: 'Email already exists' }, { status: 400 });
      }
      const user = {
        id: `user-${Date.now()}`,
        email,
        name,
        role: 'user' as const,
        subscription: {
          plan: 'free' as const,
          status: 'active' as const,
          startDate: new Date(),
          endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          features: ['demo_trading', 'basic_charts']
        },
        apiKeys: [],
        createdAt: new Date(),
        lastLogin: new Date()
      };
      users.set(email, user);
      return NextResponse.json({ user, token: `token-${user.id}` });
    }

    case 'login': {
      const { email, password } = body;
      const user = users.get(email);
      if (!user) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
      }
      user.lastLogin = new Date();
      return NextResponse.json({ user, token: `token-${user.id}` });
    }

    case 'update_role': {
      const { email, role } = body;
      const user = users.get(email);
      if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
      }
      user.role = role;
      return NextResponse.json({ user });
    }

    case 'update_subscription': {
      const { email, plan, duration } = body;
      const user = users.get(email);
      if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
      }
      const features = plan === 'basic' 
        ? ['demo_trading', 'real_trading', 'basic_bots', 'basic_charts']
        : plan === 'pro'
        ? ['demo_trading', 'real_trading', 'advanced_bots', 'advanced_charts', 'copy_trading', 'ai_analysis']
        : ['all'];
      
      user.subscription = {
        plan,
        status: 'active',
        startDate: new Date(),
        endDate: new Date(Date.now() + (duration || 30) * 24 * 60 * 60 * 1000),
        features
      };
      return NextResponse.json({ user });
    }

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');

  switch (action) {
    case 'users': {
      return NextResponse.json(Array.from(users.values()));
    }

    case 'user': {
      const email = searchParams.get('email');
      if (!email) return NextResponse.json({ error: 'Email required' }, { status: 400 });
      const user = users.get(email);
      if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });
      return NextResponse.json(user);
    }

    case 'stats': {
      const allUsers = Array.from(users.values());
      return NextResponse.json({
        totalUsers: allUsers.length,
        activeSubscriptions: allUsers.filter(u => u.subscription.status === 'active').length,
        planDistribution: {
          free: allUsers.filter(u => u.subscription.plan === 'free').length,
          basic: allUsers.filter(u => u.subscription.plan === 'basic').length,
          pro: allUsers.filter(u => u.subscription.plan === 'pro').length,
          enterprise: allUsers.filter(u => u.subscription.plan === 'enterprise').length,
        }
      });
    }

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}