import { useState } from 'react'
import { Plus, Target, AlertTriangle, CheckCircle2, X } from 'lucide-react'

// Temporary mock data
const initialBudgets = [
  {
    id: 1,
    category: 'Housing',
    budgeted: 1500,
    spent: 1450,
    color: '#10b981',
  },
  {
    id: 2,
    category: 'Food & Groceries',
    budgeted: 600,
    spent: 680,
    color: '#3b82f6',
  },
  {
    id: 3,
    category: 'Transport',
    budgeted: 400,
    spent: 320,
    color: '#8b5cf6',
  },
  {
    id: 4,
    category: 'Utilities',
    budgeted: 300,
    spent: 285,
    color: '#f59e0b',
  },
  {
    id: 5,
    category: 'Entertainment',
    budgeted: 200,
    spent: 240,
    color: '#ef4444',
  },
  {
    id: 6,
    category: 'Shopping',
    budgeted: 250,
    spent: 180,
    color: '#ec4899',
  },
  {
    id: 7,
    category: 'Health',
    budgeted: 150,
    spent: 95,
    color: '#14b8a6',
  },
  {
    id: 8,
    category: 'Other',
    budgeted: 200,
    spent: 110,
    color: '#64748b',
  },
]

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

function getProgress(spent, budgeted) {
  return Math.min(Math.round((spent / budgeted) * 100), 100)
}

function getStatus(spent, budgeted) {
  const percent = (spent / budgeted) * 100
  if (percent >= 100) return 'over'
  if (percent >= 80) return 'warning'
  return 'good'
}

export default function Budgets() {
  const [budgets, setBudgets] = useState(initialBudgets)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({
    category: '',
    budgeted: '',
  })

  const totalBudgeted = budgets.reduce((sum, b) => sum + b.budgeted, 0)
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0)
  const totalRemaining = totalBudgeted - totalSpent
  const overallPercent = totalBudgeted > 0 ? Math.round((totalSpent / totalBudgeted) * 100) : 0

  const overBudgetCount = budgets.filter((b) => b.spent > b.budgeted).length

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.category || !form.budgeted) return

    const newBudget = {
      id: Date.now(),
      category: form.category,
      budgeted: Number(form.budgeted),
      spent: 0,
      color: ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899', '#14b8a6', '#64748b'][
        budgets.length % 8
      ],
    }

    setBudgets([...budgets, newBudget])
    setForm({ category: '', budgeted: '' })
    setShowModal(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Budgets</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Monthly spending limits by category
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <Plus size={18} />
          Add Budget
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Total Budgeted</p>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatMoney(totalBudgeted)}</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Total Spent</p>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatMoney(totalSpent)}</p>
          <p className="text-xs text-slate-400 mt-1">{overallPercent}% of budget</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Remaining</p>
          <p className={`text-2xl font-bold ${totalRemaining >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
            {formatMoney(totalRemaining)}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Over Budget</p>
          <p className={`text-2xl font-bold ${overBudgetCount > 0 ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
            {overBudgetCount}
          </p>
          <p className="text-xs text-slate-400 mt-1">categories</p>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold text-slate-800 dark:text-white">Overall Budget Progress</h2>
          <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{overallPercent}%</span>
        </div>
        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              overallPercent >= 100
                ? 'bg-red-500'
                : overallPercent >= 80
                ? 'bg-amber-500'
                : 'bg-emerald-500'
            }`}
            style={{ width: `${Math.min(overallPercent, 100)}%` }}
          />
        </div>
      </div>

      {/* Budget Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {budgets.map((budget) => {
          const progress = getProgress(budget.spent, budget.budgeted)
          const status = getStatus(budget.spent, budget.budgeted)
          const remaining = budget.budgeted - budget.spent

          return (
            <div
              key={budget.id}
              className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: budget.color }}
                  />
                  <h3 className="font-semibold text-slate-800 dark:text-white">{budget.category}</h3>
                </div>

                {status === 'over' && (
                  <span className="flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-2 py-0.5 rounded-full">
                    <AlertTriangle size={12} />
                    Over
                  </span>
                )}
                {status === 'warning' && (
                  <span className="flex items-center gap-1 text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-2 py-0.5 rounded-full">
                    <AlertTriangle size={12} />
                    Near limit
                  </span>
                )}
                {status === 'good' && (
                  <span className="flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-full">
                    <CheckCircle2 size={12} />
                    On track
                  </span>
                )}
              </div>

              {/* Progress Bar */}
              <div className="mb-3">
                <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${progress}%`,
                      backgroundColor:
                        status === 'over'
                          ? '#ef4444'
                          : status === 'warning'
                          ? '#f59e0b'
                          : budget.color,
                    }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Spent </span>
                  <span className="font-medium text-slate-800 dark:text-white">
                    {formatMoney(budget.spent)}
                  </span>
                  <span className="text-slate-400"> / {formatMoney(budget.budgeted)}</span>
                </div>
                <span
                  className={`font-medium ${
                    remaining >= 0
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {remaining >= 0 ? formatMoney(remaining) + ' left' : formatMoney(Math.abs(remaining)) + ' over'}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Empty state */}
      {budgets.length === 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-12 text-center">
          <Target size={40} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
          <p className="text-slate-500 dark:text-slate-400">No budgets set yet</p>
          <button
            onClick={() => setShowModal(true)}
            className="mt-4 text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
          >
            Create your first budget
          </button>
        </div>
      )}

      {/* ===== Add Budget Modal ===== */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowModal(false)} />

          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Add Budget</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Category
                </label>
                <input
                  type="text"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="e.g. Food & Groceries"
                  required
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                             bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                             focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Monthly Budget Amount
                </label>
                <input
                  type="number"
                  name="budgeted"
                  value={form.budgeted}
                  onChange={handleChange}
                  placeholder="500"
                  required
                  min="1"
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                             bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                             focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                             text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium transition"
                >
                  Create Budget
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}