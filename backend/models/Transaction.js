import mongoose from 'mongoose'

const transactionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['income', 'expense'], required: true },
    amount: { type: Number, required: true },
    date: { type: Date, default: Date.now },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    account: { type: mongoose.Schema.Types.ObjectId, ref: 'Account', required: true },
    note: { type: String },
    isRecurring: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export default mongoose.model('Transaction', transactionSchema)
