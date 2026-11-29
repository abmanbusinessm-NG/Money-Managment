import { useState } from 'react'
import { Plus, Wallet, CreditCard, Building2, Smartphone, PiggyBank, X } from 'lucide-react'

// Temporary mock data
const initialAccounts = [
  {
    id: 1,
    name: 'Main Checking',
    type: 'bank',
    balance: 8450,
    currency: 'USD',
    color: '#10b981',
  },
  {
    id: 2,
    name: 'Savings Account',
    type: 'savings',
    balance: 6200,
    currency: 'USD',
    color: '#3b82f6',
  },
  {
    id: 3,
    name: 'Cash Wallet',
    type: 'cash',
    balance: 380,
    currency: 'USD',
    color: '#f59e0b',
  },
  {
    id: 4,
    name: 'Mobile Money',
    type: 'mobile_money',
    balance: 1250,
    currency: 'USD',
    color: '#8b5cf6',
  },
  {
    id: 5,
    name: 'Credit Card',
    type: 'credit',
    balance: -1850,
    currency: 'USD',
    color: '#ef4444',
  },
]

const typeIcons = {
  bank: Building2,
  savings: PiggyBank,
  cash: Wallet,
  mobile_money: Smartphone,
  credit: CreditCard,
}

const typeLabels = {
  bank: 'Bank Account',
  savings: 'Savings',
  cash: 'Cash',
  mobile_money: 'Mobile Money',
  credit: 'Credit Card',
}

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export default function Accounts() {
  const [accounts, setAccounts] = useState(initialAccounts)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({
    name: '',
    type: 'bank',
    balance: '',
  })

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0)
  const assets = accounts.filter((a) => a.balance >= 0).reduce((sum, a) => sum + a.balance, 0)
  const liabilities = accounts.filter((a) => a.balance < 0).reduce((sum, a) => sum + Math.abs(a.balance), 0)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name) return

    const newAccount = {
      id: Date.now(),
      name: form.name,
      type: form.type,
      balance: Number(form.balance) || 0,
      currency: 'USD',
      color: ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ef4444', '#14b8a6'][accounts.length % 6],
    }

    setAccounts([...accounts, newAccount])
    setForm({ name: '', type: 'bank', balance: '' })
    setShowModal(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Accounts</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage your money accounts
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <Plus size={18} />
          Add Account
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Net Worth</p>
          <p className={`text-2xl font-bold ${totalBalance >= 0 ? 'text-slate-800 dark:text-white' : 'text-red-600 dark:text-red-400'}`}>
            {formatMoney(totalBalance)}
          </p>
          <p className="text-xs text-slate-400 mt-1">All accounts</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Total Assets</p>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {formatMoney(assets)}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Total Liabilities</p>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400">
            {formatMoney(liabilities)}
          </p>
        </div>
      </div>

      {/* Accounts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {accounts.map((account) => {
          const Icon = typeIcons[account.type] || Wallet
          const isNegative = account.balance < 0

          return (
            <div
              key={account.id}
              className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 hover:border-emerald-500/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: account.color + '20' }}
                  >
                    <Icon size={20} style={{ color: account.color }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-white">{account.name}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {typeLabels[account.type]}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Balance</p>
                <p className={`text-xl font-bold ${isNegative ? 'text-red-600 dark:text-red-400' : 'text-slate-800 dark:text-white'}`}>
                  {formatMoney(account.balance)}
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
            onClick={() => setShowModal(true)}
            className="mt-4 text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
          >
            Add your first account
          </button>
        </div>
      )}

      {/* ===== Add Account Modal ===== */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowModal(false)} />

          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Add Account</h2>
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
                  Account Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Main Checking"
                  required
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                             bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                             focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Account Type
                </label>
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                             bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                             focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="bank">Bank Account</option>
                  <option value="savings">Savings</option>
                  <option value="cash">Cash</option>
                  <option value="mobile_money">Mobile Money</option>
                  <option value="credit">Credit Card</option>
                </select>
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
                <p className="text-xs text-slate-400 mt-1">
                  Use negative number for credit cards / debts
                </p>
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
                  Add Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}