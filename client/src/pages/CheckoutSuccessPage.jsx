import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

export default function CheckoutSuccessPage() {
  const [params] = useSearchParams()
  const orderId = params.get('orderId')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // For now we just show static success using orderId; could fetch order details later
    setLoading(false)
  }, [orderId])

  return (
    <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
      <div className="card text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700">
          ✓
        </div>
        <h1 className="font-display text-2xl font-bold text-slate-900">Payment successful</h1>
        <p className="mt-2 text-sm text-slate-600">
          Thank you for your purchase. Your itinerary order is confirmed.
        </p>
        {orderId && (
          <p className="mt-2 text-xs text-slate-500">
            Order reference: <span className="font-mono">{orderId}</span>
          </p>
        )}
        {loading ? (
          <p className="mt-4 text-sm text-slate-600">Loading order details…</p>
        ) : (
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/saved" className="btn-primary text-sm">
              View saved trips
            </Link>
            <Link to="/products" className="btn-secondary text-sm">
              Continue browsing
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

