import Order from '../models/Order.js'
import Product from '../models/Product.js'
import { createRazorpayOrder, hasRazorpayKeys, verifyRazorpaySignature } from '../services/paymentService.js'

export async function createOrder(req, res, next) {
  try {
    const userId = req.user.id
    const { productId } = req.body
    if (!productId) return res.status(400).json({ message: 'productId is required' })

    const product = await Product.findById(productId).lean()
    if (!product) return res.status(404).json({ message: 'Product not found.' })

    const baseAmount = product.price
    const finalAmount = product.discount
      ? Math.round(baseAmount * (1 - product.discount / 100))
      : baseAmount

    const amountInPaise = finalAmount * 100
    const razorpayOrder = await createRazorpayOrder(amountInPaise, `prod_${product._id}_${Date.now()}`)

    const order = await Order.create({
      userId,
      productId: product._id,
      amount: finalAmount,
      paymentId: '',
      status: 'created',
      razorpayOrderId: razorpayOrder.id,
    })

    res.status(201).json({
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      key: process.env.RAZORPAY_KEY_ID || 'rzp_test_key',
      fake: !hasRazorpayKeys || razorpayOrder.fake,
      orderDbId: order._id,
    })
  } catch (err) {
    next(err)
  }
}

export async function createCustomOrder(req, res, next) {
  try {
    const userId = req.user.id
    const { amount } = req.body
    const numAmount = Number(amount)
    if (!numAmount || numAmount <= 0) return res.status(400).json({ message: 'Valid amount is required' })

    const amountInPaise = Math.round(numAmount * 100)
    const razorpayOrder = await createRazorpayOrder(amountInPaise, `custom_${Date.now()}`)

    const order = await Order.create({
      userId,
      productId: undefined,
      amount: numAmount,
      paymentId: '',
      status: 'created',
      razorpayOrderId: razorpayOrder.id,
    })

    res.status(201).json({
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      key: process.env.RAZORPAY_KEY_ID || 'rzp_test_key',
      fake: !hasRazorpayKeys || razorpayOrder.fake,
      orderDbId: order._id,
    })
  } catch (err) {
    next(err)
  }
}

export async function verifyPayment(req, res, next) {
  try {
    const userId = req.user.id
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderDbId,
    } = req.body

    if (!razorpay_order_id || !razorpay_payment_id || !orderDbId) {
      return res.status(400).json({ message: 'Missing payment details.' })
    }

    const valid = verifyRazorpaySignature({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature,
    })

    const order = await Order.findOne({ _id: orderDbId, userId })
    if (!order) return res.status(404).json({ message: 'Order not found.' })

    order.paymentId = razorpay_payment_id
    order.status = valid ? 'paid' : 'failed'
    order.date = new Date()
    await order.save()

    res.json({ success: valid, status: order.status, orderId: order._id })
  } catch (err) {
    next(err)
  }
}

