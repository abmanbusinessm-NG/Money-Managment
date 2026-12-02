import express from 'express'
import Goal from '../models/Goal.js'

const router = express.Router()

// Temporary fixed user (same as Transactions for now)
const TEMP_USER_ID = '000000000000000000000001'

// GET all goals
router.get('/', async (req, res) => {
  try {
    const goals = await Goal.find({ user: TEMP_USER_ID }).sort({ createdAt: -1 })
    res.json(goals)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// CREATE goal
router.post('/', async (req, res) => {
  try {
    const { name, targetAmount, currentAmount, targetDate, color } = req.body

    const goal = await Goal.create({
      user: TEMP_USER_ID,
      name,
      targetAmount,
      currentAmount: currentAmount || 0,
      targetDate: targetDate || null,
      color: color || '#10b981',
    })

    res.status(201).json(goal)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// UPDATE goal
router.put('/:id', async (req, res) => {
  try {
    const goal = await Goal.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!goal) return res.status(404).json({ message: 'Goal not found' })
    res.json(goal)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// DELETE goal
router.delete('/:id', async (req, res) => {
  try {
    const goal = await Goal.findByIdAndDelete(req.params.id)
    if (!goal) return res.status(404).json({ message: 'Goal not found' })
    res.json({ message: 'Goal deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router