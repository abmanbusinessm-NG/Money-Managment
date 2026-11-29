import express from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const router = express.Router()

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' })
}

// @route   POST /api/auth/register
router.post('/register', async (req, res) => {
  // TODO: Implement registration
  // - Check if user exists
  // - Create user
  // - Return token + user data
  res.status(501).json({ message: 'Register endpoint - implement me' })
})

// @route   POST /api/auth/login
router.post('/login', async (req, res) => {
  // TODO: Implement login
  // - Find user by email
  // - Check password with matchPassword()
  // - Return token + user data
  res.status(501).json({ message: 'Login endpoint - implement me' })
})

export default router
