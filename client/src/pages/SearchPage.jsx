import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams, useNavigate } from 'react-router-dom'
import { authApi, paymentApi, searchApi, tripsApi } from '../services/api'
import { useSelector } from 'react-redux'
import { useRazorpay } from '../hooks/useRazorpay'
import jsPDF from 'jspdf'

function formatPrice(n) {
  if (typeof n !== 'number') return ''
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
}

function downloadItineraryPdf(itinerary) {
  const doc = new jsPDF()
  const lines = []
  lines.push(`Destination: ${itinerary.destination}${itinerary.country ? `, ${itinerary.country}` : ''}`)
  lines.push(`Days: ${itinerary.days}`)
  if (itinerary.category) lines.push(`Category: ${itinerary.category}`)
  if (itinerary.description) lines.push(`Description: ${itinerary.description}`)
  lines.push('')
  lines.push('Attractions:')
  ;(itinerary.attractions || []).slice(0, 12).forEach((a) => lines.push(`- ${a}`))
  lines.push('')
  if (Array.isArray(itinerary.dailyPlan) && itinerary.dailyPlan.length) {
    lines.push('Daily plan:')
    itinerary.dailyPlan.forEach((d) => {
      lines.push(`Day ${d.day}: ${d.title || ''}`)
      ;(d.activities || []).slice(0, 8).forEach((x) => lines.push(`  • ${typeof x === 'string' ? x : (x.name || x.description || JSON.stringify(x))}`))
      if (d.description) lines.push(`  ${d.description}`)
      lines.push('')
    })
  }
  doc.text(lines, 10, 12, { maxWidth: 190 })
  doc.save(`${itinerary.destination}-itinerary.pdf`)
}

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()
  const auth = useSelector((s) => s.auth)
  const razorpayReady = useRazorpay()
  const destination = (params.get('destination') || '').trim()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [generated, setGenerated] = useState(false)
  const [itineraries, setItineraries] = useState([])
  const [hotels, setHotels] = useState([])
  const [weather, setWeather] = useState(null)

  const [travelers, setTravelers] = useState(2)
  const [hotelNights, setHotelNights] = useState(4)
  const [hotelPerNight, setHotelPerNight] = useState(140)
  const [dailySpend, setDailySpend] = useState(90)

  const cost = useMemo(() => {
    const t = Number(travelers) || 1
    const nights = Number(hotelNights) || 0
    const per = Number(hotelPerNight) || 0
    const day = Number(dailySpend) || 0
    const d = Math.max(1, Number(itineraries?.[0]?.days) || 1)
    return {
      hotel: nights * per,
      daily: d * day * t,
      total: nights * per + d * day * t,
    }
  }, [travelers, hotelNights, hotelPerNight, dailySpend, itineraries])

  useEffect(() => {
    if (!destination) return
    setLoading(true)
    setError(null)
    searchApi
      .search(destination)
      .then((data) => {
        setGenerated(Boolean(data.generated))
        setItineraries(data.itineraries || [])
        setHotels(data.hotels || [])
        setWeather(data.weather || null)
        const h0 = (data.hotels || [])[0]
        if (h0?.pricePerNight) setHotelPerNight(h0.pricePerNight)
        if ((data.itineraries || [])[0]?.days) setHotelNights(Math.max(1, (data.itineraries[0].days || 1) - 1))
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [destination])

  const setDestination = (value) => {
    const next = new URLSearchParams(params)
    if (value) next.set('destination', value)
    else next.delete('destination')
    setParams(next)
  }

  const handleSave = async (id) => {
    if (!authApi.getToken()) {
      navigate('/login')
      return
    }
    await tripsApi.save(id)
    alert('Saved!')
  }

  const handleCalculatorPay = async () => {
    if (!auth.token) {
      navigate('/login?mode=login', { state: { from: location.pathname } })
      return
    }
    try {
      const order = await paymentApi.createCustomOrder(cost.total)
      if (order.fake || !razorpayReady || typeof window.Razorpay === 'undefined') {
        await paymentApi.verify({
          razorpay_order_id: order.orderId,
          razorpay_payment_id: `fake_payment_${Date.now()}`,
          razorpay_signature: '',
          orderDbId: order.orderDbId,
        })
        navigate(`/checkout/success?orderId=${order.orderDbId}`)
        return
      }
      const options = {
        key: order.key,
        amount: order.amount,
        currency: order.currency,
        name: 'Travel Planner',
        description: destination ? `Trip to ${destination}` : 'Trip estimate',
        order_id: order.orderId,
        handler: async (response) => {
          await paymentApi.verify({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            orderDbId: order.orderDbId,
          })
          navigate(`/checkout/success?orderId=${order.orderDbId}`)
        },
        prefill: {
          email: auth.user?.email,
          name: auth.user?.name,
        },
        theme: { color: '#16a34a' },
      }
      const rzp = new window.Razorpay(options)
      rzp.open()
    } catch (err) {
      alert(err.message || 'Payment failed')
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900">Search destination</h1>
          <p className="mt-2 text-slate-600">Search any city or country. We’ll show saved itineraries, or generate one if none exist.</p>
        </div>
        <Link to="/" className="btn-secondary w-full sm:w-auto">Back to Home</Link>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <label className="text-sm font-semibold text-slate-800">Destination</label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g. India, Thailand, France, Dubai, Japan"
            className="input-field flex-1"
          />
          <button
            type="button"
            onClick={() => destination && setDestination(destination)}
            className="btn-primary"
          >
            Search
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {['India', 'Thailand', 'France', 'Dubai', 'Japan', 'Vietnam', 'Italy', 'USA'].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDestination(d)}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center">
          <div className="inline-block h-10 w-10 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" />
          <p className="mt-4 text-slate-600">Searching…</p>
        </div>
      ) : error ? (
        <div className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      ) : destination && itineraries.length > 0 ? (
        <>
          {generated && (
            <div className="mt-6 rounded-2xl border border-accent-200 bg-accent-50 px-4 py-3 text-sm text-slate-800">
              No saved itinerary was found for <span className="font-semibold">{destination}</span>, so we generated a new one and saved it.
            </div>
          )}

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="text-xl font-semibold text-slate-900">Itineraries</h2>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                {itineraries.map((it) => (
                  <div key={it._id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img src={it.image || `https://source.unsplash.com/featured/?${encodeURIComponent(it.destination)}`} alt={it.title || it.destination} className="h-full w-full object-cover" />
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-primary-700">{it.category || 'Itinerary'}</p>
                          <p className="mt-1 text-base font-semibold text-slate-900">{it.title || `${it.destination}${it.country ? `, ${it.country}` : ''}`}</p>
                          <p className="mt-1 text-sm text-slate-600">{it.destination} • {it.days} days</p>
                        </div>
                        {typeof it.price === 'number' && it.price > 0 && (
                          <div className="text-right">
                            <p className="text-lg font-bold text-slate-900">{formatPrice(it.price)}</p>
                            <p className="text-xs text-slate-500">est.</p>
                          </div>
                        )}
                      </div>

                      {it.description && <p className="mt-3 text-sm text-slate-600">{it.description}</p>}

                      <div className="mt-4 flex flex-wrap gap-2">
                        <Link to={`/itinerary/${it._id}`} className="btn-secondary text-sm">View</Link>
                        <button type="button" className="btn-primary text-sm" onClick={() => downloadItineraryPdf(it)}>
                          Download PDF
                        </button>
                        <button type="button" className="btn-secondary text-sm" onClick={() => handleSave(it._id)}>
                          Save (login)
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-semibold text-slate-900">Weather</h3>
                <p className="mt-2 text-sm text-slate-600">
                  {weather?.location ? (
                    <>
                      {weather.location.name}{weather.location.country ? `, ${weather.location.country}` : ''}
                    </>
                  ) : (
                    'Weather unavailable'
                  )}
                </p>
                {weather?.current ? (
                  <div className="mt-3 grid gap-1 text-sm text-slate-700">
                    <p><span className="font-semibold">Temp:</span> {weather.current.temperatureC}°C</p>
                    <p><span className="font-semibold">Wind:</span> {weather.current.windKph} km/h</p>
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-slate-500">No current data.</p>
                )}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-semibold text-slate-900">Hotel suggestions</h3>
                <ul className="mt-3 space-y-3">
                  {(hotels || []).slice(0, 5).map((h) => (
                    <li key={h.name} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <p className="text-sm font-semibold text-slate-900">{h.name}</p>
                      <p className="mt-1 text-sm text-slate-600">⭐ {h.rating} • {formatPrice(h.pricePerNight)}/night</p>
                      <a className="mt-2 inline-block text-sm font-semibold text-primary-700 hover:text-primary-800" href={h.bookingLink} target="_blank" rel="noreferrer">
                        View →
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-semibold text-slate-900">Trip cost calculator</h3>
                <div className="mt-3 grid gap-3">
                  <label className="text-sm text-slate-700">
                    Travelers
                    <input className="input-field mt-1" type="number" min={1} value={travelers} onChange={(e) => setTravelers(e.target.value)} />
                  </label>
                  <label className="text-sm text-slate-700">
                    Hotel nights
                    <input className="input-field mt-1" type="number" min={0} value={hotelNights} onChange={(e) => setHotelNights(e.target.value)} />
                  </label>
                  <label className="text-sm text-slate-700">
                    Hotel per night (USD)
                    <input className="input-field mt-1" type="number" min={0} value={hotelPerNight} onChange={(e) => setHotelPerNight(e.target.value)} />
                  </label>
                  <label className="text-sm text-slate-700">
                    Daily spend per traveler (USD)
                    <input className="input-field mt-1" type="number" min={0} value={dailySpend} onChange={(e) => setDailySpend(e.target.value)} />
                  </label>
                </div>
                <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
                  <p><span className="font-semibold">Hotels:</span> {formatPrice(cost.hotel)}</p>
                  <p><span className="font-semibold">Daily spend:</span> {formatPrice(cost.daily)}</p>
                  <p className="mt-2 text-base font-bold text-slate-900">Total: {formatPrice(cost.total)}</p>
                </div>
                <button
                  type="button"
                  onClick={handleCalculatorPay}
                  className="btn-primary mt-4 w-full text-sm"
                  disabled={!cost.total}
                >
                  Proceed to Payment
                </button>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-semibold text-slate-900">Maps</h3>
                <p className="mt-2 text-sm text-slate-600">Open attractions in Google Maps.</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {((itineraries?.[0]?.attractions) || []).slice(0, 8).map((a) => (
                    <li key={a}>
                      <a
                        className="font-semibold text-primary-700 hover:text-primary-800"
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${a} ${itineraries?.[0]?.destination || destination}`)}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {a} →
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </>
      ) : (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-slate-700">Type a destination to begin.</p>
        </div>
      )}
    </div>
  )
}

