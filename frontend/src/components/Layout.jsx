import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  Target,
  PiggyBank,
  Scale,
  BarChart3,
  LineChart,
  Building2,
  Banknote,
  Receipt,
  TrendingUp,
  Calendar,
  PieChart,
  Settings,
  Plus,
  LogOut,
  Sun,
  Moon,
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const personalFinance = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { to: '/accounts', label: 'Accounts', icon: Wallet },
  { to: '/budgets', label: 'Budgets', icon: Target },
  { to: '/goals', label: 'Savings Goals', icon: PiggyBank },
  { to: '/debts', label: 'Debts & Loans', icon: Scale },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
]

const tradingManagement = [
  { to: '/trading-dashboard', label: 'Trading Dashboard', icon: LineChart },
  { to: '/prop-firm-accounts', label: 'Prop Firm Accounts', icon: Building2 },
  { to: '/payouts', label: 'Payouts', icon: Banknote },
  { to: '/trading-expenses', label: 'Trading Expenses', icon: Receipt },
  { to: '/trading-performance', label: 'Trading Performance', icon: TrendingUp },
  { to: '/trading-calendar', label: 'Trading Calendar', icon: Calendar },
  { to: '/capital-allocation', label: 'Capital Allocation', icon: PieChart },
]

export default function Layout() {
  const navigate = useNavigate()
  const { darkMode, toggleDarkMode } = useTheme()

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors">
      {/* ===== Desktop Sidebar ===== */}
      <aside className="hidden md:flex md:w-64 flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 fixed h-full z-20 transition-colors">
        {/* Logo */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-800 dark:text-white leading-tight">MoneyFlow</h1>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3">
          {/* PERSONAL FINANCE */}
          <p className="px-3 mb-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            Personal Finance
          </p>
          <div className="space-y-0.5 mb-6">
            {personalFinance.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`
                }
              >
                <Icon size={17} />
                {label}
              </NavLink>
            ))}
          </div>

          {/* TRADING MANAGEMENT */}
          <p className="px-3 mb-2 text-[11px] font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase">
            Trading Management
          </p>
          <div className="space-y-0.5 mb-6">
            {tradingManagement.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`
                }
              >
                <Icon size={17} />
                {label}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Settings + Dark Mode + Logout */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800 space-y-0.5">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
              }`
            }
          >
            <Settings size={17} />
            Settings
          </NavLink>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-colors"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </aside>

      {/* ===== Main Content ===== */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        {/* Mobile top bar */}
        <header className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between sticky top-0 z-10 transition-colors">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-emerald-600 rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-xs">M</span>
            </div>
            <h1 className="text-base font-bold text-slate-800 dark:text-white">MoneyFlow</h1>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggleDarkMode} className="text-slate-500 dark:text-slate-400">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={handleLogout} className="text-slate-500 dark:text-slate-400">
              <LogOut size={20} />
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 pb-24 md:pb-6">
          <Outlet />
        </main>
      </div>

      {/* ===== Mobile Bottom Navigation ===== */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex justify-around py-2 z-20 transition-colors">
        {[
          personalFinance[0],
          personalFinance[1],
          personalFinance[2],
          tradingManagement[0],
          { to: '/settings', label: 'Settings', icon: Settings },
        ].map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-1 py-1 text-[10px] ${
                isActive
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`
            }
          >
            <Icon size={18} />
            <span className="truncate max-w-[60px]">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* ===== Floating + Add Transaction Button ===== */}
      <button
        onClick={() => navigate('/add-transaction')}
        className="fixed bottom-20 right-4 md:bottom-8 md:right-8 z-30
                   w-14 h-14 bg-emerald-600 hover:bg-emerald-700
                   text-white rounded-full shadow-lg flex items-center justify-center
                   transition-transform hover:scale-105 active:scale-95"
        aria-label="Add Transaction"
      >
        <Plus size={28} strokeWidth={2.5} />
      </button>
    </div>
  )
}