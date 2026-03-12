import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  destination: { type: String, required: true, trim: true },
  days: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true, min: 0 },
  discount: { type: Number, default: 0, min: 0, max: 100 },
  image: { type: String, required: true },
  category: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
}, { timestamps: true })

export default mongoose.model('Product', productSchema)
