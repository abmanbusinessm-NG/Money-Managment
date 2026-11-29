import express from 'express'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.use(protect)

// GET  /api/budgets?month=&year=
// POST /api/budgets
// PUT  /api/budgets/:id

router.get('/', (req, res) => {
  res.status(501).json({ message: 'Get budgets - implement me' })
})

router.post('/', (req, res) => {
  res.status(501).json({ message: 'Create budget - implement me' })
})

router.put('/:id', (req, res) => {
  res.status(501).json({ message: 'Update budget - implement me' })
})

export default router
