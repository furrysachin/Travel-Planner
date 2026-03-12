import Trip from '../models/Trip.js'
import Itinerary from '../models/Itinerary.js'

export async function saveTrip(req, res, next) {
  try {
    const userId = req.user.id
    const { itineraryId } = req.body
    if (!itineraryId) return res.status(400).json({ message: 'itineraryId is required' })

    const itinerary = await Itinerary.findById(itineraryId).lean()
    if (!itinerary) return res.status(404).json({ message: 'Itinerary not found.' })

    const existing = await Trip.findOne({ userId, 'itinerary._id': itinerary._id })
    if (existing) return res.json({ trip: existing, message: 'Already saved' })

    const trip = await Trip.create({
      userId,
      destination: itinerary.destination,
      days: itinerary.days,
      itinerary,
    })
    res.status(201).json({ trip })
  } catch (err) {
    next(err)
  }
}

export async function getSavedTrips(req, res, next) {
  try {
    const userId = req.user.id
    const trips = await Trip.find({ userId }).sort({ savedAt: -1 }).lean()
    res.json({ trips })
  } catch (err) {
    next(err)
  }
}

export async function deleteTrip(req, res, next) {
  try {
    const userId = req.user.id
    const { id } = req.params
    const deleted = await Trip.findOneAndDelete({ _id: id, userId })
    if (!deleted) return res.status(404).json({ message: 'Trip not found.' })
    res.json({ message: 'Trip deleted.' })
  } catch (err) {
    next(err)
  }
}

