import Itinerary from '../models/Itinerary.js'
import { generateItineraryWithAI } from '../services/aiService.js'
import { getHotelSuggestions } from '../services/hotelService.js'

export async function generateItinerary(req, res, next) {
  try {
    const { destination, days, budget, travelStyle, travelers } = req.body
    if (!destination || !days) {
      return res.status(400).json({
        message: 'Destination and number of days are required.',
      })
    }
    const itineraryData = await generateItineraryWithAI({
      destination,
      days: Number(days) || 3,
      budget: budget || 'medium',
      travelStyle: travelStyle || 'cultural',
      travelers: Number(travelers) || 1,
    })
    const itinerary = await Itinerary.create({
      ...itineraryData,
      image: itineraryData.image || `https://source.unsplash.com/featured/?${encodeURIComponent(destination)}`,
      attractions: itineraryData.attractions?.length ? itineraryData.attractions : itineraryData.suggestedAttractions || [],
      category: itineraryData.category || itineraryData.travelStyle || '',
      description: itineraryData.description || `A curated ${itineraryData.days}-day plan in ${destination}.`,
      price: itineraryData.price || 499,
    })
    const hotels = getHotelSuggestions(destination)
    res.status(201).json({ itinerary, hotels })
  } catch (err) {
    next(err)
  }
}

export async function getAllItineraries(req, res, next) {
  try {
    const itineraries = await Itinerary.find().sort({ createdAt: -1 }).lean()
    res.json({ itineraries })
  } catch (err) {
    next(err)
  }
}

export async function getSavedItineraries(req, res, next) {
  try {
    const userId = req.user.id
    const itineraries = await Itinerary.find({ savedBy: userId }).sort({ createdAt: -1 }).lean()
    res.json({ itineraries })
  } catch (err) {
    next(err)
  }
}

export async function getItineraryById(req, res, next) {
  try {
    const itinerary = await Itinerary.findById(req.params.id).lean()
    if (!itinerary) {
      return res.status(404).json({ message: 'Itinerary not found.' })
    }
    res.json({ itinerary })
  } catch (err) {
    next(err)
  }
}

export async function deleteItinerary(req, res, next) {
  try {
    const result = await Itinerary.findByIdAndDelete(req.params.id)
    if (!result) {
      return res.status(404).json({ message: 'Itinerary not found.' })
    }
    res.json({ message: 'Itinerary deleted.' })
  } catch (err) {
    next(err)
  }
}
