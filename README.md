# MoneyFlow – Personal Finance + Trading Management

Project skeleton matching your trade-main structure, with the exact sidebar layout you showed.

## Sidebar Structure

```
MoneyFlow
────────────────────
PERSONAL FINANCE
  Dashboard
  Transactions
  Accounts
  Budgets
  Savings Goals
  Debts & Loans
  Reports

TRADING MANAGEMENT
  Trading Dashboard
  Prop Firm Accounts
  Payouts
  Trading Expenses
  Trading Performance
  Trading Calendar
  Capital Allocation

Settings
```

## Folder Structure

```
moneyflow/
├── backend/
│   ├── config/db.js
│   ├── middleware/auth.js
│   ├── models/
│   ├── routes/          (empty stubs)
│   ├── .env
│   ├── index.js
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Layout.jsx          ← Full sidebar (Personal + Trading)
    │   │   └── PrivateRoute.jsx
    │   └── pages/                  ← ALL EMPTY (ready for you)
    │       ├── Dashboard.jsx
    │       ├── Transactions.jsx
    │       ├── Accounts.jsx
    │       ├── Budgets.jsx
    │       ├── Goals.jsx
    │       ├── Debts.jsx
    │       ├── Reports.jsx
    │       ├── AddTransaction.jsx
    │       ├── TradingDashboard.jsx
    │       ├── PropFirmAccounts.jsx
    │       ├── Payouts.jsx
    │       ├── TradingExpenses.jsx
    │       ├── TradingPerformance.jsx
    │       ├── TradingCalendar.jsx
    │       ├── CapitalAllocation.jsx
    │       ├── Settings.jsx
    │       ├── Login.jsx
    │       └── Register.jsx
    ├── App.jsx
    └── package.json
```

## Quick Start

```bash
# Backend
cd moneyflow/backend
npm install
npm run dev

# Frontend
cd moneyflow/frontend
npm install
npm run dev
```

- Frontend: http://localhost:5173  
- Backend:  http://localhost:5000

## What is ready
- Exact sidebar matching your screenshot (Personal Finance + Trading Management)
- Floating green **+** button
- Mobile bottom navigation
- All page files created but **empty** so you can fill them
- Backend models + route stubs
- Tailwind + Vite + React Router
