import mongoose from 'mongoose'

export const connectToDb = async () => {
  console.log('Starting DB connection...')
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/food'
  await mongoose.connect(mongoUri)
  console.log('Connected to DB')
}

export default connectToDb
