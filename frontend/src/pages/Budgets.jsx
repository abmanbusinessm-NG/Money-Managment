import { useState, useEffect, useMemo } from 'react'
import { Plus, AlertTriangle, CheckCircle2, X, Pencil, Trash2 } from 'lucide-react'
import axios from 'axios'

const API_BUDGETS = 'http://localhost:5000/api/budgets'
const API_TRANSACTIONS = 'http://localhost:5000/api/transactions'

const EXPENSE_CATEGORIES = ['Trade', 'Food', 'Shopping', 'Others']
const COLORS = {
  Trade: '#8b5cf6',
  Food: '#10b981',
  Shopping: '#3b82f6',
  Others: '#64748b',
}

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Math.abs(value || 0))
}

export default function Budgets() {
  const [budgets, setBudgets] = useState([])
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [form, setForm] = useState({
    category: 'Food',
    budgeted: '',
  })

  // Load data
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const [bRes, tRes] = await Promise.all([
          axios.get(API_BUDGETS).catch(() => ({ data: [] })),
          axios.get(API_TRANSACTIONS).catch(() => ({ data: [] })),
        ])
        setBudgets(bRes.data || [])
        setTransactions(tRes.data || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  // Calculate spent this month from transactions
  const spentByCategory = useMemo(() => {
    const now = new Date()
    const map = {}
    EXPENSE_CATEGORIES.forEach((c) => (map[c] = 0))

    transactions.forEach((t) => {
      if (t.type !== 'expense') return
      const d = new Date(t.date)
      if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()) {
        const cat = EXPENSE_CATEGORIES.includes(t.category) ? t.category : 'Others'
        map[cat] += Math.abs(t.amount)
      }
    })
    return map
  }, [transactions])

  // Build full list (all categories always visible)
  const budgetList = useMemo(() => {
    return EXPENSE_CATEGORIES.map((cat) => {
      const existing = budgets.find((b) => b.category === cat)
      return {
        _id: existing?._id || `temp-${cat}`,
        category: cat,
        budgeted: existing?.budgeted || 0,
        spent: spentByCategory[cat] || 0,
        color: COLORS[cat],
        isTemp: !existing,
      }
    })
  }, [budgets, spentByCategory])

  const totalBudgeted = budgetList.reduce((s, b) => s + (b.budgeted || 0), 0)
  const totalSpent = budgetList.reduce((s, b) => s + (b.spent || 0), 0)
  const totalRemaining = totalBudgeted - totalSpent
  const overallPercent = totalBudgeted > 0 ? Math.round((totalSpent / totalBudgeted) * 100) : 0
  const overCount = budgetList.filter((b) => b.budgeted > 0 && b.spent > b.budgeted).length

  const openEdit = (item) => {
    setEditingId(item._id)
    setForm({
      category: item.category,
      budgeted: item.budgeted > 0 ? item.budgeted.toString() : '',
    })
    setShowModal(true)
  }

  const openCreate = () => {
    setEditingId(null)
    setForm({ category: 'Food', budgeted: '' })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (id.startsWith('temp-')) return
    try {
      await axios.delete(`${API_BUDGETS}/${id}`)
      setBudgets((prev) => prev.filter((b) => b._id !== id))
    } catch (err) {
      console.error(err)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.category || form.budgeted === '') return

    const payload = {
      category: form.category,
      budgeted: Number(form.budgeted),
    }

    try {
      // Check if this category already has a budget
      const existing = budgets.find((b) => b.category === form.category)

      if (existing) {
        // Update existing
        const res = await axios.put(`${API_BUDGETS}/${existing._id}`, payload)
        setBudgets((prev) =>
          prev.map((b) => (b._id === existing._id ? res.data : b))
        )
      } else if (editingId && !editingId.startsWith('temp-')) {
        const res = await axios.put(`${API_BUDGETS}/${editingId}`, payload)
        setBudgets((prev) =>
          prev.map((b) => (b._id === editingId ? res.data : b))
        )
      } else {
        // Create new
        const res = await axios.post(API_BUDGETS, payload)
        setBudgets((prev) => {
          const filtered = prev.filter((b) => b.category !== form.category)
          return [...filtered, res.data]
        })
      }

      setShowModal(false)
      setEditingId(null)
      setForm({ category: 'Food', budgeted: '' })
    } catch (err) {
      console.error(err)
      // Fallback: save locally if backend is not ready
      setBudgets((prev) => {
        const filtered = prev.filter((b) => b.category !== form.category)
        return [
          ...filtered,
          {
            _id: `local-${form.category}`,
            category: form.category,
            budgeted: Number(form.budgeted),
          },
        ]
      })
      setShowModal(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-slate-500 dark:text-slate-400">Loading budgets...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
    {/* Header */}
<div className="flex items-center justify-between">
  <div>
    <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Budgets</h1>
    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
      {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })} · Spent resets every month
    </p>
  </div>
  <button
    onClick={openCreate}
    className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition"
  >
    <Plus size={18} />
    Set Limit
  </button>
</div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Total Budgeted</p>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatMoney(totalBudgeted)}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Total Spent</p>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatMoney(totalSpent)}</p>
          <p className="text-xs text-slate-400 mt-1">{overallPercent}% used</p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Remaining</p>
          <p className={`text-2xl font-bold ${totalRemaining >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
            {formatMoney(totalRemaining)}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Over Budget</p>
          <p className={`text-2xl font-bold ${overCount > 0 ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
            {overCount}
          </p>
        </div>
      </div>

      {/* Overall bar */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
        <div className="flex justify-between mb-2">
          <span className="font-semibold text-slate-800 dark:text-white">Overall Progress</span>
          <span className="text-sm text-slate-500">{overallPercent}%</span>
        </div>
        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              overallPercent >= 100 ? 'bg-red-500' : overallPercent >= 80 ? 'bg-amber-500' : 'bg-emerald-500'
            }`}
            style={{ width: `${Math.min(overallPercent, 100)}%` }}
          />
        </div>
      </div>

      {/* Category Cards - Always show all 5 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {budgetList.map((item) => {
          const progress = item.budgeted > 0 ? Math.min(Math.round((item.spent / item.budgeted) * 100), 100) : 0
          const isOver = item.budgeted > 0 && item.spent > item.budgeted
          const isWarning = item.budgeted > 0 && progress >= 80 && !isOver
          const remaining = item.budgeted - item.spent

          return (
            <div
              key={item.category}
              className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <h3 className="font-semibold text-slate-800 dark:text-white">{item.category}</h3>
                </div>

                <div className="flex items-center gap-1.5">
                  {isOver && (
                    <span className="text-xs font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <AlertTriangle size={11} /> Over
                    </span>
                  )}
                  {isWarning && (
                    <span className="text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <AlertTriangle size={11} /> Near
                    </span>
                  )}
                  {item.budgeted > 0 && !isOver && !isWarning && (
                    <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle2 size={11} /> On track
                    </span>
                  )}

                  <button
                    onClick={() => openEdit(item)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-blue-500"
                    title="Edit limit"
                  >
                    <Pencil size={15} />
                  </button>

                  {!item.isTemp && (
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-red-500"
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              </div>

              {/* Progress */}
              <div className="mb-3">
                <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${item.budgeted > 0 ? progress : 0}%`,
                      backgroundColor: isOver ? '#ef4444' : isWarning ? '#f59e0b' : item.color,
                    }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Spent </span>
                  <span className="font-medium text-slate-800 dark:text-white">{formatMoney(item.spent)}</span>
                  <span className="text-slate-400">
                    {' / '}
                    {item.budgeted > 0 ? formatMoney(item.budgeted) : 'No limit set'}
                  </span>
                </div>
                {item.budgeted > 0 && (
                  <span className={`font-medium ${remaining >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                    {remaining >= 0 ? `${formatMoney(remaining)} left` : `${formatMoney(Math.abs(remaining))} over`}
                  </span>
                )}
              </div>

              {/* Quick set button when no limit */}
              {item.budgeted === 0 && (
                <button
                  onClick={() => openEdit(item)}
                  className="mt-3 w-full py-2 text-sm text-emerald-600 dark:text-emerald-400 border border-dashed border-emerald-300 dark:border-emerald-700 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition"
                >
                  + Set monthly limit
                </button>
              )}
            </div>
          )
        })}
      </div>

      {/* Modal - Set / Edit Limit */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowModal(false)} />
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
                Set Monthly Limit
              </h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Category selector */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Category
                </label>
                <div className="flex flex-wrap gap-2">
                  {EXPENSE_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setForm({ ...form, category: cat })}
                      className={`px-3 py-1.5 text-sm rounded-lg border transition ${
                        form.category === cat
                          ? 'bg-emerald-500 text-white border-emerald-500'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Monthly Limit ($)
                </label>
                <input
                  type="number"
                  name="budgeted"
                  value={form.budgeted}
                  onChange={(e) => setForm({ ...form, budgeted: e.target.value })}
                  placeholder="e.g. 500"
                  required
                  min="0"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 
                             bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-lg
                             focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  autoFocus
                />
                <p className="text-xs text-slate-400 mt-1.5">
                  Set how much you want to spend on <strong>{form.category}</strong> this month
                </p>
              </div>

              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium"
                >
                  Save Limit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}