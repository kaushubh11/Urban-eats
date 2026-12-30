import mongoose from 'mongoose'

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    console.warn('MONGODB_URI is not set, so the server is running without a database.')
    return
  }
  await mongoose.connect(uri)
  console.log('Connected to MongoDB')
}
