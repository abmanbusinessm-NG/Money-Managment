import { useState, useEffect } from 'react'
import { Plus, Target, Calendar, TrendingUp, X, Pencil, Trash2 } from 'lucide-react'
import axios from 'axios'

const API = 'http://localhost:5000/api/goals'

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

function getProgress(current, target) {
  if (!target || target === 0) return 0
  return Math.min(Math.round((current / target) * 100), 100)
}

function daysLeft(deadline) {
  if (!deadline) return null
  const today = new Date()
  const end = new Date(deadline)
  const diff = Math.ceil((end - today) / (1000 * 60 * 60 * 24))
  return diff
}

export default function Goals() {
  const [goals, setGoals] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [form, setForm] = useState({
    name: '',
    targetAmount: '',
    currentAmount: '',
    targetDate: '',
  })

  const fetchGoals = async () => {
    try {
      setLoading(true)
      const res = await axios.get(API)
      setGoals(res.data)
    } catch (err) {
      console.error('Failed to load goals:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchGoals()
  }, [])

  const totalSaved = goals.reduce((sum, g) => sum + (g.currentAmount || 0), 0)
  const totalTarget = goals.reduce((sum, g) => sum + (g.targetAmount || 0), 0)
  const overallProgress = totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0

  const resetForm = () => {
    setForm({
      name: '',
      targetAmount: '',
      currentAmount: '',
      targetDate: '',
    })
    setEditingId(null)
  }

  const openCreate = () => {
    resetForm()
    setShowModal(true)
  }

  const openEdit = (goal) => {
    setEditingId(goal._id)
    setForm({
      name: goal.name || '',
      targetAmount: goal.targetAmount?.toString() || '',
      currentAmount: goal.currentAmount?.toString() || '',
      targetDate: goal.targetDate ? goal.targetDate.split('T')[0] : '',
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this goal?')) return
    try {
      await axios.delete(`${API}/${id}`)
      setGoals((prev) => prev.filter((g) => g._id !== id))
    } catch (err) {
      console.error(err)
      alert('Failed to delete goal')
    }
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.targetAmount) return

    const payload = {
      name: form.name,
      targetAmount: Number(form.targetAmount),
      currentAmount: Number(form.currentAmount) || 0,
      targetDate: form.targetDate || null,
      color: ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'][goals.length % 5],
    }

    try {
      if (editingId) {
        const res = await axios.put(`${API}/${editingId}`, payload)
        setGoals((prev) => prev.map((g) => (g._id === editingId ? res.data : g)))
      } else {
        const res = await axios.post(API, payload)
        setGoals((prev) => [res.data, ...prev])
      }
      setShowModal(false)
      resetForm()
    } catch (err) {
      console.error(err)
      alert('Failed to save goal. Is the backend running?')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-slate-500 dark:text-slate-400">Loading goals...</p>
      </div>
    )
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
          onClick={openCreate}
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
          const progress = getProgress(goal.currentAmount, goal.targetAmount)
          const remaining = (goal.targetAmount || 0) - (goal.currentAmount || 0)
          const days = daysLeft(goal.targetDate)

          return (
            <div
              key={goal._id}
              className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-white">{goal.name}</h3>
                  {days !== null && (
                    <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500 dark:text-slate-400">
                      <Calendar size={13} />
                      <span>
                        {days > 0 ? `${days} days left` : days === 0 ? 'Due today' : 'Overdue'}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300 mr-2">
                    {progress}%
                  </span>
                  <button
                    onClick={() => openEdit(goal)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-blue-500"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => handleDelete(goal._id)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-red-500"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${progress}%`,
                    backgroundColor: goal.color || '#10b981',
                  }}
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-400">
                  {formatMoney(goal.currentAmount || 0)} of {formatMoney(goal.targetAmount || 0)}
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
            onClick={openCreate}
            className="mt-4 text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
          >
            Create your first goal
          </button>
        </div>
      )}

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => { setShowModal(false); resetForm() }} />

          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
                {editingId ? 'Edit Goal' : 'Add New Goal'}
              </h2>
              <button
                onClick={() => { setShowModal(false); resetForm() }}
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
                    name="targetAmount"
                    value={form.targetAmount}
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
                    name="currentAmount"
                    value={form.currentAmount}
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
                  name="targetDate"
                  value={form.targetDate}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                             bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                             focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => { setShowModal(false); resetForm() }}
                  className="flex-1 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                             text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium transition"
                >
                  {editingId ? 'Update Goal' : 'Create Goal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}