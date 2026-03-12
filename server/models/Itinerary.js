import mongoose from 'mongoose'

const dailyPlanSchema = new mongoose.Schema({
  day: { type: Number, required: true },
  title: String,
  description: String,
  activities: [mongoose.Schema.Types.Mixed],
}, { _id: false })

const itinerarySchema = new mongoose.Schema({
  destination: { type: String, required: true },
  country: { type: String, default: '' },
  days: { type: Number, required: true },
  price: { type: Number, default: 0, min: 0 },
  image: { type: String, default: '' },
  description: { type: String, default: '' },
  attractions: [mongoose.Schema.Types.Mixed],
  category: { type: String, default: '' },
  budget: { type: String, default: 'medium' },
  travelStyle: { type: String, default: 'cultural' },
  travelers: { type: Number, default: 1 },
  dailyPlan: [dailyPlanSchema],
  suggestedAttractions: [mongoose.Schema.Types.Mixed],
  estimatedBudget: mongoose.Schema.Types.Mixed,
  restaurants: [mongoose.Schema.Types.Mixed],
  savedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true })

export default mongoose.model('Itinerary', itinerarySchema)
