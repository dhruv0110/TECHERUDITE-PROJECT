import 'dotenv/config'
import mongoose from 'mongoose'
import Category from '../models/Category.js'

const categories = [
  { name: 'Electronics', description: 'Electronic devices and accessories' },
  { name: 'Clothing', description: 'Apparel and fashion items' },
  { name: 'Books', description: 'Books and educational materials' },
  { name: 'Home & Garden', description: 'Home improvement and garden supplies' },
  { name: 'Sports', description: 'Sports equipment and accessories' },
  { name: 'Toys', description: 'Toys and games for all ages' },
  { name: 'Food & Beverages', description: 'Food items and drinks' },
  { name: 'Health & Beauty', description: 'Health and personal care products' },
  { name: 'Automotive', description: 'Car parts and accessories' },
  { name: 'Office Supplies', description: 'Office and stationery items' }
]

const seedCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/inventory-system')
    console.log('Connected to MongoDB')

    await Category.deleteMany({})
    console.log('Cleared existing categories')

    const insertedCategories = await Category.insertMany(categories)
    console.log(`Successfully seeded ${insertedCategories.length} categories:`)
    insertedCategories.forEach(cat => console.log(` - ${cat.name}`))

    process.exit(0)
  } catch (error) {
    console.error('Error seeding categories:', error)
    process.exit(1)
  }
}

seedCategories()
