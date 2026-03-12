import { useEffect, useState } from 'react'

export function useRazorpay() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (document.getElementById('razorpay-js')) {
      setLoaded(true)
      return
    }
    const script = document.createElement('script')
    script.id = 'razorpay-js'
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => setLoaded(true)
    script.onerror = () => setLoaded(false)
    document.body.appendChild(script)
  }, [])

  return loaded
}

