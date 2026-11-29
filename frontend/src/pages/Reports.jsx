import { useState } from 'react'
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
import { TrendingUp, TrendingDown, Calendar, BarChart3 } from 'lucide-react'

// Mock data - Monthly
const monthlyData = [
  { name: 'Jan', income: 4800, expense: 3200 },
  { name: 'Feb', income: 5100, expense: 3400 },
  { name: 'Mar', income: 4900, expense: 3600 },
  { name: 'Apr', income: 5300, expense: 3100 },
  { name: 'May', income: 5000, expense: 3800 },
  { name: 'Jun', income: 4200, expense: 3100 },
  { name: 'Jul', income: 4800, expense: 3400 },
  { name: 'Aug', income: 5100, expense: 3900 },
  { name: 'Sep', income: 4600, expense: 3600 },
  { name: 'Oct', income: 5300, expense: 4100 },
  { name: 'Nov', income: 4900, expense: 3750 },
  { name: 'Dec', income: 5500, expense: 4200 },
]

// Mock data - Yearly
const yearlyData = [
  { name: '2022', income: 52000, expense: 41000 },
  { name: '2023', income: 58000, expense: 45000 },
  { name: '2024', income: 61000, expense: 47000 },
  { name: '2025', income: 64000, expense: 49000 },
  { name: '2026', income: 56000, expense: 42000 },
]

const categoryData = [
  { name: 'Housing', value: 1450, color: '#10b981' },
  { name: 'Food', value: 680, color: '#3b82f6' },
  { name: 'Transport', value: 420, color: '#8b5cf6' },
  { name: 'Utilities', value: 310, color: '#f59e0b' },
  { name: 'Entertainment', value: 240, color: '#ef4444' },
  { name: 'Shopping', value: 380, color: '#ec4899' },
  { name: 'Other', value: 190, color: '#64748b' },
]

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export default function Reports() {
  const [period, setPeriod] = useState('monthly') // 'monthly' | 'yearly'

  const data = period === 'monthly' ? monthlyData : yearlyData

  const totalIncome = data.reduce((sum, d) => sum + d.income, 0)
  const totalExpense = data.reduce((sum, d) => sum + d.expense, 0)
  const netSavings = totalIncome - totalExpense
  const savingsRate = totalIncome > 0 ? Math.round((netSavings / totalIncome) * 100) : 0

  // Average
  const avgIncome = Math.round(totalIncome / data.length)
  const avgExpense = Math.round(totalExpense / data.length)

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

        {/* Period Toggle */}
        <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
          <button
            onClick={() => setPeriod('monthly')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              period === 'monthly'
                ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            <Calendar size={16} />
            Monthly
          </button>
          <button
            onClick={() => setPeriod('yearly')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              period === 'yearly'
                ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            <BarChart3 size={16} />
            Yearly
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
              <TrendingUp size={18} className="text-emerald-600 dark:text-emerald-400" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              Total Income
            </span>
          </div>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {formatMoney(totalIncome)}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Avg: {formatMoney(avgIncome)} / {period === 'monthly' ? 'month' : 'year'}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-red-50 dark:bg-red-900/30 flex items-center justify-center">
              <TrendingDown size={18} className="text-red-600 dark:text-red-400" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              Total Expenses
            </span>
          </div>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400">
            {formatMoney(totalExpense)}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Avg: {formatMoney(avgExpense)} / {period === 'monthly' ? 'month' : 'year'}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
              <TrendingUp size={18} className="text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Net Savings</span>
          </div>
          <p className={`text-2xl font-bold ${netSavings >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-red-600 dark:text-red-400'}`}>
            {netSavings >= 0 ? '+' : ''}{formatMoney(netSavings)}
          </p>
          <p className="text-xs text-slate-400 mt-1">This period</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-violet-50 dark:bg-violet-900/30 flex items-center justify-center">
              <BarChart3 size={18} className="text-violet-600 dark:text-violet-400" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Savings Rate</span>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{savingsRate}%</p>
          <p className="text-xs text-slate-400 mt-1">Of total income</p>
        </div>
      </div>

      {/* Main Chart */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-slate-800 dark:text-white">
            Income vs Expenses ({period === 'monthly' ? 'Monthly' : 'Yearly'})
          </h2>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12, fill: '#94a3b8' }}
                stroke="#475569"
              />
              <YAxis
                tick={{ fontSize: 12, fill: '#94a3b8' }}
                stroke="#475569"
                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #1e293b',
                  borderRadius: '8px',
                  color: '#f1f5f9',
                }}
                formatter={(value) => formatMoney(value)}
              />
              <Legend />
              <Bar dataKey="income" name="Income" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" name="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Category Breakdown */}
        <div className="xl:col-span-1 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <h2 className="font-semibold text-slate-800 dark:text-white mb-4">
            Spending by Category
          </h2>
          <div className="h-52">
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
                  {categoryData.map((entry, index) => (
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

          <div className="mt-2 space-y-1.5">
            {categoryData.map((cat) => (
              <div key={cat.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-slate-600 dark:text-slate-400">{cat.name}</span>
                </div>
                <span className="font-medium text-slate-800 dark:text-white">
                  {formatMoney(cat.value)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly / Yearly Table */}
        <div className="xl:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <h2 className="font-semibold text-slate-800 dark:text-white mb-4">
            {period === 'monthly' ? 'Monthly Breakdown' : 'Yearly Breakdown'}
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800">
                  <th className="pb-3 font-medium">{period === 'monthly' ? 'Month' : 'Year'}</th>
                  <th className="pb-3 font-medium text-right">Income</th>
                  <th className="pb-3 font-medium text-right">Expenses</th>
                  <th className="pb-3 font-medium text-right">Net</th>
                  <th className="pb-3 font-medium text-right">Savings %</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row) => {
                  const net = row.income - row.expense
                  const rate = row.income > 0 ? Math.round((net / row.income) * 100) : 0

                  return (
                    <tr
                      key={row.name}
                      className="border-b border-slate-50 dark:border-slate-800/50 last:border-0"
                    >
                      <td className="py-3 font-medium text-slate-800 dark:text-white">
                        {row.name}
                      </td>
                      <td className="py-3 text-right text-emerald-600 dark:text-emerald-400">
                        {formatMoney(row.income)}
                      </td>
                      <td className="py-3 text-right text-red-600 dark:text-red-400">
                        {formatMoney(row.expense)}
                      </td>
                      <td className={`py-3 text-right font-medium ${net >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-red-600 dark:text-red-400'}`}>
                        {net >= 0 ? '+' : ''}{formatMoney(net)}
                      </td>
                      <td className="py-3 text-right text-slate-600 dark:text-slate-300">
                        {rate}%
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}