import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { connectDB } from './config/db.js'
import itineraryRoutes from './routes/itineraryRoutes.js'
import productRoutes from './routes/productRoutes.js'
import searchRoutes from './routes/searchRoutes.js'
import authRoutes from './routes/authRoutes.js'
import itinerariesRoutes from './routes/itinerariesRoutes.js'
import tripRoutes from './routes/tripRoutes.js'
import paymentRoutes from './routes/paymentRoutes.js'
import { errorHandler } from './middleware/errorHandler.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.use('/api/itinerary', itineraryRoutes)
app.use('/api/itineraries', itinerariesRoutes)
app.use('/api/products', productRoutes)
app.use('/api/search', searchRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/trips', tripRoutes)
app.use('/api/payment', paymentRoutes)

app.get('/api/health', (_, res) => res.json({ status: 'ok' }))

app.use(errorHandler)

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
  })
}).catch((err) => {
  console.error('Failed to connect to MongoDB:', err)
  process.exit(1)
})
