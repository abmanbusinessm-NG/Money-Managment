import express from 'express'
import Budget from '../models/Budget.js'

const router = express.Router()

// Temporary fixed user (same as Transactions & Goals)
const TEMP_USER_ID = '000000000000000000000001'

// GET all budgets
router.get('/', async (req, res) => {
  try {
    const budgets = await Budget.find({ user: TEMP_USER_ID }).sort({ createdAt: -1 })
    res.json(budgets)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// CREATE a budget
router.post('/', async (req, res) => {
  try {
    const { category, budgeted } = req.body

    // Check if this category already exists for the user
    const existing = await Budget.findOne({ user: TEMP_USER_ID, category })

    if (existing) {
      // Update instead of creating duplicate
      existing.budgeted = budgeted
      await existing.save()
      return res.json(existing)
    }

    const budget = await Budget.create({
      user: TEMP_USER_ID,
      category,
      budgeted,
    })

    res.status(201).json(budget)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// UPDATE a budget
router.put('/:id', async (req, res) => {
  try {
    const budget = await Budget.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    })

    if (!budget) {
      return res.status(404).json({ message: 'Budget not found' })
    }

    res.json(budget)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// DELETE a budget
router.delete('/:id', async (req, res) => {
  try {
    const budget = await Budget.findByIdAndDelete(req.params.id)

    if (!budget) {
      return res.status(404).json({ message: 'Budget not found' })
    }

    res.json({ message: 'Budget deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router