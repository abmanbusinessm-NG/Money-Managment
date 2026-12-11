import { useState, useEffect, useMemo } from 'react'
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react'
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
import { Link } from 'react-router-dom'

const KEYS = {
  transactions: 'moneyflow_transactions',
  accounts: 'moneyflow_accounts',
  goals: 'moneyflow_goals',
}

function load(key) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

const HIDE_KEY = 'moneyflow_hide_amounts'

function getHideAmounts() {
  return localStorage.getItem(HIDE_KEY) === 'true'
}

function saveHideAmounts(value) {
  localStorage.setItem(HIDE_KEY, value ? 'true' : 'false')
}

function formatMoney(value, hidden = false) {
  if (hidden) return '••••'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Math.abs(value || 0))
}

const PIE_COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#64748b']

export default function Dashboard() {
  const [transactions, setTransactions] = useState([])
  const [accounts, setAccounts] = useState([])
  const [goals, setGoals] = useState([])
  const [loaded, setLoaded] = useState(false)
const [hideAmounts, setHideAmounts] = useState(getHideAmounts())

const toggleHide = () => {
  const next = !hideAmounts
  setHideAmounts(next)
  saveHideAmounts(next)
}
  

  useEffect(() => {
    setTransactions(load(KEYS.transactions))
    setAccounts(load(KEYS.accounts))
    setGoals(load(KEYS.goals))
    setLoaded(true)
  }, [])

  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth()

  // This month income / expense
  const monthTx = useMemo(() => {
    return transactions.filter((t) => {
      const d = new Date(t.date)
      return d.getFullYear() === year && d.getMonth() === month
    })
  }, [transactions, year, month])

  const monthlyIncome = monthTx
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + (t.amount || 0), 0)

  const monthlyExpense = monthTx
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + Math.abs(t.amount || 0), 0)

  const monthlySavings = monthlyIncome - monthlyExpense
  const totalBalance = accounts.reduce((s, a) => s + (Number(a.balance) || 0), 0)

  // Last 6 months cash flow
  const cashFlowData = useMemo(() => {
    const months = []
    for (let i = 5; i >= 0; i--) {
      const d = new Date(year, month - i, 1)
      const m = d.getMonth()
      const y = d.getFullYear()
      const label = d.toLocaleString('default', { month: 'short' })

      const monthData = transactions.filter((t) => {
        const td = new Date(t.date)
        return td.getFullYear() === y && td.getMonth() === m
      })

      const income = monthData
        .filter((t) => t.type === 'income')
        .reduce((s, t) => s + (t.amount || 0), 0)
      const expense = monthData
        .filter((t) => t.type === 'expense')
        .reduce((s, t) => s + Math.abs(t.amount || 0), 0)

      months.push({ name: label, income, expense })
    }
    return months
  }, [transactions, year, month])

  // Spending by category (this month)
  const categoryData = useMemo(() => {
    const map = {}
    monthTx
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        const cat = t.category || 'Other'
        map[cat] = (map[cat] || 0) + Math.abs(t.amount || 0)
      })
    return Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
  }, [monthTx])

  // Recent transactions
  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5)

  if (!loaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-slate-500 dark:text-slate-400">Loading...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
  <div>
    <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Dashboard</h1>
    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
      Your personal money overview
    </p>
  </div>
  <button
    onClick={toggleHide}
    className="px-3 py-1.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
  >
    {hideAmounts ? 'Show amounts' : 'Hide amounts'}
  </button>
</div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-slate-500 dark:text-slate-400">Total Balance</span>
            <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <Wallet size={16} className="text-slate-500" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatMoney(totalBalance, hideAmounts)}</p>
          <p className="text-xs text-slate-400 mt-1">All accounts</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-slate-500 dark:text-slate-400">Income</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
              <TrendingUp size={16} className="text-emerald-500" />
            </div>
          </div>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            +{formatMoney(monthlyIncome)}
          </p>
          <p className="text-xs text-slate-400 mt-1">This month</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-slate-500 dark:text-slate-400">Expenses</span>
            <div className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-900/30 flex items-center justify-center">
              <TrendingDown size={16} className="text-red-500" />
            </div>
          </div>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400">
            -{formatMoney(monthlyExpense)}
          </p>
          <p className="text-xs text-slate-400 mt-1">This month</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-slate-500 dark:text-slate-400">Savings</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
              <PiggyBank size={16} className="text-blue-500" />
            </div>
          </div>
          <p className={`text-2xl font-bold ${monthlySavings >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-red-600 dark:text-red-400'}`}>
            {monthlySavings >= 0 ? '+' : '-'}{formatMoney(monthlySavings)}
          </p>
          <p className="text-xs text-slate-400 mt-1">This month</p>
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Cash Flow */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-800 dark:text-white">Cash Flow</h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">Last 6 months</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cashFlowData}>
                <defs>
                  <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                    color: '#f1f5f9',
                  }}
                  formatter={(value) => formatMoney(value)}
                />
                <Area type="monotone" dataKey="income" stroke="#10b981" fill="url(#incomeGrad)" strokeWidth={2} name="Income" />
                <Area type="monotone" dataKey="expense" stroke="#ef4444" fill="url(#expenseGrad)" strokeWidth={2} name="Expense" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Spending by Category */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <h2 className="font-semibold text-slate-800 dark:text-white mb-4">Spending by Category</h2>
          {categoryData.length === 0 ? (
            <p className="text-sm text-slate-500 text-center py-12">No expenses this month</p>
          ) : (
            <>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={70}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {categoryData.map((_, index) => (
                        <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatMoney(value)} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-2">
                {categoryData.slice(0, 6).map((item, i) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                      <span className="text-slate-600 dark:text-slate-300">{item.name}</span>
                    </div>
                    <span className="font-medium text-slate-800 dark:text-white">{formatMoney(item.value)}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-slate-800 dark:text-white">Recent Transactions</h2>
          <Link to="/transactions" className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline">
            View all
          </Link>
        </div>

        {recent.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-8">No transactions yet</p>
        ) : (
          <div className="space-y-1">
            {recent.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-800 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${tx.type === 'income' ? 'bg-emerald-500/15' : 'bg-red-500/15'}`}>
                    {tx.type === 'income' ? (
                      <ArrowUpRight size={16} className="text-emerald-500" />
                    ) : (
                      <ArrowDownRight size={16} className="text-red-500" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-white">{tx.title}</p>
                    <p className="text-xs text-slate-400">
                      {tx.category} · {tx.date}
                    </p>
                  </div>
                </div>
                <p className={`text-sm font-semibold ${tx.type === 'income' ? 'text-emerald-500' : 'text-red-500'}`}>
                  {tx.type === 'income' ? '+' : '-'}{formatMoney(tx.amount)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}