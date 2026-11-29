import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Banknote,
  Target,
  Building2,
} from 'lucide-react'

// Temporary mock data
const equityData = [
  { date: 'Oct 1', equity: 42000 },
  { date: 'Oct 8', equity: 43800 },
  { date: 'Oct 15', equity: 41500 },
  { date: 'Oct 22', equity: 45200 },
  { date: 'Oct 29', equity: 48100 },
  { date: 'Nov 5', equity: 46900 },
  { date: 'Nov 12', equity: 51200 },
  { date: 'Nov 19', equity: 49800 },
  { date: 'Nov 26', equity: 53400 },
]

const propAccounts = [
  {
    id: 1,
    name: 'FTMO 100k',
    firm: 'FTMO',
    balance: 104280,
    status: 'Funded',
    openPnL: 2180,
  },
  {
    id: 2,
    name: 'The5ers High Stake',
    firm: 'The5ers',
    balance: 52800,
    status: 'Funded',
    openPnL: -840,
  },
  {
    id: 3,
    name: 'FundingPips 50k',
    firm: 'FundingPips',
    balance: 51200,
    status: 'Challenge',
    openPnL: 640,
  },
]

const recentActivity = [
  { id: 1, type: 'Payout', account: 'FTMO 100k', amount: 4200, date: '2026-11-22' },
  { id: 2, type: 'Trade', account: 'The5ers', amount: -840, date: '2026-11-25' },
  { id: 3, type: 'Payout', account: 'FundingPips', amount: 1850, date: '2026-11-18' },
  { id: 4, type: 'Trade', account: 'FTMO 100k', amount: 1280, date: '2026-11-27' },
]

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export default function TradingDashboard() {
  const totalCapital = propAccounts.reduce((sum, a) => sum + a.balance, 0)
  const totalOpenPnL = propAccounts.reduce((sum, a) => sum + a.openPnL, 0)
  const monthlyPayouts = 6050
  const winRate = 58.4

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Trading Dashboard</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Overview of your trading capital & risk
        </p>
      </div>

      {/* ===== Summary Cards ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Total Prop Capital */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Prop Capital</span>
            <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
              <Wallet size={18} className="text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatMoney(totalCapital)}</p>
          <p className="text-xs text-slate-400 mt-1">Across {propAccounts.length} accounts</p>
        </div>

        {/* Open P&L */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Open P&L</span>
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${totalOpenPnL >= 0 ? 'bg-emerald-50 dark:bg-emerald-900/30' : 'bg-red-50 dark:bg-red-900/30'}`}>
              {totalOpenPnL >= 0 ? (
                <TrendingUp size={18} className="text-emerald-600 dark:text-emerald-400" />
              ) : (
                <TrendingDown size={18} className="text-red-600 dark:text-red-400" />
              )}
            </div>
          </div>
          <p className={`text-2xl font-bold ${totalOpenPnL >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
            {totalOpenPnL >= 0 ? '+' : ''}{formatMoney(totalOpenPnL)}
          </p>
          <p className="text-xs text-slate-400 mt-1">Unrealized</p>
        </div>

        {/* Monthly Payouts */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Monthly Payouts</span>
            <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
              <Banknote size={18} className="text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatMoney(monthlyPayouts)}</p>
          <p className="text-xs text-slate-400 mt-1">This month</p>
        </div>

        {/* Win Rate */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Win Rate</span>
            <div className="w-9 h-9 rounded-lg bg-violet-50 dark:bg-violet-900/30 flex items-center justify-center">
              <Target size={18} className="text-violet-600 dark:text-violet-400" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{winRate}%</p>
          <p className="text-xs text-slate-400 mt-1">Last 30 days</p>
        </div>
      </div>

      {/* ===== Equity Curve + Accounts ===== */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Equity Curve */}
        <div className="xl:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-800 dark:text-white">Equity Curve</h2>
            <span className="text-xs text-slate-400">Last 8 weeks</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={equityData}>
                <defs>
                  <linearGradient id="equityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#94a3b8' }} stroke="#475569" />
                <YAxis
                  tick={{ fontSize: 12, fill: '#94a3b8' }}
                  stroke="#475569"
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid #1e293b',
                    borderRadius: '8px',
                    color: '#f1f5f9',
                  }}
                  formatter={(value) => [formatMoney(value), 'Equity']}
                />
                <Area
                  type="monotone"
                  dataKey="equity"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  fill="url(#equityGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Prop Firm Accounts */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-800 dark:text-white">Prop Accounts</h2>
            <Building2 size={18} className="text-slate-400" />
          </div>

          <div className="space-y-3">
            {propAccounts.map((acc) => (
              <div
                key={acc.id}
                className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 hover:border-emerald-500/30 transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-slate-800 dark:text-white text-sm">{acc.name}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      acc.status === 'Funded'
                        ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                        : 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    {acc.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 dark:text-slate-400">{formatMoney(acc.balance)}</span>
                  <span className={acc.openPnL >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}>
                    {acc.openPnL >= 0 ? '+' : ''}{formatMoney(acc.openPnL)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== Recent Activity ===== */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
        <h2 className="font-semibold text-slate-800 dark:text-white mb-4">Recent Activity</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800">
                <th className="pb-3 font-medium">Type</th>
                <th className="pb-3 font-medium">Account</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.map((item) => (
                <tr key={item.id} className="border-b border-slate-50 dark:border-slate-800/50 last:border-0">
                  <td className="py-3">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        item.type === 'Payout'
                          ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                          : item.amount >= 0
                          ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                          : 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                      }`}
                    >
                      {item.type}
                    </span>
                  </td>
                  <td className="py-3 text-slate-700 dark:text-slate-300">{item.account}</td>
                  <td className="py-3 text-slate-500 dark:text-slate-400">{item.date}</td>
                  <td className={`py-3 text-right font-medium ${item.amount >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                    {item.amount >= 0 ? '+' : ''}{formatMoney(item.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}