import express from 'express'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.use(protect)

// GET    /api/debts
// POST   /api/debts
// PUT    /api/debts/:id
// DELETE /api/debts/:id

router.get('/', (req, res) => {
  res.status(501).json({ message: 'Get debts - implement me' })
})

router.post('/', (req, res) => {
  res.status(501).json({ message: 'Create debt - implement me' })
})

router.put('/:id', (req, res) => {
  res.status(501).json({ message: 'Update debt - implement me' })
})

router.delete('/:id', (req, res) => {
  res.status(501).json({ message: 'Delete debt - implement me' })
})

export default router
