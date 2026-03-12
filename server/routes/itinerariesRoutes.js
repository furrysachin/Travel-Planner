import express from 'express'
import Itinerary from '../models/Itinerary.js'

const router = express.Router()

router.get('/', async (req, res, next) => {
  try {
    const itineraries = await Itinerary.find().sort({ createdAt: -1 }).lean()
    res.json({ itineraries })
  } catch (err) {
    next(err)
  }
})

export default router

