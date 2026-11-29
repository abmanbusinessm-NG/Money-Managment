import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react'

// Temporary mock data
const cashFlowData = [
  { month: 'Jun', income: 4200, expense: 3100 },
  { month: 'Jul', income: 4800, expense: 3400 },
  { month: 'Aug', income: 5100, expense: 3900 },
  { month: 'Sep', income: 4600, expense: 3600 },
  { month: 'Oct', income: 5300, expense: 4100 },
  { month: 'Nov', income: 4900, expense: 3750 },
]

const spendingByCategory = [
  { name: 'Housing', value: 1450, color: '#10b981' },
  { name: 'Food', value: 680, color: '#3b82f6' },
  { name: 'Transport', value: 420, color: '#8b5cf6' },
  { name: 'Utilities', value: 310, color: '#f59e0b' },
  { name: 'Entertainment', value: 240, color: '#ef4444' },
  { name: 'Other', value: 190, color: '#64748b' },
]

const recentTransactions = [
  { id: 1, title: 'Salary', category: 'Income', amount: 4200, type: 'income', date: '2026-11-28' },
  { id: 2, title: 'Rent Payment', category: 'Housing', amount: -1450, type: 'expense', date: '2026-11-27' },
  { id: 3, title: 'Grocery Store', category: 'Food', amount: -86, type: 'expense', date: '2026-11-26' },
  { id: 4, title: 'Fuel', category: 'Transport', amount: -55, type: 'expense', date: '2026-11-25' },
  { id: 5, title: 'Freelance Work', category: 'Income', amount: 650, type: 'income', date: '2026-11-24' },
]

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Math.abs(value))
}

export default function Dashboard() {
  const totalBalance = 18450
  const monthlyIncome = 4900
  const monthlyExpense = 3750
  const monthlySavings = monthlyIncome - monthlyExpense

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Dashboard</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Your personal money overview</p>
      </div>

      {/* ===== Summary Cards ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Total Balance */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Balance</span>
            <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
              <Wallet size={18} className="text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatMoney(totalBalance)}</p>
          <p className="text-xs text-slate-400 mt-1">All accounts</p>
        </div>

        {/* Income */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Income</span>
            <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
              <TrendingUp size={18} className="text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">+{formatMoney(monthlyIncome)}</p>
          <p className="text-xs text-slate-400 mt-1">This month</p>
        </div>

        {/* Expenses */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Expenses</span>
            <div className="w-9 h-9 rounded-lg bg-red-50 dark:bg-red-900/30 flex items-center justify-center">
              <TrendingDown size={18} className="text-red-600 dark:text-red-400" />
            </div>
          </div>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400">-{formatMoney(monthlyExpense)}</p>
          <p className="text-xs text-slate-400 mt-1">This month</p>
        </div>

        {/* Savings */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Savings</span>
            <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
              <PiggyBank size={18} className="text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">+{formatMoney(monthlySavings)}</p>
          <p className="text-xs text-slate-400 mt-1">This month</p>
        </div>
      </div>

      {/* ===== Charts Row ===== */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Cash Flow Chart */}
        <div className="xl:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-800 dark:text-white">Cash Flow</h2>
            <span className="text-xs text-slate-400">Last 6 months</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cashFlowData}>
                <defs>
                  <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} stroke="#475569" />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} stroke="#475569" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid #1e293b',
                    borderRadius: '8px',
                    color: '#f1f5f9',
                  }}
                  formatter={(value) => formatMoney(value)}
                />
                <Area
                  type="monotone"
                  dataKey="income"
                  stroke="#10b981"
                  strokeWidth={2}
                  fill="url(#incomeGradient)"
                  name="Income"
                />
                <Area
                  type="monotone"
                  dataKey="expense"
                  stroke="#ef4444"
                  strokeWidth={2}
                  fill="url(#expenseGradient)"
                  name="Expense"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Spending by Category */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <h2 className="font-semibold text-slate-800 dark:text-white mb-4">Spending by Category</h2>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={spendingByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {spendingByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid #1e293b',
                    borderRadius: '8px',
                    color: '#f1f5f9',
                  }}
                  formatter={(value) => formatMoney(value)}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="mt-2 space-y-1.5">
            {spendingByCategory.map((cat) => (
              <div key={cat.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-slate-600 dark:text-slate-400">{cat.name}</span>
                </div>
                <span className="font-medium text-slate-800 dark:text-white">{formatMoney(cat.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== Recent Transactions ===== */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-slate-800 dark:text-white">Recent Transactions</h2>
          <a href="/transactions" className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline font-medium">
            View all
          </a>
        </div>

        <div className="space-y-3">
          {recentTransactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between py-2.5 border-b border-slate-100 dark:border-slate-800 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                    tx.type === 'income'
                      ? 'bg-emerald-50 dark:bg-emerald-900/30'
                      : 'bg-red-50 dark:bg-red-900/30'
                  }`}
                >
                  {tx.type === 'income' ? (
                    <ArrowUpRight size={16} className="text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <ArrowDownRight size={16} className="text-red-600 dark:text-red-400" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-slate-800 dark:text-white text-sm">{tx.title}</p>
                  <p className="text-xs text-slate-400">{tx.category} · {tx.date}</p>
                </div>
              </div>
              <p
                className={`font-semibold text-sm ${
                  tx.type === 'income'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-red-600 dark:text-red-400'
                }`}
              >
                {tx.type === 'income' ? '+' : '-'}
                {formatMoney(tx.amount)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}