import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { productApi } from '../services/api'
import ProductCard from '../components/ProductCard'

const categoryTiles = [
  { title: 'Adventure', image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Sight Seeing', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Luxury', image: 'https://images.unsplash.com/photo-1500043357865-c6b8827edf7f?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Honeymoon', image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Nature', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Solo Trip', image: 'https://images.unsplash.com/photo-1502786129293-79981df4e689?auto=format&fit=crop&w=1200&q=80' },
]

const howItWorks = [
  { icon: '🧭', title: 'Tell us your dream trip', desc: 'Destination, days, budget, travel style — done in minutes.' },
  { icon: '🧠', title: 'We craft the itinerary', desc: 'Our system maps daily routes, food spots, and must-sees.' },
  { icon: '🧳', title: 'You travel confidently', desc: 'Download, save, and tweak your plan anytime.' },
]

const whyChooseUs = [
  { icon: '⭐', title: 'Best Recommendations', desc: 'Hand-picked routes that balance must-see and hidden gems.' },
  { icon: '💸', title: 'Planning Within Your Budget', desc: 'Smart choices tailored to low, medium, or luxury preferences.' },
  { icon: '🏷️', title: 'Save More, Enjoy More', desc: 'Avoid costly mistakes with efficient planning and local tips.' },
  { icon: '🗺️', title: 'Travel Advice From Experts', desc: 'Practical guidance for transport, timing, and safety.' },
]

const whoFor = [
  { icon: '💑', title: 'Couples' },
  { icon: '🧑‍🦱', title: 'Solo Travellers' },
  { icon: '👨‍👩‍👧‍👦', title: 'Families' },
  { icon: '🧓', title: 'Senior Citizens' },
  { icon: '🧒', title: 'Children' },
  { icon: '💍', title: 'Honeymooners' },
  { icon: '🥾', title: 'Hikers' },
]

