import express from 'express'
import Transaction from '../models/Transaction.js'

const router = express.Router()

// Temporary fixed user id (we will replace this later with real login)
const TEMP_USER_ID = '000000000000000000000001'

// GET all transactions
router.get('/', async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: TEMP_USER_ID }).sort({ date: -1 })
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
      user: TEMP_USER_ID,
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

    await transaction.deleteOne()
    res.json({ message: 'Transaction deleted' })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

export default router