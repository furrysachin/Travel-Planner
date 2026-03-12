import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { paymentApi } from '../services/api'
import { useRazorpay } from '../hooks/useRazorpay'

function formatPrice(n) {
  if (typeof n !== 'number') return ''
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
}

export default function ProductCard({ product }) {
  const navigate = useNavigate()
  const auth = useSelector((s) => s.auth)
  const razorpayReady = useRazorpay()
  const discounted =
    typeof product.price === 'number' && typeof product.discount === 'number'
      ? Math.round(product.price * (1 - product.discount / 100))
      : null

  const handleBuyNow = async () => {
    if (!auth.token) {
      navigate('/login?mode=login', { state: { from: `/products` } })
      return
    }
    try {
      const order = await paymentApi.createOrder(product._id)
      if (order.fake || !razorpayReady || typeof window.Razorpay === 'undefined') {
        // Dev fallback: mark as paid without real checkout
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
        description: product.title,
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
        theme: {
          color: '#16a34a',
        },
      }
      const rzp = new window.Razorpay(options)
      rzp.open()
    } catch (err) {
      alert(err.message || 'Payment failed')
    }
  }

  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.discount > 0 && (
          <div className="absolute left-4 top-4 rounded-full bg-accent-200 px-3 py-1 text-xs font-semibold text-slate-900">
            {product.discount}% OFF
          </div>
        )}
      </div>

      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary-700">{product.category}</p>
        <h3 className="mt-1 text-base font-semibold text-slate-900">{product.title}</h3>
        <p className="mt-1 text-sm text-slate-600">{product.destination} • {product.days} days</p>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            {discounted !== null ? (
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-slate-900">{formatPrice(discounted)}</span>
                <span className="text-sm text-slate-400 line-through">{formatPrice(product.price)}</span>
              </div>
            ) : (
              <span className="text-lg font-bold text-slate-900">{formatPrice(product.price)}</span>
            )}
            <p className="text-xs text-slate-500">per itinerary</p>
          </div>

          <button
            type="button"
            onClick={handleBuyNow}
            className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
            disabled={!razorpayReady && !window.Razorpay}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  )
}

