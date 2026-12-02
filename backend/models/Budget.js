import mongoose from 'mongoose'

const budgetSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    budgeted: {
      type: Number,
      required: true,
      default: 0,
    },
    // Optional: keep track of which month this limit is for
    month: {
      type: Number, // 0-11
    },
    year: {
      type: Number,
    },
  },
  { timestamps: true }
)

export default mongoose.model('Budget', budgetSchema)