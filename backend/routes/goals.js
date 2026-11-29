import express from 'express'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.use(protect)

// GET    /api/goals
// POST   /api/goals
// PUT    /api/goals/:id
// DELETE /api/goals/:id

router.get('/', (req, res) => {
  res.status(501).json({ message: 'Get goals - implement me' })
})

router.post('/', (req, res) => {
  res.status(501).json({ message: 'Create goal - implement me' })
})

router.put('/:id', (req, res) => {
  res.status(501).json({ message: 'Update goal - implement me' })
})

router.delete('/:id', (req, res) => {
  res.status(501).json({ message: 'Delete goal - implement me' })
})

export default router
