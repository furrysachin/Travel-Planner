import express from 'express'
import {
  generateItinerary,
  getAllItineraries,
  getSavedItineraries,
  getItineraryById,
  deleteItinerary,
} from '../controllers/itineraryController.js'
import { saveItinerary } from '../controllers/itinerarySaveController.js'
import { requireAuth } from '../middleware/auth.js'

const router = express.Router()

router.post('/generate', generateItinerary)
router.post('/save', requireAuth, saveItinerary)
router.get('/saved', requireAuth, getSavedItineraries)
router.get('/', getAllItineraries)
router.get('/:id', getItineraryById)
router.delete('/:id', deleteItinerary)

export default router
