import mongoose from 'mongoose'

const debtSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    personName: { type: String, required: true },
    type: { type: String, enum: ['owe', 'owed'], required: true }, // you owe OR they owe you
    amount: { type: Number, required: true },
    dueDate: { type: Date },
    note: { type: String },
    isPaid: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export default mongoose.model('Debt', debtSchema)
