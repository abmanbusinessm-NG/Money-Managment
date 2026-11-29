import mongoose from 'mongoose'

const accountSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true }, // e.g. "Main Bank", "Cash Wallet"
    type: {
      type: String,
      enum: ['cash', 'bank', 'mobile_money', 'savings', 'credit'],
      required: true,
    },
    balance: { type: Number, default: 0 },
    currency: { type: String, default: 'USD' },
    color: { type: String, default: '#10b981' },
  },
  { timestamps: true }
)

export default mongoose.model('Account', accountSchema)
