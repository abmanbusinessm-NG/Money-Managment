import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import PrivateRoute from './components/PrivateRoute'

// Auth
import Login from './pages/Login'
import Register from './pages/Register'

// Personal Finance
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Accounts from './pages/Accounts'
import Budgets from './pages/Budgets'
import Goals from './pages/Goals'
import Debts from './pages/Debts'
import Reports from './pages/Reports'
import AddTransaction from './pages/AddTransaction'

// Trading Management
import TradingDashboard from './pages/TradingDashboard'
import PropFirmAccounts from './pages/PropFirmAccounts'
import Payouts from './pages/Payouts'
import TradingExpenses from './pages/TradingExpenses'
import TradingPerformance from './pages/TradingPerformance'
import TradingCalendar from './pages/TradingCalendar'
import CapitalAllocation from './pages/CapitalAllocation'

// Settings
import Settings from './pages/Settings'

function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected */}
      <Route element={<PrivateRoute />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Personal Finance */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/budgets" element={<Budgets />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/debts" element={<Debts />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/add-transaction" element={<AddTransaction />} />

          {/* Trading Management */}
          <Route path="/trading-dashboard" element={<TradingDashboard />} />
          <Route path="/prop-firm-accounts" element={<PropFirmAccounts />} />
          <Route path="/payouts" element={<Payouts />} />
          <Route path="/trading-expenses" element={<TradingExpenses />} />
          <Route path="/trading-performance" element={<TradingPerformance />} />
          <Route path="/trading-calendar" element={<TradingCalendar />} />
          <Route path="/capital-allocation" element={<CapitalAllocation />} />

          {/* Settings */}
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App
