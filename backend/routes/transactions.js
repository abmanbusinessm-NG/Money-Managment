import express from 'express'
import { protect } from '../middleware/auth.js'
import Transaction from '../models/Transaction.js'

const router = express.Router()

router.use(protect)

// GET all transactions of the logged-in user
router.get('/', async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user.id }).sort({ date: -1 })
    res.json(transactions)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// CREATE a new transaction
router.post('/', async (req, res) => {
  try {
    const { title, type, amount, category, date, note } = req.body

    const transaction = await Transaction.create({
      user: req.user.id,
      title,
      type,
      amount,
      category,
      date: date || Date.now(),
      note: note || '',
    })

    res.status(201).json(transaction)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// UPDATE a transaction
router.put('/:id', async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id)

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' })
    }

    // Make sure the transaction belongs to the logged-in user
    if (transaction.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' })
    }

    const updated = await Transaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    res.json(updated)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// DELETE a transaction
router.delete('/:id', async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id)

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' })
    }

    if (transaction.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' })
    }

    await transaction.deleteOne()
    res.json({ message: 'Transaction deleted' })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

export default router