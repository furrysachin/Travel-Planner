import Itinerary from '../models/Itinerary.js'
import { generateItineraryWithAI } from '../services/aiService.js'
import { getHotelSuggestions } from '../services/hotelService.js'
import { getWeatherSummary } from '../services/weatherService.js'

function normalize(s) {
  return String(s || '').trim()
}

function buildImage(destination) {
  return `https://source.unsplash.com/featured/?${encodeURIComponent(destination)}`
}

export async function searchDestination(req, res, next) {
  try {
    const destination = normalize(req.query.destination)
    if (!destination) return res.status(400).json({ message: 'destination is required' })

    const rx = new RegExp(destination.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
    let itineraries = await Itinerary.find({
      $or: [{ destination: rx }, { country: rx }],
    }).sort({ createdAt: -1 }).limit(12).lean()

    let generated = false
    if (!itineraries || itineraries.length === 0) {
      const ai = await generateItineraryWithAI({
        destination,
        days: 5,
        budget: 'medium',
        travelStyle: 'cultural',
        travelers: 1,
      })
      const toSave = {
        ...ai,
        image: ai.image || buildImage(destination),
        description: ai.description || `A curated itinerary for ${destination}.`,
        attractions: ai.attractions?.length ? ai.attractions : (ai.suggestedAttractions || []).slice(0, 8),
        category: ai.category || ai.travelStyle || 'Sight Seeing',
        price: ai.price || 499,
      }
      const created = await Itinerary.create(toSave)
      itineraries = [created.toObject()]
      generated = true
    }

    const hotels = getHotelSuggestions(destination)
    const weather = await getWeatherSummary(destination)

    res.json({ destination, generated, itineraries, hotels, weather })
  } catch (err) {
    next(err)
  }
}

export async function destinationSuggestions(req, res, next) {
  try {
    const q = normalize(req.query.q)
    if (!q) return res.json({ suggestions: [] })

    const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
    const db = await Itinerary.find({ destination: rx }).select('destination country').limit(8).lean()

    const popular = [
      'India', 'Thailand', 'France', 'Dubai', 'Japan', 'Vietnam', 'Italy', 'USA',
      'UAE', 'Switzerland',
    ].filter((d) => rx.test(d))

    const suggestions = [
      ...new Set([
        ...db.map((x) => x.destination),
        ...popular,
      ].filter(Boolean)),
    ].slice(0, 10)

    res.json({ suggestions })
  } catch (err) {
    next(err)
  }
}

