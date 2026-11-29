import express from 'express'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.use(protect)

// GET  /api/categories
// POST /api/categories   (create custom category)

router.get('/', (req, res) => {
  res.status(501).json({ message: 'Get categories - implement me' })
})

router.post('/', (req, res) => {
  res.status(501).json({ message: 'Create category - implement me' })
})

export default router
