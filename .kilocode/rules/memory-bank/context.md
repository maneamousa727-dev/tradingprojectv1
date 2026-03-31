# Active Context: TradeFlow Pro MAX

## Current State

**Project Status**: ✅ Complete Trading Platform

TradeFlow Pro MAX is a comprehensive trading platform combining features from TradingView, 3Commas, and Cryptohopper with full Arabic support.

## Recently Completed

- [x] Complete project rebuild with professional architecture
- [x] Comprehensive type system (trading, agents, bots, copy, signals, chart)
- [x] Zustand stores (trading, bots, agents, chart) with sample data
- [x] AI Agents system page with 8 agent types
- [x] Advanced ECharts candlestick chart with MA, BB, MACD, RSI, Volume
- [x] Professional trading dashboard with order panel
- [x] Bots management with 7 types (DCA, Grid, AI, Signal, Arbitrage, Hedge, Martingale)
- [x] Copy trading marketplace with trader profiles
- [x] Portfolio analytics with ECharts pie and line charts
- [x] Settings page with account, API, notifications, security, appearance, language
- [x] Dashboard home page with stats cards and performance charts
- [x] Binance API client with HMAC-SHA256 signing (REST API)
- [x] Binance WebSocket client for real-time streaming
- [x] 100+ Technical indicators engine (MA, EMA, RSI, MACD, BB, Ichimoku, etc.)
- [x] Multi-exchange API manager (Binance, Bybit, OKX, KuCoin, Gate.io)
- [x] Enhanced chart with trade markers and SL/TP visualization
- [x] Real data fetching from Binance API
- [x] All pages pass typecheck and lint

## Current Structure

| File/Directory | Purpose | Status |
|----------------|---------|--------|
| `src/app/page.tsx` | Home page with landing page components | ✅ Ready |
| `src/app/dashboard/page.tsx` | Dashboard with database data display | ✅ Ready |
| `src/app/api/users/route.ts` | Users API endpoints | ✅ Ready |
| `src/app/api/posts/route.ts` | Posts API endpoints | ✅ Ready |
| `src/app/layout.tsx` | Root layout | ✅ Ready |
| `src/app/globals.css` | Global styles | ✅ Ready |
| `src/components/layout/Header.tsx` | Navigation header | ✅ Ready |
| `src/components/layout/Footer.tsx` | Site footer | ✅ Ready |
| `src/components/sections/Hero.tsx` | Hero section | ✅ Ready |
| `src/components/sections/Features.tsx` | Features showcase | ✅ Ready |
| `src/db/schema.ts` | Database schema definitions | ✅ Ready |
| `src/db/index.ts` | Database client configuration | ✅ Ready |
| `src/db/migrate.ts` | Database migration script | ✅ Ready |
| `src/db/migrations/` | Generated database migrations | ✅ Ready |
| `drizzle.config.ts` | Drizzle ORM configuration | ✅ Ready |
| `.kilocode/` | AI context & recipes | ✅ Ready |

## Current Focus

The template is ready. Next steps depend on user requirements:

1. What type of application to build
2. What features are needed
3. Design/branding preferences

## Quick Start Guide

### To add a new page:

Create a file at `src/app/[route]/page.tsx`:
```tsx
export default function NewPage() {
  return <div>New page content</div>;
}
```

### To add components:

Create `src/components/` directory and add components:
```tsx
// src/components/ui/Button.tsx
export function Button({ children }: { children: React.ReactNode }) {
  return <button className="px-4 py-2 bg-blue-600 text-white rounded">{children}</button>;
}
```

### To add a database:

Follow `.kilocode/recipes/add-database.md`

### To add API routes:

Create `src/app/api/[route]/route.ts`:
```tsx
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello" });
}
```

## Available Recipes

| Recipe | File | Use Case |
|--------|------|----------|
| Add Database | `.kilocode/recipes/add-database.md` | Data persistence with Drizzle + SQLite |

## Pending Improvements

- [ ] Add more recipes (auth, email, etc.)
- [ ] Add example components
- [ ] Add testing setup recipe

## Session History

| Date | Changes |
|------|---------|
| Initial | Template created with base setup |
| 2026-03-30 | Built complete landing page with Header, Hero, Features, and Footer components |
| 2026-03-30 | Added SQLite database with Drizzle ORM, API routes, and dashboard |
