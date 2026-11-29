import { useState } from 'react'
import { Plus, Building2, TrendingUp, TrendingDown, X, Wallet } from 'lucide-react'

// Temporary mock data
const initialAccounts = [
  {
    id: 1,
    name: 'FTMO 100k',
    firm: 'FTMO',
    accountSize: 100000,
    balance: 104280,
    status: 'Funded',
    phase: 'Funded',
    openPnL: 2180,
    totalPayouts: 8500,
    startDate: '2026-08-15',
  },
  {
    id: 2,
    name: 'The5ers High Stake',
    firm: 'The5ers',
    accountSize: 50000,
    balance: 52800,
    status: 'Funded',
    phase: 'Funded',
    openPnL: -840,
    totalPayouts: 3200,
    startDate: '2026-09-01',
  },
  {
    id: 3,
    name: 'FundingPips 50k',
    firm: 'FundingPips',
    accountSize: 50000,
    balance: 51200,
    status: 'Challenge',
    phase: 'Phase 1',
    openPnL: 640,
    totalPayouts: 0,
    startDate: '2026-11-10',
  },
  {
    id: 4,
    name: 'FundedNext Stellar',
    firm: 'FundedNext',
    accountSize: 200000,
    balance: 198500,
    status: 'Funded',
    phase: 'Funded',
    openPnL: -1500,
    totalPayouts: 12400,
    startDate: '2026-06-20',
  },
]

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export default function PropFirmAccounts() {
  const [accounts, setAccounts] = useState(initialAccounts)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({
    name: '',
    firm: '',
    accountSize: '',
    balance: '',
    status: 'Challenge',
    phase: 'Phase 1',
  })

  const totalCapital = accounts.reduce((sum, a) => sum + a.balance, 0)
  const totalOpenPnL = accounts.reduce((sum, a) => sum + a.openPnL, 0)
  const totalPayouts = accounts.reduce((sum, a) => sum + a.totalPayouts, 0)
  const fundedCount = accounts.filter((a) => a.status === 'Funded').length

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.firm || !form.accountSize) return

    const newAccount = {
      id: Date.now(),
      name: form.name,
      firm: form.firm,
      accountSize: Number(form.accountSize),
      balance: Number(form.balance) || Number(form.accountSize),
      status: form.status,
      phase: form.phase,
      openPnL: 0,
      totalPayouts: 0,
      startDate: new Date().toISOString().split('T')[0],
    }

    setAccounts([...accounts, newAccount])
    setForm({
      name: '',
      firm: '',
      accountSize: '',
      balance: '',
      status: 'Challenge',
      phase: 'Phase 1',
    })
    setShowModal(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Prop Firm Accounts</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Track your prop firm capital and performance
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
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
              <Wallet size={18} className="text-emerald-600 dark:text-emerald-400" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Total Capital</span>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatMoney(totalCapital)}</p>
          <p className="text-xs text-slate-400 mt-1">Across {accounts.length} accounts</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${totalOpenPnL >= 0 ? 'bg-emerald-50 dark:bg-emerald-900/30' : 'bg-red-50 dark:bg-red-900/30'}`}>
              {totalOpenPnL >= 0 ? (
                <TrendingUp size={18} className="text-emerald-600 dark:text-emerald-400" />
              ) : (
                <TrendingDown size={18} className="text-red-600 dark:text-red-400" />
              )}
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Open P&L</span>
          </div>
          <p className={`text-2xl font-bold ${totalOpenPnL >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
            {totalOpenPnL >= 0 ? '+' : ''}{formatMoney(totalOpenPnL)}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
              <TrendingUp size={18} className="text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Total Payouts</span>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatMoney(totalPayouts)}</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-violet-50 dark:bg-violet-900/30 flex items-center justify-center">
              <Building2 size={18} className="text-violet-600 dark:text-violet-400" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Funded Accounts</span>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">
            {fundedCount} <span className="text-base font-normal text-slate-400">/ {accounts.length}</span>
          </p>
        </div>
      </div>

      {/* Accounts List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {accounts.map((account) => (
          <div
            key={account.id}
            className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-slate-800 dark:text-white text-lg">{account.name}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{account.firm}</p>
              </div>
              <span
                className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  account.status === 'Funded'
                    ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                    : account.status === 'Challenge'
                    ? 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {account.status}
              </span>
            </div>

            {/* Main Balance */}
            <div className="mb-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Current Balance</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">
                {formatMoney(account.balance)}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                Account size: {formatMoney(account.accountSize)}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Open P&L</p>
                <p className={`font-semibold text-sm ${account.openPnL >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                  {account.openPnL >= 0 ? '+' : ''}{formatMoney(account.openPnL)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Total Payouts</p>
                <p className="font-semibold text-sm text-slate-800 dark:text-white">
                  {formatMoney(account.totalPayouts)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Phase</p>
                <p className="font-semibold text-sm text-slate-800 dark:text-white">
                  {account.phase}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {accounts.length === 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-12 text-center">
          <Building2 size={40} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
          <p className="text-slate-500 dark:text-slate-400">No prop firm accounts yet</p>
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

          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Add Prop Firm Account</h2>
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
                  placeholder="e.g. FTMO 100k"
                  required
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                             bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                             focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Prop Firm
                </label>
                <input
                  type="text"
                  name="firm"
                  value={form.firm}
                  onChange={handleChange}
                  placeholder="e.g. FTMO, The5ers, FundingPips"
                  required
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                             bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                             focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Account Size
                  </label>
                  <input
                    type="number"
                    name="accountSize"
                    value={form.accountSize}
                    onChange={handleChange}
                    placeholder="100000"
                    required
                    min="1"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                               bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                               focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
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
                    placeholder="Same as size"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                               bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                               focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Status
                  </label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                               bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                               focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Challenge">Challenge</option>
                    <option value="Funded">Funded</option>
                    <option value="Failed">Failed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Phase
                  </label>
                  <select
                    name="phase"
                    value={form.phase}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 
                               bg-white dark:bg-slate-800 text-slate-800 dark:text-white
                               focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Phase 1">Phase 1</option>
                    <option value="Phase 2">Phase 2</option>
                    <option value="Funded">Funded</option>
                  </select>
                </div>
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