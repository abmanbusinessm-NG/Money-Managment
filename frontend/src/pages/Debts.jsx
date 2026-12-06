import { useState, useEffect } from 'react'
import { Plus, CreditCard, HandCoins, X, Pencil, Trash2, AlertCircle } from 'lucide-react'

const DEBTS_KEY = 'moneyflow_debts'
const LENT_KEY = 'moneyflow_lent'

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Math.abs(value || 0))
}

function load(key) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function save(key, list) {
  localStorage.setItem(key, JSON.stringify(list))
}

export default function Debts() {
  const [debts, setDebts] = useState([])
  const [lent, setLent] = useState([])
  const [loaded, setLoaded] = useState(false)

  const [showDebtModal, setShowDebtModal] = useState(false)
  const [showLentModal, setShowLentModal] = useState(false)
  const [editingDebtId, setEditingDebtId] = useState(null)
  const [editingLentId, setEditingLentId] = useState(null)

  const [debtForm, setDebtForm] = useState({
    name: '',
    type: 'loan',
    totalAmount: '',
    remaining: '',
    monthlyPayment: '',
    dueDate: '',
  })

  const [lentForm, setLentForm] = useState({
    personName: '',
    amount: '',
    remaining: '',
    note: '',
    date: '',
  })

  useEffect(() => {
    setDebts(load(DEBTS_KEY))
    setLent(load(LENT_KEY))
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    save(DEBTS_KEY, debts)
  }, [debts, loaded])

  useEffect(() => {
    if (!loaded) return
    save(LENT_KEY, lent)
  }, [lent, loaded])

  const totalDebt = debts.reduce((sum, d) => sum + (Number(d.remaining) || 0), 0)
  const totalLent = lent.reduce((sum, l) => sum + (Number(l.remaining) || 0), 0)
  const totalMonthly = debts.reduce((sum, d) => sum + (Number(d.monthlyPayment) || 0), 0)

  // ===== DEBT handlers =====
  const resetDebtForm = () => {
    setDebtForm({ name: '', type: 'loan', totalAmount: '', remaining: '', monthlyPayment: '', dueDate: '' })
    setEditingDebtId(null)
  }

  const openEditDebt = (debt) => {
    setEditingDebtId(debt.id)
    setDebtForm({
      name: debt.name || '',
      type: debt.type || 'loan',
      totalAmount: debt.totalAmount?.toString() || '',
      remaining: debt.remaining?.toString() || '',
      monthlyPayment: debt.monthlyPayment?.toString() || '',
      dueDate: debt.dueDate || '',
    })
    setShowDebtModal(true)
  }

  const handleDebtSubmit = (e) => {
    e.preventDefault()
    if (!debtForm.name.trim()) return

    const payload = {
      name: debtForm.name.trim(),
      type: debtForm.type,
      totalAmount: Number(debtForm.totalAmount) || 0,
      remaining: Number(debtForm.remaining) || Number(debtForm.totalAmount) || 0,
      monthlyPayment: Number(debtForm.monthlyPayment) || 0,
      dueDate: debtForm.dueDate || null,
    }

    if (editingDebtId) {
      setDebts((prev) => prev.map((d) => (d.id === editingDebtId ? { ...d, ...payload } : d)))
    } else {
      setDebts((prev) => [{ id: Date.now(), ...payload }, ...prev])
    }
    setShowDebtModal(false)
    resetDebtForm()
  }

  // ===== LENT handlers =====
  const resetLentForm = () => {
    setLentForm({ personName: '', amount: '', remaining: '', note: '', date: '' })
    setEditingLentId(null)
  }

  const openEditLent = (item) => {
    setEditingLentId(item.id)
    setLentForm({
      personName: item.personName || '',
      amount: item.amount?.toString() || '',
      remaining: item.remaining?.toString() || '',
      note: item.note || '',
      date: item.date || '',
    })
    setShowLentModal(true)
  }

  const handleLentSubmit = (e) => {
    e.preventDefault()
    if (!lentForm.personName.trim()) return

    const payload = {
      personName: lentForm.personName.trim(),
      amount: Number(lentForm.amount) || 0,
      remaining: Number(lentForm.remaining) || Number(lentForm.amount) || 0,
      note: lentForm.note || '',
      date: lentForm.date || null,
    }

    if (editingLentId) {
      setLent((prev) => prev.map((l) => (l.id === editingLentId ? { ...l, ...payload } : l)))
    } else {
      setLent((prev) => [{ id: Date.now(), ...payload }, ...prev])
    }
    setShowLentModal(false)
    resetLentForm()
  }

  const getProgress = (remaining, total) => {
    if (!total || total === 0) return 0
    return Math.min(Math.round(((total - remaining) / total) * 100), 100)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Debts & Loans</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            What you owe + money you lent · Saved on this device
          </p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">I Owe</p>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400">{formatMoney(totalDebt)}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">People Owe Me</p>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{formatMoney(totalLent)}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Monthly Payments</p>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatMoney(totalMonthly)}</p>
        </div>
      </div>

      {/* ========== SECTION 1: What I Owe ========== */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-white flex items-center gap-2">
            <CreditCard size={18} className="text-red-500" />
            What I Owe
          </h2>
          <button
            onClick={() => { resetDebtForm(); setShowDebtModal(true) }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg"
          >
            <Plus size={16} />
            Add Debt
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {debts.map((debt) => {
            const progress = getProgress(debt.remaining, debt.totalAmount)
            return (
              <div key={debt.id} className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-white">{debt.name}</h3>
                    <p className="text-xs text-slate-500 capitalize">{debt.type}{debt.dueDate ? ` · Due ${debt.dueDate}` : ''}</p>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => openEditDebt(debt)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-blue-500">
                      <Pencil size={15} />
                    </button>
                    <button onClick={() => setDebts((p) => p.filter((d) => d.id !== debt.id))} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-red-500">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                <div className="mb-2">
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span>{progress}% paid</span>
                    <span>{formatMoney(debt.remaining)} left</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 rounded-full" style={{ width: `${progress}%` }} />
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Total: {formatMoney(debt.totalAmount)}</span>
                  {debt.monthlyPayment > 0 && <span className="font-medium">{formatMoney(debt.monthlyPayment)}/mo</span>}
                </div>
              </div>
            )
          })}
        </div>

        {debts.length === 0 && loaded && (
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 p-8 text-center text-slate-500">
            No debts yet
          </div>
        )}
      </div>

      {/* ========== SECTION 2: Money I Lent ========== */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-white flex items-center gap-2">
            <HandCoins size={18} className="text-emerald-500" />
            Money I Lent (People who owe me)
          </h2>
          <button
            onClick={() => { resetLentForm(); setShowLentModal(true) }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg"
          >
            <Plus size={16} />
            Add Person
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lent.map((item) => {
            const progress = getProgress(item.remaining, item.amount)
            return (
              <div key={item.id} className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-white">{item.personName}</h3>
                    <p className="text-xs text-slate-500">
                      {item.note || 'Money lent'}
                      {item.date ? ` · ${item.date}` : ''}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => openEditLent(item)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-blue-500">
                      <Pencil size={15} />
                    </button>
                    <button onClick={() => setLent((p) => p.filter((l) => l.id !== item.id))} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-red-500">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                <div className="mb-2">
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span>{progress}% returned</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-medium">{formatMoney(item.remaining)} left</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${progress}%` }} />
                  </div>
                </div>
                <div className="text-sm text-slate-500">
                  Original: {formatMoney(item.amount)}
                </div>
              </div>
            )
          })}
        </div>

        {lent.length === 0 && loaded && (
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 p-8 text-center text-slate-500">
            No one owes you money yet
          </div>
        )}
      </div>

      {/* ===== Debt Modal ===== */}
      {showDebtModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => { setShowDebtModal(false); resetDebtForm() }} />
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-slate-800 dark:text-white">{editingDebtId ? 'Edit Debt' : 'Add Debt'}</h2>
              <button onClick={() => { setShowDebtModal(false); resetDebtForm() }} className="text-slate-400"><X size={20} /></button>
            </div>
            <form onSubmit={handleDebtSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Name</label>
                <input type="text" name="name" value={debtForm.name} onChange={(e) => setDebtForm({ ...debtForm, name: e.target.value })}
                  placeholder="e.g. Car loan, Bank loan" required
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Total Amount</label>
                  <input type="number" value={debtForm.totalAmount} onChange={(e) => setDebtForm({ ...debtForm, totalAmount: e.target.value })}
                    placeholder="5000" min="0"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Remaining</label>
                  <input type="number" value={debtForm.remaining} onChange={(e) => setDebtForm({ ...debtForm, remaining: e.target.value })}
                    placeholder="3000" min="0"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Monthly Payment</label>
                  <input type="number" value={debtForm.monthlyPayment} onChange={(e) => setDebtForm({ ...debtForm, monthlyPayment: e.target.value })}
                    placeholder="200" min="0"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Due Date</label>
                  <input type="date" value={debtForm.dueDate} onChange={(e) => setDebtForm({ ...debtForm, dueDate: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => { setShowDebtModal(false); resetDebtForm() }} className="flex-1 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium">{editingDebtId ? 'Update' : 'Add'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===== Lent Modal ===== */}
      {showLentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => { setShowLentModal(false); resetLentForm() }} />
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-slate-800 dark:text-white">{editingLentId ? 'Edit' : 'Add Person I Lent To'}</h2>
              <button onClick={() => { setShowLentModal(false); resetLentForm() }} className="text-slate-400"><X size={20} /></button>
            </div>
            <form onSubmit={handleLentSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Person Name</label>
                <input type="text" value={lentForm.personName} onChange={(e) => setLentForm({ ...lentForm, personName: e.target.value })}
                  placeholder="e.g. Ahmed, Sara, John" required
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Amount Lent</label>
                  <input type="number" value={lentForm.amount} onChange={(e) => setLentForm({ ...lentForm, amount: e.target.value })}
                    placeholder="1000" min="0"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Still Remaining</label>
                  <input type="number" value={lentForm.remaining} onChange={(e) => setLentForm({ ...lentForm, remaining: e.target.value })}
                    placeholder="1000" min="0"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Note (optional)</label>
                <input type="text" value={lentForm.note} onChange={(e) => setLentForm({ ...lentForm, note: e.target.value })}
                  placeholder="e.g. For school fees"
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Date</label>
                <input type="date" value={lentForm.date} onChange={(e) => setLentForm({ ...lentForm, date: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => { setShowLentModal(false); resetLentForm() }} className="flex-1 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium">{editingLentId ? 'Update' : 'Add'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}