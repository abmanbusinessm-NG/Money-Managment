import express from 'express'
import { protect } from '../middleware/auth.js'
// import Transaction from '../models/Transaction.js'

const router = express.Router()

router.use(protect)

// GET    /api/transactions   (support query: month, year, account, category, type)
// POST   /api/transactions
// PUT    /api/transactions/:id
// DELETE /api/transactions/:id

router.get('/', (req, res) => {
  res.status(501).json({ message: 'Get transactions - implement me' })
})

router.post('/', (req, res) => {
  res.status(501).json({ message: 'Create transaction - implement me' })
})

router.put('/:id', (req, res) => {
  res.status(501).json({ message: 'Update transaction - implement me' })
})

router.delete('/:id', (req, res) => {
  res.status(501).json({ message: 'Delete transaction - implement me' })
})

export default router
