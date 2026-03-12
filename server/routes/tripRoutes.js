import express from 'express'
import { requireAuth } from '../middleware/auth.js'
import { deleteTrip, getSavedTrips, saveTrip } from '../controllers/tripController.js'

const router = express.Router()

router.post('/save', requireAuth, saveTrip)
router.get('/saved', requireAuth, getSavedTrips)
router.delete('/:id', requireAuth, deleteTrip)

export default router

