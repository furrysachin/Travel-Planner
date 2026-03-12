import Razorpay from 'razorpay'
import crypto from 'crypto'

const keyId = process.env.RAZORPAY_KEY_ID || ''
const keySecret = process.env.RAZORPAY_KEY_SECRET || ''

export const hasRazorpayKeys = Boolean(keyId && keySecret)

let razorpay = null
if (hasRazorpayKeys) {
  razorpay = new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  })
}

export async function createRazorpayOrder(amountInPaise, receiptId) {
  if (!hasRazorpayKeys || !razorpay) {
    // Dev fallback: pretend we created an order
    return {
      id: `fake_order_${Date.now()}`,
      amount: amountInPaise,
      currency: 'INR',
      fake: true,
    }
  }

  const order = await razorpay.orders.create({
    amount: amountInPaise,
    currency: 'INR',
    receipt: receiptId,
  })
  return { ...order, fake: false }
}

export function verifyRazorpaySignature({ orderId, paymentId, signature }) {
  if (!hasRazorpayKeys) {
    // Dev fallback: always "valid"
    return true
  }
  const body = `${orderId}|${paymentId}`
  const expected = crypto
    .createHmac('sha256', keySecret)
    .update(body.toString())
    .digest('hex')
  return expected === signature
}

