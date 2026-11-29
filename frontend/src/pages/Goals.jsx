import { useState } from 'react'
import { Plus, Target, Calendar, TrendingUp, X } from 'lucide-react'

// Temporary mock data
const initialGoals = [
  {
    id: 1,
    name: 'Emergency Fund',
    target: 10000,
    current: 6500,
    deadline: '2027-03-31',
    color: '#10b981',
  },
  {
    id: 2,
    name: 'New Laptop',
    target: 1800,
    current: 950,
    deadline: '2026-12-15',
    color: '#3b82f6',
  },
  {
    id: 3,
    name: 'Vacation Fund',
    target: 3500,
    current: 1200,
    deadline: '2027-06-30',
    color: '#8b5cf6',
  },
  {
    id: 4,
    name: 'Trading Capital',
    target: 5000,
    current: 2800,
    deadline: '2027-01-31',
    color: '#f59e0b',
  },
]

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

function getProgress(current, target) {
  return Math.min(Math.round((current / target) * 100), 100)
}

function daysLeft(deadline) {
  const today = new Date()
  const end = new Date(deadline)
  const diff = Math.ceil((end - today) / (1000 * 60 * 60 * 24))
  return diff > 0 ? diff : 0
}

export default function Goals() {
  const [goals, setGoals] = useState(initialGoals)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({
    name: '',
    target: '',
    current: '',
    deadline: '',
  })

  const totalSaved = goals.reduce((sum, g) => sum + g.current, 0)
  const totalTarget = goals.reduce((sum, g) => sum + g.target, 0)
  const overallProgress = totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.name || !form.target || !form.deadline) return

    const newGoal = {
      id: Date.now(),
      name: form.name,
      target: Number(form.target),
      current: Number(form.current) || 0,
      deadline: form.deadline,
      color: ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'][goals.length % 5],
    }

    setGoals([...goals, newGoal])
    setForm({ name: '', target: '', current: '', deadline: '' })
    setShowModal(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Savings Goals</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Track your progress toward financial goals
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <Plus size={18} />
          Add Goal
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
              <Target size={18} className="text-emerald-600 dark:text-emerald-400" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Total Saved</span>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatMoney(totalSaved)}</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
              <TrendingUp size={18} className="text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Total Target</span>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatMoney(totalTarget)}</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-violet-50 dark:bg-violet-900/30 flex items-center justify-center">
              <Target size={18} className="text-violet-600 dark:text-violet-400" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Overall Progress</span>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{overallProgress}%</p>
        </div>
      </div>

      {/* Goals List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {goals.map((goal) => {
          const progress = getProgress(goal.current, goal.target)
          const remaining = goal.target - goal.current
          const days = daysLeft(goal.deadline)

          return (
            <div
              key={goal.id}
              className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-white">{goal.name}</h3>
                  <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500 dark:text-slate-400">
                    <Calendar size={13} />
                    <span>{days} days left</span>
                  </div>
                </div>
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  {progress}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${progress}%`, backgroundColor: goal.color }}
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-400">
                  {formatMoney(goal.current)} of {formatMoney(goal.target)}
                </span>
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {formatMoney(remaining)} left
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Empty state */}
      {goals.length === 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-12 text-center">
          <Target size={40} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
          <p className="text-slate-500 dark:text-slate-400">No savings goals yet</p>
          <button
            onClick={() => setShowModal(true)}
            className="mt-4 text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
          >
            Create your first goal
          </button>
        </div>
      )}

      {/* ===== Add Goal Modal ===== */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowModal(false)}
          />

          {/* Modal */}
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Add New Goal</h2>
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
                  Goal Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Emergency Fund"
                  required
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                             bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                             focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Target Amount
                  </label>
                  <input
                    type="number"
                    name="target"
                    value={form.target}
                    onChange={handleChange}
                    placeholder="10000"
                    required
                    min="1"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                               bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                               focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Already Saved
                  </label>
                  <input
                    type="number"
                    name="current"
                    value={form.current}
                    onChange={handleChange}
                    placeholder="0"
                    min="0"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                               bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                               focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Target Date
                </label>
                <input
                  type="date"
                  name="deadline"
                  value={form.deadline}
                  onChange={handleChange}
                  required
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
                  Create Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}