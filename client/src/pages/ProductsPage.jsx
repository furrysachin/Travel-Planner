import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { productApi } from '../services/api'
import ProductCard from '../components/ProductCard'

const categories = ['Adventure', 'Sight Seeing', 'Luxury', 'Honeymoon', 'Nature', 'Solo Trip']

export default function ProductsPage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const category = params.get('category') || ''

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [products, setProducts] = useState([])

  const activeFilter = useMemo(() => ({ q: q || undefined, category: category || undefined }), [q, category])

  useEffect(() => {
    setLoading(true)
    setError(null)
    productApi
      .getAll(activeFilter)
      .then((data) => setProducts(data.products || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [activeFilter])

  const setCategory = (value) => {
    const next = new URLSearchParams(params)
    if (value) next.set('category', value)
    else next.delete('category')
    setParams(next)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900">Products</h1>
          <p className="mt-2 text-slate-600">Browse premade itineraries and travel packs.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory('')}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${!category ? 'bg-primary-600 text-white' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'}`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${category === c ? 'bg-primary-600 text-white' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center">
          <div className="inline-block h-10 w-10 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" />
          <p className="mt-4 text-slate-600">Loading products…</p>
        </div>
      ) : error ? (
        <div className="mt-8 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      ) : products.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-slate-700">No products found.</p>
          <p className="mt-1 text-sm text-slate-500">Try a different search or category.</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  )
}

