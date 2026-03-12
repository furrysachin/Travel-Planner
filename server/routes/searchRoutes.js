import express from 'express'
import { destinationSuggestions, searchDestination } from '../controllers/searchController.js'

const router = express.Router()

router.get('/', searchDestination) // /api/search?destination=
router.get('/suggestions', destinationSuggestions) // /api/search/suggestions?q=

export default router

