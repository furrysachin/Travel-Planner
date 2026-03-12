import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { itineraryApi } from '../services/api'

export default function ItineraryResultPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [itinerary, setItinerary] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    itineraryApi
      .getById(id)
      .then((data) => {
        if (!cancelled) setItinerary(data.itinerary)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => { cancelled = true }
  }, [id])

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <div className="inline-block h-10 w-10 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" />
        <p className="mt-4 text-slate-600">Loading itinerary…</p>
      </div>
    )
  }

  if (error || !itinerary) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-red-600">{error || 'Itinerary not found.'}</p>
        <button onClick={() => navigate('/')} className="btn-primary mt-4">
          Plan a new trip
        </button>
      </div>
    )
  }

  const { destination, days, dailyPlan, suggestedAttractions, estimatedBudget, restaurants, travelStyle, budget, travelers } = itinerary

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-slate-900">
          {destination} — {days} day{days !== 1 ? 's' : ''}
        </h1>
        <div className="mt-2 flex flex-wrap gap-2 text-sm text-slate-600">
          {budget && <span className="rounded-full bg-slate-100 px-3 py-1">{budget}</span>}
          {travelStyle && <span className="rounded-full bg-slate-100 px-3 py-1">{travelStyle}</span>}
          {travelers > 0 && <span className="rounded-full bg-slate-100 px-3 py-1">{travelers} traveler(s)</span>}
        </div>
      </div>

      {dailyPlan && dailyPlan.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-slate-800">Daily plan</h2>
          <div className="space-y-6">
            {dailyPlan.map((day, i) => (
              <div key={i} className="card">
                <h3 className="text-lg font-semibold text-primary-700">Day {day.day ?? i + 1}</h3>
                {day.title && <p className="mt-1 text-slate-600">{day.title}</p>}
                {day.activities && (
                  <ul className="mt-3 space-y-2">
                    {day.activities.map((act, j) => (
                      <li key={j} className="flex gap-2 text-slate-700">
                        <span className="text-primary-500">•</span>
                        <span>{typeof act === 'string' ? act : act.description || act.name || JSON.stringify(act)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {day.description && <p className="mt-2 text-slate-600">{day.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {suggestedAttractions && suggestedAttractions.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-slate-800">Suggested attractions</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {suggestedAttractions.map((att, i) => (
              <li key={i} className="rounded-xl border border-slate-200 bg-white p-4 text-slate-700">
                {typeof att === 'string' ? att : att.name || att.description || JSON.stringify(att)}
              </li>
            ))}
          </ul>
        </section>
      )}

      {restaurants && restaurants.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-slate-800">Restaurants & activities</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {restaurants.map((r, i) => (
              <li key={i} className="rounded-xl border border-slate-200 bg-white p-4 text-slate-700">
                {typeof r === 'string' ? r : r.name || r.description || JSON.stringify(r)}
              </li>
            ))}
          </ul>
        </section>
      )}

      {estimatedBudget && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-slate-800">Estimated budget</h2>
          <div className="card">
            {typeof estimatedBudget === 'string' ? (
              <p className="text-slate-700">{estimatedBudget}</p>
            ) : (
              <pre className="whitespace-pre-wrap text-sm text-slate-700">{JSON.stringify(estimatedBudget, null, 2)}</pre>
            )}
          </div>
        </section>
      )}

      <div className="flex flex-wrap gap-3">
        <button onClick={() => navigate('/')} className="btn-primary">
          Plan another trip
        </button>
        <button onClick={() => navigate('/saved')} className="btn-secondary">
          View saved trips
        </button>
      </div>
    </div>
  )
}
