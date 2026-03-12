import 'dotenv/config'
import mongoose from 'mongoose'
import Itinerary from '../models/Itinerary.js'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/travel-planner'

const seed = [
  {
    destination: 'Delhi',
    country: 'India',
    days: 5,
    price: 399,
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1600&q=80',
    description: 'Old Delhi food walk, monuments, markets, and day trips.',
    attractions: ['Red Fort', 'Jama Masjid', 'Qutub Minar', 'India Gate', 'Chandni Chowk'],
    category: 'Sight Seeing',
  },
  {
    destination: 'Jaipur',
    country: 'India',
    days: 4,
    price: 349,
    image: 'https://images.unsplash.com/photo-1599661046827-dacff0b2990b?auto=format&fit=crop&w=1600&q=80',
    description: 'Pink City palaces, bazaars, and forts with sunset viewpoints.',
    attractions: ['Amber Fort', 'Hawa Mahal', 'City Palace', 'Jal Mahal'],
    category: 'Cultural',
  },
  {
    destination: 'Bangkok',
    country: 'Thailand',
    days: 4,
    price: 329,
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1600&q=80',
    description: 'Temples, street food, canals, and night markets.',
    attractions: ['Grand Palace', 'Wat Arun', 'Chatuchak Market', 'Chao Phraya River'],
    category: 'Food',
  },
  {
    destination: 'Phuket',
    country: 'Thailand',
    days: 6,
    price: 599,
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&q=80',
    description: 'Beach hopping, island tours, snorkeling, and viewpoints.',
    attractions: ['Phi Phi Islands', 'Big Buddha', 'Patong Beach'],
    category: 'Nature',
  },
  {
    destination: 'Tokyo',
    country: 'Japan',
    days: 5,
    price: 799,
    image: 'https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=1600&q=80',
    description: 'Modern neighborhoods, culture, day trips, and food discoveries.',
    attractions: ['Shibuya Crossing', 'Asakusa', 'Meiji Shrine', 'Tsukiji Outer Market'],
    category: 'Sight Seeing',
  },
  {
    destination: 'Kyoto',
    country: 'Japan',
    days: 4,
    price: 699,
    image: 'https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=1600&q=80',
    description: 'Temples, bamboo forests, traditional streets, and tea culture.',
    attractions: ['Fushimi Inari', 'Arashiyama', 'Kiyomizu-dera', 'Gion'],
    category: 'Cultural',
  },
  {
    destination: 'Paris',
    country: 'France',
    days: 5,
    price: 899,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80',
    description: 'Iconic landmarks, cafés, museums, and Seine strolls.',
    attractions: ['Eiffel Tower', 'Louvre', 'Montmartre', 'Seine River'],
    category: 'Luxury',
  },
  {
    destination: 'Nice',
    country: 'France',
    days: 4,
    price: 749,
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1600&q=80',
    description: 'French Riviera beaches, coastal villages, and scenic drives.',
    attractions: ['Promenade des Anglais', 'Èze', 'Monaco day trip'],
    category: 'Honeymoon',
  },
  {
    destination: 'Dubai',
    country: 'UAE',
    days: 4,
    price: 599,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80',
    description: 'Skylines, desert safari, shopping, and waterfront dining.',
    attractions: ['Burj Khalifa', 'Dubai Mall', 'Desert Safari', 'Dubai Marina'],
    category: 'Luxury',
  },
  {
    destination: 'Hanoi',
    country: 'Vietnam',
    days: 4,
    price: 349,
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&q=80',
    description: 'Old Quarter exploration with food and culture.',
    attractions: ['Old Quarter', 'Hoan Kiem Lake', 'Temple of Literature'],
    category: 'Food',
  },
  {
    destination: 'Ha Long Bay',
    country: 'Vietnam',
    days: 3,
    price: 499,
    image: 'https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=1600&q=80',
    description: 'Cruise through limestone islands with kayaking and caves.',
    attractions: ['Cruise', 'Kayaking', 'Caves'],
    category: 'Nature',
  },
  {
    destination: 'New York City',
    country: 'USA',
    days: 5,
    price: 999,
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1600&q=80',
    description: 'Broadway, museums, skyline views, and neighborhood eats.',
    attractions: ['Central Park', 'Times Square', 'The Met', 'Brooklyn Bridge'],
    category: 'Sight Seeing',
  },
  {
    destination: 'Rome',
    country: 'Italy',
    days: 4,
    price: 799,
    image: 'https://images.unsplash.com/photo-1525874684015-58379d421a52?auto=format&fit=crop&w=1600&q=80',
    description: 'Ancient history, piazzas, gelato stops, and Vatican art.',
    attractions: ['Colosseum', 'Roman Forum', 'Trevi Fountain', 'Vatican Museums'],
    category: 'Cultural',
  },
  {
    destination: 'Milan',
    country: 'Italy',
    days: 3,
    price: 649,
    image: 'https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=1600&q=80',
    description: 'Fashion streets, modern art, and day trips to lakes.',
    attractions: ['Duomo di Milano', 'Galleria Vittorio Emanuele II'],
    category: 'Luxury',
  },
  {
    destination: 'Interlaken',
    country: 'Switzerland',
    days: 4,
    price: 1199,
    image: 'https://images.unsplash.com/photo-1500043357865-c6b8827edf7f?auto=format&fit=crop&w=1600&q=80',
    description: 'Alpine adventures with lakes, hikes, and scenic trains.',
    attractions: ['Jungfrau region', 'Lake Brienz', 'Harder Kulm'],
    category: 'Adventure',
  },
]

async function run() {
  await mongoose.connect(MONGODB_URI)
  console.log('Connected:', MONGODB_URI)

  // Only upsert these seed items (don’t delete generated itineraries)
  for (const item of seed) {
    await Itinerary.updateOne(
      { destination: item.destination, country: item.country },
      { $set: item },
      { upsert: true },
    )
  }

  console.log(`Seeded/updated ${seed.length} itineraries`)
  await mongoose.disconnect()
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})

