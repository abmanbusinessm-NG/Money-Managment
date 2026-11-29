import mongoose from 'mongoose'

const categorySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // null = system default
    name: { type: String, required: true },
    type: { type: String, enum: ['income', 'expense'], default: 'expense' },
    icon: { type: String },
    color: { type: String, default: '#64748b' },
    isDefault: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export default mongoose.model('Category', categorySchema)
