import 'dotenv/config'
import mongoose from 'mongoose'
import Product from '../models/Product.js'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/travel-planner'

const products = [
  {
    title: "China Highlights — Beijing, Xi'an, Shanghai",
    destination: 'China',
    days: 12,
    price: 1299,
    discount: 20,
    category: 'Sight Seeing',
    image: 'https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=1600&q=80',
    description: 'A classic China itinerary combining imperial history, the Great Wall, and modern Shanghai.',
  },
  {
    title: 'Andaman Islands Escape',
    destination: 'Andaman Islands',
    days: 8,
    price: 899,
    discount: 15,
    category: 'Nature',
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&q=80',
    description: 'Beach time, snorkeling, and island hopping in crystal-clear waters.',
  },
  {
    title: 'UAE Quick Getaway — Abu Dhabi',
    destination: 'UAE',
    days: 4,
    price: 499,
    discount: 10,
    category: 'Luxury',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80',
    description: 'Modern architecture, desert experiences, and luxury stays in Abu Dhabi.',
  },
  {
    title: 'Qatar City Break — Doha',
    destination: 'Qatar',
    days: 4,
    price: 459,
    discount: 12,
    category: 'Sight Seeing',
    image: 'https://images.unsplash.com/photo-1553570739-330b8db8a925?auto=format&fit=crop&w=1600&q=80',
    description: 'Souqs, museums, waterfront walks, and world-class dining in Doha.',
  },
  {
    title: 'Iceland Ring Road Adventure',
    destination: 'Iceland',
    days: 10,
    price: 1499,
    discount: 18,
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80',
    description: 'Waterfalls, glaciers, hot springs, and dramatic drives across Iceland.',
  },
  {
    title: 'Bali Honeymoon Bliss',
    destination: 'Bali',
    days: 7,
    price: 999,
    discount: 25,
    category: 'Honeymoon',
    image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1600&q=80',
    description: 'Romantic villas, sunset dinners, and serene beaches with spa days.',
  },
  {
    title: 'Japan Culture & Food Trail',
    destination: 'Japan',
    days: 9,
    price: 1399,
    discount: 14,
    category: 'Sight Seeing',
    image: 'https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=1600&q=80',
    description: 'Tokyo, Kyoto, and Osaka with street food, temples, and day trips.',
  },
  {
    title: 'Swiss Alps Luxury Retreat',
    destination: 'Switzerland',
    days: 6,
    price: 1699,
    discount: 8,
    category: 'Luxury',
    image: 'https://images.unsplash.com/photo-1500043357865-c6b8827edf7f?auto=format&fit=crop&w=1600&q=80',
    description: 'Scenic trains, alpine spa resorts, and gourmet experiences.',
  },
  {
    title: 'Vietnam Nature & City Mix',
    destination: 'Vietnam',
    days: 8,
    price: 799,
    discount: 16,
    category: 'Nature',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&q=80',
    description: 'Hanoi, Ha Long Bay, and countryside escapes with local cuisine.',
  },
  {
    title: 'New Zealand Solo Explorer',
    destination: 'New Zealand',
    days: 11,
    price: 1599,
    discount: 10,
    category: 'Solo Trip',
    image: 'https://images.unsplash.com/photo-1502786129293-79981df4e689?auto=format&fit=crop&w=1600&q=80',
    description: 'Perfect for solo travellers: hikes, lakes, and friendly hostel routes.',
  },
  {
    title: 'Paris & Riviera Romance',
    destination: 'France',
    days: 7,
    price: 1199,
    discount: 22,
    category: 'Honeymoon',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80',
    description: 'Iconic Paris plus a coastal escape on the French Riviera.',
  },
  {
    title: 'Sri Lanka Adventure Loop',
    destination: 'Sri Lanka',
    days: 9,
    price: 699,
    discount: 17,
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1600&q=80',
    description: 'Safari, surf, mountains, and cultural triangles in one loop.',
  },
]

async function run() {
  await mongoose.connect(MONGODB_URI)
  console.log('Connected:', MONGODB_URI)

  await Product.deleteMany({})
  const inserted = await Product.insertMany(products)
  console.log(`Seeded ${inserted.length} products`)

  await mongoose.disconnect()
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})

