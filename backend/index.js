import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'

// Routes
import authRoutes from './routes/auth.js'
import accountRoutes from './routes/accounts.js'
import transactionRoutes from './routes/transactions.js'
import categoryRoutes from './routes/categories.js'
import budgetRoutes from './routes/budgets.js'
import goalRoutes from './routes/goals.js'
import debtRoutes from './routes/debts.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Connect Database
await connectDB()

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/accounts', accountRoutes)
app.use('/api/transactions', transactionRoutes)
app.use('/api/categories', categoryRoutes)
app.use('/api/budgets', budgetRoutes)
app.use('/api/goals', goalRoutes)
app.use('/api/debts', debtRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'MoneyFlow API is running' })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
