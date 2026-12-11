import { useState, useEffect } from 'react'
import { Plus, Wallet, Building2, Smartphone, PiggyBank, X, Pencil, Trash2 } from 'lucide-react'

const STORAGE_KEY = 'moneyflow_accounts'

const ACCOUNT_TYPES = [
  { value: 'savings', label: 'Savings', icon: PiggyBank, color: '#3b82f6' },
  { value: 'mobile', label: 'Mobile Banking', icon: Smartphone, color: '#8b5cf6' },
  { value: 'bank', label: 'Bank Account', icon: Building2, color: '#10b981' },
  { value: 'other', label: 'Other', icon: Wallet, color: '#64748b' },
]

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
function loadAccounts() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function saveAccounts(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

export default function Accounts() {
  const [accounts, setAccounts] = useState(loadAccounts)
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [hideAmounts, setHideAmounts] = useState(getHideAmounts())

const toggleHide = () => {
  const next = !hideAmounts
  setHideAmounts(next)
  saveHideAmounts(next)
}

  const [form, setForm] = useState({
    name: '',
    type: 'savings',
    balance: '',
  })

  // Persist the hydrated account list and every subsequent change.
  useEffect(() => {
    saveAccounts(accounts)
  }, [accounts])

  const totalBalance = accounts.reduce((sum, a) => sum + (Number(a.balance) || 0), 0)

  const resetForm = () => {
    setForm({ name: '', type: 'savings', balance: '' })
    setEditingId(null)
  }

  const openCreate = () => {
    resetForm()
    setShowModal(true)
  }

  const openEdit = (account) => {
    setEditingId(account.id)
    setForm({
      name: account.name || '',
      type: account.type || 'savings',
      balance: account.balance?.toString() || '',
    })
    setShowModal(true)
  }

  const handleDelete = (id) => {
    setAccounts((prev) => prev.filter((a) => a.id !== id))
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return

    const typeInfo = ACCOUNT_TYPES.find((t) => t.value === form.type) || ACCOUNT_TYPES[0]

    const payload = {
      name: form.name.trim(),
      type: form.type,
      balance: Number(form.balance) || 0,
      color: typeInfo.color,
    }

    if (editingId) {
      setAccounts((prev) =>
        prev.map((a) => (a.id === editingId ? { ...a, ...payload } : a))
      )
    } else {
      setAccounts((prev) => [{ id: Date.now(), ...payload }, ...prev])
    }

    setShowModal(false)
    resetForm()
  }

  const getTypeInfo = (type) => {
    return ACCOUNT_TYPES.find((t) => t.value === type) || ACCOUNT_TYPES[3]
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Accounts</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Savings, Mobile Banking & other accounts · Saved on this device
          </p>
        </div>
        <button
  onClick={toggleHide}
  className="px-3 py-1.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
>
  {hideAmounts ? 'Show amounts' : 'Hide amounts'}
</button>
      </div>

      {/* Total Balance */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Total Balance</p>
        <p className="text-3xl font-bold text-slate-800 dark:text-white">{formatMoney(totalBalance, hideAmounts)}</p>
        <p className="text-xs text-slate-400 mt-1">{accounts.length} account{accounts.length !== 1 ? 's' : ''}</p>
      </div>

      {/* Accounts List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {accounts.map((account) => {
          const typeInfo = getTypeInfo(account.type)
          const Icon = typeInfo.icon

          return (
            <div
              key={account.id}
              className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: (account.color || typeInfo.color) + '20' }}
                  >
                    <Icon size={20} style={{ color: account.color || typeInfo.color }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-white">{account.name}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{typeInfo.label}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openEdit(account)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-blue-500"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => handleDelete(account.id)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-red-500"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Balance</p>
                <p className="text-xl font-bold text-slate-800 dark:text-white">
                  {formatMoney(account.balance, hideAmounts)}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Empty state */}
      {accounts.length === 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-12 text-center">
          <Wallet size={40} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
          <p className="text-slate-500 dark:text-slate-400">No accounts yet</p>
          <button
            onClick={openCreate}
            className="mt-4 text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
          >
            Add your first account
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
                {editingId ? 'Edit Account' : 'Add Account'}
              </h2>
              <button onClick={() => { setShowModal(false); resetForm() }} className="text-slate-400">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Account Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. CBE Savings, Telebirr, Awash Bank"
                  required
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                             bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                             focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Account Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {ACCOUNT_TYPES.map((type) => {
                    const Icon = type.icon
                    return (
                      <button
                        key={type.value}
                        type="button"
                        onClick={() => setForm({ ...form, type: type.value })}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-sm transition ${
                          form.type === type.value
                            ? 'bg-emerald-500/15 border-emerald-500 text-emerald-600 dark:text-emerald-400'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <Icon size={16} />
                        {type.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Current Balance
                </label>
                <input
                  type="number"
                  name="balance"
                  value={form.balance}
                  onChange={handleChange}
                  placeholder="0"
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
                             text-slate-600 dark:text-slate-300 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium"
                >
                  {editingId ? 'Update' : 'Add Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}