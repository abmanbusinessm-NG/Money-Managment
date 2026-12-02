import { useState, useEffect, useMemo } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  X,
  Plus,
  Pencil,
  Trash2,
} from 'lucide-react'
import axios from 'axios'

const API = 'http://localhost:5000/api/transactions'

const EXPENSE_CATEGORIES = ['Trade', 'Food', 'Shopping', 'Unwanted Wastage', 'Others']
const INCOME_CATEGORIES = ['Trade', 'Family', 'Others']

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Math.abs(value))
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay()
}

export default function Transactions() {
  const today = new Date()
  const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [selectedDay, setSelectedDay] = useState(null)
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [form, setForm] = useState({
    type: 'expense',
    title: '',
    category: 'Food',
    amount: '',
    note: '',
    date: today.toISOString().split('T')[0],
  })

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const monthName = currentDate.toLocaleString('default', { month: 'long' })

  // Load transactions from backend
  const fetchTransactions = async () => {
    try {
      setLoading(true)
      const res = await axios.get(API)
      setTransactions(res.data)
    } catch (err) {
      console.error('Failed to load transactions:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTransactions()
  }, [])

  const monthTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const d = new Date(t.date)
      return d.getFullYear() === year && d.getMonth() === month
    })
  }, [transactions, year, month])

  const dailyData = useMemo(() => {
    const map = {}
    monthTransactions.forEach((t) => {
      const day = new Date(t.date).getDate()
      if (!map[day]) map[day] = { income: 0, expense: 0, items: [] }
      if (t.type === 'income') map[day].income += t.amount
      else map[day].expense += Math.abs(t.amount)
      map[day].items.push(t)
    })
    return map
  }, [monthTransactions])

  const categoryReport = useMemo(() => {
    const expenseMap = {}
    const incomeMap = {}
    monthTransactions.forEach((t) => {
      if (t.type === 'expense') {
        expenseMap[t.category] = (expenseMap[t.category] || 0) + Math.abs(t.amount)
      } else {
        incomeMap[t.category] = (incomeMap[t.category] || 0) + t.amount
      }
    })
    return { expenseMap, incomeMap }
  }, [monthTransactions])

  const monthlyIncome = monthTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
  const monthlyExpense = monthTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0)
  const monthlyNet = monthlyIncome - monthlyExpense

  const selectedDayData = selectedDay ? dailyData[selectedDay] : null
  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
    setSelectedDay(null)
  }
  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
    setSelectedDay(null)
  }
  const goToToday = () => {
    setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1))
    setSelectedDay(null)
  }

  const calendarCells = []
  for (let i = 0; i < firstDay; i++) calendarCells.push(null)
  for (let day = 1; day <= daysInMonth; day++) calendarCells.push(day)

  const weeks = []
  for (let i = 0; i < calendarCells.length; i += 7) {
    const weekDays = calendarCells.slice(i, i + 7)
    let weekIncome = 0
    let weekExpense = 0
    let weekCount = 0
    weekDays.forEach((day) => {
      if (day && dailyData[day]) {
        weekIncome += dailyData[day].income
        weekExpense += dailyData[day].expense
        weekCount += dailyData[day].items.length
      }
    })
    weeks.push({ net: weekIncome - weekExpense, count: weekCount })
  }

  const resetForm = () => {
    setForm({
      type: 'expense',
      title: '',
      category: 'Food',
      amount: '',
      note: '',
      date: today.toISOString().split('T')[0],
    })
    setEditingId(null)
  }

  const openCreateModal = (day = null) => {
    resetForm()
    if (day) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
      setForm((prev) => ({ ...prev, date: dateStr }))
    }
    setShowModal(true)
  }

  const openEditModal = (tx) => {
    setEditingId(tx._id)
    setForm({
      type: tx.type,
      title: tx.title,
      category: tx.category,
      amount: Math.abs(tx.amount).toString(),
      note: tx.note || '',
      date: tx.date ? tx.date.split('T')[0] : today.toISOString().split('T')[0],
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) return
    try {
      await axios.delete(`${API}/${id}`)
      setTransactions((prev) => prev.filter((t) => t._id !== id))
    } catch (err) {
      console.error('Delete failed:', err)
      alert('Failed to delete transaction')
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === 'type') {
      setForm({
        ...form,
        type: value,
        category: value === 'expense' ? 'Food' : 'Trade',
      })
    } else {
      setForm({ ...form, [name]: value })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title || !form.amount || !form.category) return

    const amount =
      form.type === 'expense'
        ? -Math.abs(Number(form.amount))
        : Math.abs(Number(form.amount))

    const payload = {
      title: form.title,
      type: form.type,
      amount,
      category: form.category,
      date: form.date,
      note: form.note,
    }

    try {
      if (editingId) {
        const res = await axios.put(`${API}/${editingId}`, payload)
        setTransactions((prev) =>
          prev.map((t) => (t._id === editingId ? res.data : t))
        )
      } else {
        const res = await axios.post(API, payload)
        setTransactions((prev) => [res.data, ...prev])
      }
      setShowModal(false)
      resetForm()
    } catch (err) {
      console.error('Save failed:', err)
      alert('Failed to save transaction. Is the backend running?')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-slate-500 dark:text-slate-400">Loading transactions...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Transactions</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Daily spending & income calendar
          </p>
        </div>
        <button
          onClick={() => openCreateModal()}
          className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition"
        >
          <Plus size={18} />
          Add Transaction
        </button>
      </div>

      {/* Calendar Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Spending Calendar</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Monthly Net:{' '}
              <span className={monthlyNet >= 0 ? 'text-emerald-500' : 'text-red-500'}>
                {monthlyNet >= 0 ? '+' : '-'}{formatMoney(monthlyNet)}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={prevMonth} className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300">
              <ChevronLeft size={18} />
            </button>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200 min-w-[120px] text-center">
              {monthName} {year}
            </span>
            <button onClick={nextMonth} className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300">
              <ChevronRight size={18} />
            </button>
            <button onClick={goToToday} className="ml-1 px-3 py-1.5 text-sm rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300">
              Today
            </button>
          </div>
        </div>

        <div className="grid grid-cols-8 gap-1.5 mb-1.5">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Week'].map((d) => (
            <div key={d} className="text-center text-[11px] font-medium text-slate-500 dark:text-slate-400 py-1">
              {d}
            </div>
          ))}
        </div>

        <div className="space-y-1.5">
          {weeks.map((week, weekIndex) => {
            const weekDays = calendarCells.slice(weekIndex * 7, weekIndex * 7 + 7)
            return (
              <div key={weekIndex} className="grid grid-cols-8 gap-1.5">
                {weekDays.map((day, dayIndex) => {
                  if (day === null) {
                    return <div key={`empty-${weekIndex}-${dayIndex}`} className="h-20 rounded-xl bg-slate-50 dark:bg-slate-800/40" />
                  }

                  const data = dailyData[day]
                  const hasData = !!data
                  const net = hasData ? data.income - data.expense : 0
                  const isPositive = net > 0
                  const isNegative = net < 0
                  const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear()
                  const isSelected = selectedDay === day

                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(day === selectedDay ? null : day)}
                      className={`h-20 rounded-xl p-2 text-left transition-all relative overflow-hidden
                        ${isSelected ? 'ring-2 ring-emerald-500' : ''}
                        ${isToday ? 'ring-2 ring-blue-500/60' : ''}
                        ${hasData
                          ? isPositive
                            ? 'bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30'
                            : isNegative
                            ? 'bg-red-500/20 hover:bg-red-500/30 border border-red-500/30'
                            : 'bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700'
                          : 'bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent'
                        }`}
                    >
                      <div className="text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">{day}</div>
                      {hasData && (
                        <div className="space-y-0.5">
                          <div className={`text-xs font-semibold ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : isNegative ? 'text-red-600 dark:text-red-400' : 'text-slate-600 dark:text-slate-300'}`}>
                            {isPositive ? '+' : isNegative ? '-' : ''}{formatMoney(net)}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400">
                            {data.items.length} {data.items.length === 1 ? 'item' : 'items'}
                          </div>
                        </div>
                      )}
                    </button>
                  )
                })}

                <div className={`h-20 rounded-xl p-2 flex flex-col justify-center ${week.net > 0 ? 'bg-emerald-500/10 border border-emerald-500/20' : week.net < 0 ? 'bg-red-500/10 border border-red-500/20' : 'bg-slate-50 dark:bg-slate-800/50 border border-transparent'}`}>
                  {week.count > 0 ? (
                    <>
                      <div className={`text-xs font-semibold ${week.net > 0 ? 'text-emerald-600 dark:text-emerald-400' : week.net < 0 ? 'text-red-600 dark:text-red-400' : 'text-slate-500'}`}>
                        {week.net > 0 ? '+' : week.net < 0 ? '-' : ''}{formatMoney(week.net)}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{week.count} items</div>
                    </>
                  ) : (
                    <div className="text-xs text-slate-400 text-center">—</div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Selected Day Details */}
      {selectedDay && selectedDayData && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-slate-800 dark:text-white">
                {monthName} {selectedDay}, {year}
              </h3>
              <div className="flex gap-4 mt-1 text-sm">
                <span className="text-emerald-600 dark:text-emerald-400">
                  Income: +{formatMoney(selectedDayData.income)}
                </span>
                <span className="text-red-600 dark:text-red-400">
                  Expenses: -{formatMoney(selectedDayData.expense)}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => openCreateModal(selectedDay)}
                className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                + Add
              </button>
              <button
                onClick={() => setSelectedDay(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="space-y-2">
            {selectedDayData.items.map((tx) => (
              <div
                key={tx._id}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 group"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      tx.type === 'income' ? 'bg-emerald-500/15' : 'bg-red-500/15'
                    }`}
                  >
                    {tx.type === 'income' ? (
                      <ArrowUpRight size={16} className="text-emerald-500" />
                    ) : (
                      <ArrowDownRight size={16} className="text-red-500" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-slate-800 dark:text-white text-sm">{tx.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {tx.category}
                      {tx.note ? ` · ${tx.note}` : ''}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <p
                    className={`font-semibold text-sm ${
                      tx.type === 'income' ? 'text-emerald-500' : 'text-red-500'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '-'}
                    {formatMoney(tx.amount)}
                  </p>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEditModal(tx)}
                      className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 hover:text-blue-500"
                      title="Edit"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => handleDelete(tx._id)}
                      className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 hover:text-red-500"
                      title="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Monthly Report */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <h3 className="font-semibold text-slate-800 dark:text-white mb-4">Waste by Reason (This Month)</h3>
          {Object.keys(categoryReport.expenseMap).length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">No expenses recorded</p>
          ) : (
            <div className="space-y-3">
              {Object.entries(categoryReport.expenseMap)
                .sort((a, b) => b[1] - a[1])
                .map(([cat, amount]) => (
                  <div key={cat} className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-300">{cat}</span>
                    <span className="font-medium text-red-600 dark:text-red-400">-{formatMoney(amount)}</span>
                  </div>
                ))}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                <span className="font-medium text-slate-800 dark:text-white">Total Waste</span>
                <span className="font-bold text-red-600 dark:text-red-400">-{formatMoney(monthlyExpense)}</span>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <h3 className="font-semibold text-slate-800 dark:text-white mb-4">Income by Reason (This Month)</h3>
          {Object.keys(categoryReport.incomeMap).length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">No income recorded</p>
          ) : (
            <div className="space-y-3">
              {Object.entries(categoryReport.incomeMap)
                .sort((a, b) => b[1] - a[1])
                .map(([cat, amount]) => (
                  <div key={cat} className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-300">{cat}</span>
                    <span className="font-medium text-emerald-600 dark:text-emerald-400">+{formatMoney(amount)}</span>
                  </div>
                ))}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                <span className="font-medium text-slate-800 dark:text-white">Total Income</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">+{formatMoney(monthlyIncome)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* ===== BEAUTIFUL YEARLY REPORT ===== */}
<div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
  {/* Header */}
  <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-5">
    <h2 className="text-xl font-bold text-white">Yearly Report {year}</h2>
    <p className="text-emerald-100 text-sm mt-1">Complete overview of your money this year</p>
  </div>

  <div className="p-6 space-y-6">
    {/* Main Numbers */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* Total Made */}
      <div className="relative overflow-hidden rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 p-5">
        <div className="absolute right-3 top-3 text-emerald-200 dark:text-emerald-800">
          <svg width="40" height="40" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </div>
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">Total Made</p>
        <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
          +{formatMoney(
            transactions
              .filter((t) => new Date(t.date).getFullYear() === year && t.type === 'income')
              .reduce((sum, t) => sum + t.amount, 0)
          )}
        </p>
        <p className="text-xs text-emerald-600/70 dark:text-emerald-500 mt-1">All income this year</p>
      </div>

      {/* Total Lost */}
      <div className="relative overflow-hidden rounded-2xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-5">
        <div className="absolute right-3 top-3 text-red-200 dark:text-red-800">
          <svg width="40" height="40" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
          </svg>
        </div>
        <p className="text-sm font-medium text-red-700 dark:text-red-400">Total Lost</p>
        <p className="text-3xl font-bold text-red-600 dark:text-red-400 mt-1">
          -{formatMoney(
            transactions
              .filter((t) => new Date(t.date).getFullYear() === year && t.type === 'expense')
              .reduce((sum, t) => sum + Math.abs(t.amount), 0)
          )}
        </p>
        <p className="text-xs text-red-600/70 dark:text-red-500 mt-1">All expenses this year</p>
      </div>

      {/* Net Result */}
      <div className="relative overflow-hidden rounded-2xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-5">
        <div className="absolute right-3 top-3 text-blue-200 dark:text-blue-800">
          <svg width="40" height="40" fill="currentColor" viewBox="0 0 24 24">
            <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/>
          </svg>
        </div>
        <p className="text-sm font-medium text-blue-700 dark:text-blue-400">Net Result</p>
        <p className={`text-3xl font-bold mt-1 ${
          (() => {
            const income = transactions
              .filter((t) => new Date(t.date).getFullYear() === year && t.type === 'income')
              .reduce((sum, t) => sum + t.amount, 0)
            const expense = transactions
              .filter((t) => new Date(t.date).getFullYear() === year && t.type === 'expense')
              .reduce((sum, t) => sum + Math.abs(t.amount), 0)
            return income - expense >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-red-600 dark:text-red-400'
          })()
        }`}>
          {(() => {
            const income = transactions
              .filter((t) => new Date(t.date).getFullYear() === year && t.type === 'income')
              .reduce((sum, t) => sum + t.amount, 0)
            const expense = transactions
              .filter((t) => new Date(t.date).getFullYear() === year && t.type === 'expense')
              .reduce((sum, t) => sum + Math.abs(t.amount), 0)
            const net = income - expense
            return (net >= 0 ? '+' : '-') + formatMoney(net)
          })()}
        </p>
        <p className="text-xs text-blue-600/70 dark:text-blue-500 mt-1">Income − Expenses</p>
      </div>
    </div>

    {/* Category Breakdown */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
      {/* Waste Categories */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-5">
        <h3 className="font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500"></span>
          Waste by Reason
        </h3>
        {(() => {
          const yearExpenses = {}
          transactions
            .filter((t) => new Date(t.date).getFullYear() === year && t.type === 'expense')
            .forEach((t) => {
              yearExpenses[t.category] = (yearExpenses[t.category] || 0) + Math.abs(t.amount)
            })

          const total = Object.values(yearExpenses).reduce((a, b) => a + b, 0)

          if (Object.keys(yearExpenses).length === 0) {
            return <p className="text-sm text-slate-500 dark:text-slate-400">No expenses this year</p>
          }

          return (
            <div className="space-y-3">
              {Object.entries(yearExpenses)
                .sort((a, b) => b[1] - a[1])
                .map(([cat, amount]) => {
                  const percent = total > 0 ? Math.round((amount / total) * 100) : 0
                  return (
                    <div key={cat}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-slate-600 dark:text-slate-300">{cat}</span>
                        <span className="font-medium text-red-600 dark:text-red-400">
                          -{formatMoney(amount)} ({percent}%)
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-red-500 rounded-full"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
            </div>
          )
        })()}
      </div>

      {/* Income Categories */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-5">
        <h3 className="font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          Income by Reason
        </h3>
        {(() => {
          const yearIncome = {}
          transactions
            .filter((t) => new Date(t.date).getFullYear() === year && t.type === 'income')
            .forEach((t) => {
              yearIncome[t.category] = (yearIncome[t.category] || 0) + t.amount
            })

          const total = Object.values(yearIncome).reduce((a, b) => a + b, 0)

          if (Object.keys(yearIncome).length === 0) {
            return <p className="text-sm text-slate-500 dark:text-slate-400">No income this year</p>
          }

          return (
            <div className="space-y-3">
              {Object.entries(yearIncome)
                .sort((a, b) => b[1] - a[1])
                .map(([cat, amount]) => {
                  const percent = total > 0 ? Math.round((amount / total) * 100) : 0
                  return (
                    <div key={cat}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-slate-600 dark:text-slate-300">{cat}</span>
                        <span className="font-medium text-emerald-600 dark:text-emerald-400">
                          +{formatMoney(amount)} ({percent}%)
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
            </div>
          )
        })()}
      </div>
    </div>
  </div>
</div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => { setShowModal(false); resetForm() }} />
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
                {editingId ? 'Edit Transaction' : 'Add Transaction'}
              </h2>
              <button onClick={() => { setShowModal(false); resetForm() }} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => handleChange({ target: { name: 'type', value: 'expense' } })}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition ${form.type === 'expense' ? 'bg-red-500 text-white' : 'text-slate-600 dark:text-slate-300'}`}
                >
                  Waste (Expense)
                </button>
                <button
                  type="button"
                  onClick={() => handleChange({ target: { name: 'type', value: 'income' } })}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition ${form.type === 'income' ? 'bg-emerald-500 text-white' : 'text-slate-600 dark:text-slate-300'}`}
                >
                  Income
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Reason / Category
                </label>
                <div className="flex flex-wrap gap-2">
                  {(form.type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setForm({ ...form, category: cat })}
                      className={`px-3 py-1.5 text-sm rounded-lg border transition ${
                        form.category === cat
                          ? form.type === 'expense'
                            ? 'bg-red-500/15 border-red-500 text-red-600 dark:text-red-400'
                            : 'bg-emerald-500/15 border-emerald-500 text-emerald-600 dark:text-emerald-400'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Title</label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Groceries, Salary, Trading profit"
                  required
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Amount</label>
                  <input
                    type="number"
                    name="amount"
                    value={form.amount}
                    onChange={handleChange}
                    placeholder="0"
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Date</label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Note (optional)</label>
                <input
                  type="text"
                  name="note"
                  value={form.note}
                  onChange={handleChange}
                  placeholder="Extra details..."
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => { setShowModal(false); resetForm() }}
                  className="flex-1 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium">
                  {editingId ? 'Update' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}