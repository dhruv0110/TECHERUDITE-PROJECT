# Quick Setup Guide

## Step-by-Step Installation

### 1. Install MongoDB (if not already installed)

**Windows:** Download from https://www.mongodb.com/try/download/community

**Or use MongoDB Atlas (Cloud):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account and cluster
3. Get your connection string

### 2. Backend Setup

```bash
cd backend
npm install

# Create .env file
# For local MongoDB:
echo PORT=5000 > .env
echo MONGODB_URI=mongodb://localhost:27017/inventory-system >> .env

# OR for MongoDB Atlas:
echo PORT=5000 > .env
echo MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/inventory-system >> .env

# Seed categories (IMPORTANT - do this first!)
npm run seed

# Start backend
npm run dev
```

Backend runs on `http://localhost:5000`

### 3. Frontend Setup (new terminal)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`

## What to Expect

**Backend Terminal:**
```
MongoDB connected: localhost
Server running on port 5000
```

**Frontend Browser:**
- Opens automatically at `http://localhost:3000`
- Shows the Product Inventory System

**After Seeding:**
```
Connected to MongoDB
Cleared existing categories
Successfully seeded 10 categories:
 - Electronics
 - Clothing
 - Books
 ...
```

## Testing the Application

1. Add a product:
   - Name: "Laptop"
   - Description: "High-performance laptop"
   - Quantity: 15
   - Categories: Select "Electronics"

2. Try the features:
   - Search products
   - Filter by categories
   - Navigate pagination
   - Delete products

## Common Issues

**"MongoDB connection failed"**
- Make sure MongoDB is running
- Check your MONGODB_URI in .env

**"Port already in use"**
- Change PORT in backend/.env

**"npm install fails"**
- Run: `npm cache clean --force`
- Delete node_modules and try again
