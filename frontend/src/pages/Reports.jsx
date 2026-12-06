import { useState, useEffect, useMemo } from 'react'
import {
  TrendingUp,
  TrendingDown,
  PiggyBank,
  Percent,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

const STORAGE_KEY = 'moneyflow_transactions'
const PIE_COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899', '#64748b']

function loadTransactions() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Math.abs(value || 0))
}

export default function Reports() {
  const [transactions, setTransactions] = useState([])
  const [loaded, setLoaded] = useState(false)
  const [view, setView] = useState('monthly') // monthly | yearly

  useEffect(() => {
    setTransactions(loadTransactions())
    setLoaded(true)
  }, [])

  const now = new Date()
  const currentYear = now.getFullYear()

  // Monthly breakdown for current year
  const monthlyData = useMemo(() => {
    const months = []
    for (let m = 0; m < 12; m++) {
      const label = new Date(currentYear, m, 1).toLocaleString('default', { month: 'short' })
      const monthTx = transactions.filter((t) => {
        const d = new Date(t.date)
        return d.getFullYear() === currentYear && d.getMonth() === m
      })
      const income = monthTx.filter((t) => t.type === 'income').reduce((s, t) => s + (t.amount || 0), 0)
      const expenses = monthTx.filter((t) => t.type === 'expense').reduce((s, t) => s + Math.abs(t.amount || 0), 0)
      const net = income - expenses
      const savingsPct = income > 0 ? Math.round((net / income) * 100) : 0
      months.push({ name: label, month: m, income, expenses, net, savingsPct })
    }
    return months
  }, [transactions, currentYear])

  // Totals
  const totalIncome = monthlyData.reduce((s, m) => s + m.income, 0)
  const totalExpenses = monthlyData.reduce((s, m) => s + m.expenses, 0)
  const netSavings = totalIncome - totalExpenses
  const savingsRate = totalIncome > 0 ? Math.round((netSavings / totalIncome) * 100) : 0
  const monthsWithData = monthlyData.filter((m) => m.income > 0 || m.expenses > 0).length || 1
  const avgIncome = Math.round(totalIncome / monthsWithData)
  const avgExpenses = Math.round(totalExpenses / monthsWithData)

  // Spending by category (all year or current month depending on view)
  const categoryData = useMemo(() => {
    const map = {}
    const filtered = transactions.filter((t) => {
      if (t.type !== 'expense') return false
      const d = new Date(t.date)
      return d.getFullYear() === currentYear
    })
    filtered.forEach((t) => {
      const cat = t.category || 'Other'
      map[cat] = (map[cat] || 0) + Math.abs(t.amount || 0)
    })
    return Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
  }, [transactions, currentYear])

  if (!loaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-slate-500 dark:text-slate-400">Loading reports...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Reports</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Income, expenses & savings overview
          </p>
        </div>
        <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
          <button
            onClick={() => setView('monthly')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition ${
              view === 'monthly'
                ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setView('yearly')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition ${
              view === 'yearly'
                ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            Yearly
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
              <TrendingUp size={18} className="text-emerald-500" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Total Income</span>
          </div>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {formatMoney(totalIncome)}
          </p>
          <p className="text-xs text-slate-400 mt-1">Avg: {formatMoney(avgIncome)} / month</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-red-50 dark:bg-red-900/30 flex items-center justify-center">
              <TrendingDown size={18} className="text-red-500" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Total Expenses</span>
          </div>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400">
            {formatMoney(totalExpenses)}
          </p>
          <p className="text-xs text-slate-400 mt-1">Avg: {formatMoney(avgExpenses)} / month</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
              <PiggyBank size={18} className="text-blue-500" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Net Savings</span>
          </div>
          <p className={`text-2xl font-bold ${netSavings >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-red-600 dark:text-red-400'}`}>
            {netSavings >= 0 ? '+' : '-'}{formatMoney(netSavings)}
          </p>
          <p className="text-xs text-slate-400 mt-1">This period</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-violet-50 dark:bg-violet-900/30 flex items-center justify-center">
              <Percent size={18} className="text-violet-500" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Savings Rate</span>
          </div>
          <p className="text-2xl font-bold text-violet-600 dark:text-violet-400">{savingsRate}%</p>
          <p className="text-xs text-slate-400 mt-1">Of total income</p>
        </div>
      </div>

      {/* Income vs Expenses Chart */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
        <h2 className="font-semibold text-slate-800 dark:text-white mb-4">
          Income vs Expenses ({view === 'monthly' ? 'Monthly' : 'Yearly'})
        </h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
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
              <Legend />
              <Bar dataKey="income" name="Income" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom: Category + Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Spending by Category */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <h2 className="font-semibold text-slate-800 dark:text-white mb-4">Spending by Category</h2>
          {categoryData.length === 0 ? (
            <p className="text-sm text-slate-500 text-center py-12">No expense data yet</p>
          ) : (
            <>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={75}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {categoryData.map((_, i) => (
                        <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => formatMoney(v)} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-2">
                {categoryData.map((item, i) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }}
                      />
                      <span className="text-slate-600 dark:text-slate-300">{item.name}</span>
                    </div>
                    <span className="font-medium text-slate-800 dark:text-white">
                      {formatMoney(item.value)}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Monthly Breakdown Table */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 overflow-x-auto">
          <h2 className="font-semibold text-slate-800 dark:text-white mb-4">Monthly Breakdown</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
                <th className="pb-3 font-medium">Month</th>
                <th className="pb-3 font-medium text-right">Income</th>
                <th className="pb-3 font-medium text-right">Expenses</th>
                <th className="pb-3 font-medium text-right">Net</th>
                <th className="pb-3 font-medium text-right">Savings %</th>
              </tr>
            </thead>
            <tbody>
              {monthlyData.map((row) => (
                <tr
                  key={row.name}
                  className="border-b border-slate-100 dark:border-slate-800 last:border-0"
                >
                  <td className="py-2.5 text-slate-800 dark:text-white font-medium">{row.name}</td>
                  <td className="py-2.5 text-right text-emerald-600 dark:text-emerald-400">
                    {row.income > 0 ? formatMoney(row.income) : '—'}
                  </td>
                  <td className="py-2.5 text-right text-red-600 dark:text-red-400">
                    {row.expenses > 0 ? formatMoney(row.expenses) : '—'}
                  </td>
                  <td
                    className={`py-2.5 text-right font-medium ${
                      row.net > 0
                        ? 'text-blue-600 dark:text-blue-400'
                        : row.net < 0
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-slate-400'
                    }`}
                  >
                    {row.income > 0 || row.expenses > 0
                      ? (row.net >= 0 ? '+' : '-') + formatMoney(row.net)
                      : '—'}
                  </td>
                  <td className="py-2.5 text-right text-slate-600 dark:text-slate-300">
                    {row.income > 0 ? `${row.savingsPct}%` : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}