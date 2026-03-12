import express from 'express'
import { requireAuth } from '../middleware/auth.js'
import { createCustomOrder, createOrder, verifyPayment } from '../controllers/paymentController.js'

const router = express.Router()

router.post('/create-order', requireAuth, createOrder)
router.post('/create-custom-order', requireAuth, createCustomOrder)
router.post('/verify', requireAuth, verifyPayment)

export default router

