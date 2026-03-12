import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { authApi, tripsApi } from '../services/api'

export default function SavedTripsPage() {
  const [trips, setTrips] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => {
    const token = authApi.getToken()
    const fetcher = token ? () => fetchSaved() : () => fetchAll()
    fetcher().finally(() => setLoading(false))
  }, [])

  const fetchAll = async () => {
    try {
      setTrips([])
    } catch (err) {
      setError(err.message)
    }
  }

  const fetchSaved = async () => {
    try {
      const data = await tripsApi.getSaved()
      setTrips(data.trips || [])
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this saved trip?')) return
    setDeletingId(id)
    try {
      await tripsApi.delete(id)
      setTrips((prev) => prev.filter((t) => t._id !== id))
    } catch (err) {
      setError(err.message)
    } finally {
      setDeletingId(null)
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <div className="inline-block h-10 w-10 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" />
        <p className="mt-4 text-slate-600">Loading saved trips…</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-slate-900">Saved trips</h1>
      <p className="mt-2 text-slate-600">Your generated itineraries are saved here.</p>

      {error && (
        <div className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {trips.length === 0 ? (
        <div className="mt-10 card text-center">
          <p className="text-slate-600">No saved trips yet.</p>
          <Link to="/" className="btn-primary mt-4 inline-block">
            Plan your first trip
          </Link>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {trips.map((trip) => (
            <li key={trip._id} className="card flex flex-col">
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-slate-900">
                  {trip.destination} — {trip.days} day{trip.days !== 1 ? 's' : ''}
                </h2>
              </div>
              <div className="mt-4 flex gap-2">
                <Link
                  to={`/itinerary/${trip.itinerary?._id || ''}`}
                  className="btn-primary flex-1 text-center text-sm"
                >
                  View
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(trip._id)}
                  disabled={deletingId === trip._id}
                  className="btn-secondary text-sm text-red-600 hover:border-red-200 hover:bg-red-50"
                >
                  {deletingId === trip._id ? 'Deleting…' : 'Delete'}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