const destinations = [
  { title: 'Faroe Islands', image: 'https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Greenland', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Vietnam', image: 'https://images.unsplash.com/photo-1540611025311-01df3cef54b5?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Taiwan', image: 'https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=1200&q=80' },
]

const pricing = [
  { title: 'Premade Itineraries', price: '$49', desc: 'Curated routes for popular destinations, ready instantly.' },
  { title: 'Custom Itineraries', price: '$199', desc: 'Tailored to your style, budget, and pace — built fast.' },
  { title: 'Recorded Lessons', price: '$29', desc: 'Learn how to plan smarter trips with step-by-step videos.' },
  { title: 'Ultimate Itinerary Kit', price: '$99', desc: 'Templates, checklists, and packing + planning systems.' },
]

const testimonials = [
  { name: 'Aisha', country: 'UAE', photo: 'https://i.pravatar.cc/160?img=47', text: 'The day-by-day plan saved us hours. Everything flowed perfectly and we still had time to explore.' },
  { name: 'Marco', country: 'Italy', photo: 'https://i.pravatar.cc/160?img=12', text: 'Great recommendations and realistic pacing. The food spots were a highlight.' },
  { name: 'Nina', country: 'Canada', photo: 'https://i.pravatar.cc/160?img=5', text: 'We stayed within budget and saw more than expected. Super easy to follow.' },
]

const blogs = [
  { title: 'How to plan a 7-day trip like a pro', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Budget travel tips that actually work', image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Packing checklist for stress-free trips', image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80' },
]

const instagram = [
  'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=900&q=80',
]

function SectionTitle({ kicker, title, subtitle }) {
  return (
    <div className="mb-8">
      {kicker && <p className="text-sm font-semibold uppercase tracking-wide text-primary-700">{kicker}</p>}
      <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-2 max-w-2xl text-slate-600">{subtitle}</p>}
    </div>
  )
}

export default function HomePage() {
  const navigate = useNavigate()
  const [heroSearch, setHeroSearch] = useState('France')

  const [products, setProducts] = useState([])
  const [productsLoading, setProductsLoading] = useState(true)
  const [productsError, setProductsError] = useState(null)

  useEffect(() => {
    setProductsLoading(true)
    setProductsError(null)
    productApi
      .getAll()
      .then((data) => setProducts((data.products || []).slice(0, 6)))
      .catch((err) => setProductsError(err.message))
      .finally(() => setProductsLoading(false))
  }, [])

  const popular = useMemo(() => products, [products])

  const onDiscover = () => {
    const el = document.getElementById('popular-itineraries')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const onHeroSearch = (e) => {
    e.preventDefault()
    const q = heroSearch.trim()
    navigate(q ? `/search?destination=${encodeURIComponent(q)}` : '/search')
  }

  return (
    <div className="bg-slate-50">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2000&q=80"
            alt="Travel background"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/55" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              CUSTOM ITINERARIES IN JUST 3 DAYS!
            </h1>
            <p className="mt-4 text-lg text-white/90">
              Let the experts plan <span className="font-semibold">YOUR PERFECT TRIP!</span>
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button onClick={onDiscover} className="btn-primary w-full sm:w-auto">
                Discover More
              </button>
              <form onSubmit={onHeroSearch} className="flex w-full gap-2 sm:max-w-md">
                <input
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search France"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/70 backdrop-blur focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/20"
                />
                <button type="submit" className="rounded-xl bg-white px-5 py-3 font-semibold text-slate-900 hover:bg-white/90">
                  Search
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <SectionTitle kicker="Our Popular Tour Types" title="Our Popular Tour Types" subtitle="Choose a travel vibe and explore itineraries tailored to your style." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categoryTiles.map((c) => (
            <Link
              key={c.title}
              to={`/products?category=${encodeURIComponent(c.title)}`}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img src={c.image} alt={c.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent" />
              <div className="absolute bottom-0 p-5">
                <p className="text-lg font-semibold text-white">{c.title}</p>
                <p className="mt-1 text-sm text-white/80">Explore itineraries</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionTitle title="How it works" subtitle="A simple process that turns your preferences into a confident travel plan." />
          <div className="grid gap-6 sm:grid-cols-3">
            {howItWorks.map((s) => (
              <div key={s.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="text-3xl" aria-hidden>{s.icon}</div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <SectionTitle title="Why choose us" subtitle="Modern planning meets real-world travel expertise." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((c) => (
            <div key={c.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-3xl" aria-hidden>{c.icon}</div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">{c.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular itineraries */}
      <section id="popular-itineraries" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionTitle title="Popular itineraries" subtitle="Shop our best-selling premade itineraries and start planning instantly." />
            <Link to="/products" className="btn-secondary w-full sm:w-auto">View all</Link>
          </div>

          {productsLoading ? (
            <div className="py-10 text-center">
              <div className="inline-block h-10 w-10 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" />
              <p className="mt-4 text-slate-600">Loading itineraries…</p>
            </div>
          ) : productsError ? (
            <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{productsError}</div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {popular.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* Who is it for */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <SectionTitle title="Who is it for?" subtitle="Built for every kind of traveler — from weekenders to long-haul explorers." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whoFor.map((w) => (
            <div key={w.title} className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm">
              <div className="text-3xl" aria-hidden>{w.icon}</div>
              <p className="mt-3 font-semibold text-slate-900">{w.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Destinations */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionTitle title="Destinations" subtitle="Inspiration for your next escape." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((d) => (
              <div key={d.title} className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={d.image} alt={d.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent" />
                <div className="absolute bottom-0 p-4">
                  <p className="text-base font-semibold text-white">{d.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <SectionTitle title="Pricing products" subtitle="Choose what fits your planning style — fast, flexible, and transparent." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pricing.map((p) => (
            <div key={p.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-slate-900">{p.title}</p>
              <p className="mt-3 text-3xl font-extrabold text-slate-900">{p.price}</p>
              <p className="mt-2 text-sm text-slate-600">{p.desc}</p>
              <button
                type="button"
                onClick={() => navigate('/products')}
                className="mt-6 w-full rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
              >
                Explore
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionTitle title="Testimonials" subtitle="Real stories from travelers who planned smarter." />
          <div className="grid gap-6 sm:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="flex items-center gap-3">
                  <img src={t.photo} alt={t.name} className="h-12 w-12 rounded-full object-cover" loading="lazy" />
                  <div>
                    <p className="font-semibold text-slate-900">{t.name}</p>
                    <p className="text-sm text-slate-600">{t.country}</p>
                  </div>
                </div>
                <p className="mt-4 text-slate-700">“{t.text}”</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-primary-600 to-slate-900 p-8 text-white sm:p-10">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">Join our newsletter</h2>
              <p className="mt-2 text-white/80">Get destination ideas, deals, and planning tips — once a week.</p>
            </div>
            <form className="grid gap-3 sm:grid-cols-3">
              <input className="rounded-xl bg-white/10 px-4 py-3 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/20" placeholder="Name" />
              <input className="rounded-xl bg-white/10 px-4 py-3 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/20" placeholder="Email" />
              <button type="button" className="rounded-xl bg-white px-4 py-3 font-semibold text-slate-900 hover:bg-white/90">
                Join
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionTitle title="Blog" subtitle="Planning guides and travel inspiration." />
          <div className="grid gap-6 sm:grid-cols-3">
            {blogs.map((b) => (
              <div key={b.title} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={b.image} alt={b.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-5">
                  <p className="text-base font-semibold text-slate-900">{b.title}</p>
                  <button type="button" className="mt-3 text-sm font-semibold text-primary-700 hover:text-primary-800">
                    Read more →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram feed */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <SectionTitle title="Instagram feed" subtitle="A peek at the places we love." />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {instagram.map((src, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <img src={src} alt="Instagram" className="aspect-square w-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
