import Product from '../models/Product.js'

export async function getProducts(req, res, next) {
  try {
    const { q, category } = req.query
    const filter = {}
    if (category) filter.category = category
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { destination: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } },
      ]
    }

    const products = await Product.find(filter).sort({ createdAt: -1 }).lean()
    res.json({ products })
  } catch (err) {
    next(err)
  }
}

export async function getProductById(req, res, next) {
  try {
    const product = await Product.findById(req.params.id).lean()
    if (!product) return res.status(404).json({ message: 'Product not found.' })
    res.json({ product })
  } catch (err) {
    next(err)
  }
}

