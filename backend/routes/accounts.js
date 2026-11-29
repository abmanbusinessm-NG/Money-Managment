import express from 'express'
import { protect } from '../middleware/auth.js'
// import Account from '../models/Account.js'

const router = express.Router()

router.use(protect) // all routes below are protected

// GET    /api/accounts
// POST   /api/accounts
// GET    /api/accounts/:id
// PUT    /api/accounts/:id
// DELETE /api/accounts/:id

router.get('/', (req, res) => {
  res.status(501).json({ message: 'Get all accounts - implement me' })
})

router.post('/', (req, res) => {
  res.status(501).json({ message: 'Create account - implement me' })
})

router.get('/:id', (req, res) => {
  res.status(501).json({ message: 'Get single account - implement me' })
})

router.put('/:id', (req, res) => {
  res.status(501).json({ message: 'Update account - implement me' })
})

router.delete('/:id', (req, res) => {
  res.status(501).json({ message: 'Delete account - implement me' })
})

export default router
