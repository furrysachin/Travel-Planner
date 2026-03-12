import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

function signToken(user) {
  const secret = process.env.JWT_SECRET || 'dev_secret_change_me'
  return jwt.sign(
    { email: user.email, role: user.role || 'user' },
    secret,
    { subject: String(user._id), expiresIn: '7d' },
  )
}

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' })

    const existing = await User.findOne({ email: String(email).toLowerCase().trim() }).lean()
    if (existing) return res.status(409).json({ message: 'Email already exists.' })

    const passwordHash = await bcrypt.hash(String(password), 10)
    const user = await User.create({
      name: name || '',
      email: String(email).toLowerCase().trim(),
      passwordHash,
      role: 'user',
    })
    const token = signToken(user)
    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } })
  } catch (err) {
    next(err)
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' })

    const user = await User.findOne({ email: String(email).toLowerCase().trim() })
    if (!user) return res.status(401).json({ message: 'Invalid credentials.' })

    const ok = await bcrypt.compare(String(password), user.passwordHash)
    if (!ok) return res.status(401).json({ message: 'Invalid credentials.' })

    const token = signToken(user)
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } })
  } catch (err) {
    next(err)
  }
}

