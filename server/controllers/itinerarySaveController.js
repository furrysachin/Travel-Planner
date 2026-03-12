import Itinerary from '../models/Itinerary.js'

export async function saveItinerary(req, res, next) {
  try {
    const { itineraryId } = req.body
    if (!itineraryId) return res.status(400).json({ message: 'itineraryId is required' })

    const itinerary = await Itinerary.findById(itineraryId)
    if (!itinerary) return res.status(404).json({ message: 'Itinerary not found.' })

    const userId = req.user.id
    const already = itinerary.savedBy?.some((x) => String(x) === String(userId))
    if (!already) {
      itinerary.savedBy = [...(itinerary.savedBy || []), userId]
      await itinerary.save()
    }

    res.json({ message: 'Saved', itineraryId })
  } catch (err) {
    next(err)
  }
}

