import { useState } from 'react'
import { Plus, Scale, Calendar, AlertCircle, X, TrendingDown } from 'lucide-react'

// Temporary mock data
const initialDebts = [
  {
    id: 1,
    name: 'Car Loan',
    type: 'Loan',
    balance: 12500,
    original: 18000,
    interest: 6.5,
    minPayment: 320,
    dueDate: '2026-12-05',
    color: '#ef4444',
  },
  {
    id: 2,
    name: 'Credit Card - Chase',
    type: 'Credit Card',
    balance: 2850,
    original: 4000,
    interest: 19.9,
    minPayment: 95,
    dueDate: '2026-12-12',
    color: '#f59e0b',
  },
  {
    id: 3,
    name: 'Student Loan',
    type: 'Loan',
    balance: 8400,
    original: 12000,
    interest: 4.2,
    minPayment: 180,
    dueDate: '2026-12-20',
    color: '#8b5cf6',
  },
  {
    id: 4,
    name: 'Personal Loan',
    type: 'Loan',
    balance: 1600,
    original: 3000,
    interest: 11.5,
    minPayment: 150,
    dueDate: '2026-12-08',
    color: '#3b82f6',
  },
]

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

function getProgress(balance, original) {
  const paid = original - balance
  return Math.min(Math.round((paid / original) * 100), 100)
}

function daysUntil(date) {
  const today = new Date()
  const due = new Date(date)
  const diff = Math.ceil((due - today) / (1000 * 60 * 60 * 24))
  return diff
}

export default function Debts() {
  const [debts, setDebts] = useState(initialDebts)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({
    name: '',
    type: 'Loan',
    balance: '',
    original: '',
    interest: '',
    minPayment: '',
    dueDate: '',
  })

  const totalDebt = debts.reduce((sum, d) => sum + d.balance, 0)
  const totalOriginal = debts.reduce((sum, d) => sum + d.original, 0)
  const totalMinPayment = debts.reduce((sum, d) => sum + d.minPayment, 0)
  const overallPaid = totalOriginal > 0 ? Math.round(((totalOriginal - totalDebt) / totalOriginal) * 100) : 0

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.name || !form.balance || !form.original) return

    const newDebt = {
      id: Date.now(),
      name: form.name,
      type: form.type,
      balance: Number(form.balance),
      original: Number(form.original),
      interest: Number(form.interest) || 0,
      minPayment: Number(form.minPayment) || 0,
      dueDate: form.dueDate || new Date().toISOString().split('T')[0],
      color: ['#ef4444', '#f59e0b', '#8b5cf6', '#3b82f6', '#10b981'][debts.length % 5],
    }

    setDebts([...debts, newDebt])
    setForm({
      name: '',
      type: 'Loan',
      balance: '',
      original: '',
      interest: '',
      minPayment: '',
      dueDate: '',
    })
    setShowModal(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Debts & Loans</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Track and manage what you owe
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <Plus size={18} />
          Add Debt
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-red-50 dark:bg-red-900/30 flex items-center justify-center">
              <Scale size={18} className="text-red-600 dark:text-red-400" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Total Debt</span>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatMoney(totalDebt)}</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
              <TrendingDown size={18} className="text-emerald-600 dark:text-emerald-400" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Paid Off</span>
          </div>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{overallPaid}%</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center">
              <AlertCircle size={18} className="text-amber-600 dark:text-amber-400" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Min. Payments</span>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatMoney(totalMinPayment)}</p>
          <p className="text-xs text-slate-400 mt-1">Per month</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
              <Scale size={18} className="text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Active Debts</span>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{debts.length}</p>
        </div>
      </div>

      {/* Debts List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {debts.map((debt) => {
          const progress = getProgress(debt.balance, debt.original)
          const days = daysUntil(debt.dueDate)
          const isOverdue = days < 0
          const isSoon = days >= 0 && days <= 7

          return (
            <div
              key={debt.id}
              className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-white">{debt.name}</h3>
                  <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    {debt.type}
                  </span>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-800 dark:text-white">{formatMoney(debt.balance)}</p>
                  <p className="text-xs text-slate-400">remaining</p>
                </div>
              </div>

              {/* Progress Bar (how much paid) */}
              <div className="mb-3">
                <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
                  <span>Paid {progress}%</span>
                  <span>{formatMoney(debt.original - debt.balance)} of {formatMoney(debt.original)}</span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${progress}%`, backgroundColor: debt.color }}
                  />
                </div>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-slate-500 dark:text-slate-400 text-xs">Interest Rate</p>
                  <p className="font-medium text-slate-700 dark:text-slate-300">{debt.interest}%</p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400 text-xs">Min. Payment</p>
                  <p className="font-medium text-slate-700 dark:text-slate-300">{formatMoney(debt.minPayment)}</p>
                </div>
                <div className="col-span-2 flex items-center gap-1.5">
                  <Calendar size={14} className="text-slate-400" />
                  <span
                    className={`text-xs font-medium ${
                      isOverdue
                        ? 'text-red-600 dark:text-red-400'
                        : isSoon
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {isOverdue
                      ? `Overdue by ${Math.abs(days)} days`
                      : days === 0
                      ? 'Due today'
                      : `Due in ${days} days`}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Empty state */}
      {debts.length === 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-12 text-center">
          <Scale size={40} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
          <p className="text-slate-500 dark:text-slate-400">No debts recorded</p>
          <button
            onClick={() => setShowModal(true)}
            className="mt-4 text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
          >
            Add your first debt
          </button>
        </div>
      )}

      {/* ===== Add Debt Modal ===== */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowModal(false)} />

          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Add Debt / Loan</h2>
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
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Car Loan"
                  required
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                             bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                             focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Type
                </label>
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                             bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                             focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Loan">Loan</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="Mortgage">Mortgage</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Current Balance
                  </label>
                  <input
                    type="number"
                    name="balance"
                    value={form.balance}
                    onChange={handleChange}
                    placeholder="5000"
                    required
                    min="0"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                               bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                               focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Original Amount
                  </label>
                  <input
                    type="number"
                    name="original"
                    value={form.original}
                    onChange={handleChange}
                    placeholder="8000"
                    required
                    min="0"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                               bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                               focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Interest Rate (%)
                  </label>
                  <input
                    type="number"
                    name="interest"
                    value={form.interest}
                    onChange={handleChange}
                    placeholder="5.5"
                    step="0.1"
                    min="0"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                               bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                               focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Min. Payment
                  </label>
                  <input
                    type="number"
                    name="minPayment"
                    value={form.minPayment}
                    onChange={handleChange}
                    placeholder="150"
                    min="0"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                               bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                               focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Next Due Date
                </label>
                <input
                  type="date"
                  name="dueDate"
                  value={form.dueDate}
                  onChange={handleChange}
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
                  Add Debt
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}