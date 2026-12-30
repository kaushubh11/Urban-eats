import express from 'express'
import mongoose from 'mongoose'
import { connectDatabase } from './config/db.js'

const app = express()
const port = process.env.PORT || 5000

app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'not connected' })
})

try {
  await connectDatabase()
} catch (error) {
  console.error('Could not connect to MongoDB:', error.message)
  process.exit(1)
}

app.listen(port, () => console.log(`API running on http://localhost:${port}`))
