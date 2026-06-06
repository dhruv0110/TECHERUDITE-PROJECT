# 📦 Product Inventory System

A full-stack Product Inventory Management System built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## 🚀 Features

### Product Management
- **Add Products** - Create products with name, description, quantity, and multiple categories
- **Delete Products** - Remove products with confirmation dialog
- **Real-time Validation** - Client-side and server-side validation with immediate feedback
- **Unique Product Names** - Duplicate product names are not allowed

### Product Listing & Display
- **Paginated Display** - Configurable items per page (5, 10, 20, 50 options)
- **Status Indicators** - Color-coded quantity badges (Green: >10, Yellow: 1-10, Red: 0)
- **Category Tags** - Visual category badges with gradient styling
- **Responsive Table** - Hides "Added On" column on mobile for better UX

### Search & Filters
- **Real-time Search** - Debounced search by product name (500ms delay)
- **Multi-select Category Filter** - Filter products by multiple categories
- **Independent Filters** - Form categories and filter categories are separate

### User Experience
- **Bootstrap UI** - Modern, responsive interface using Bootstrap 5
- **Toast Notifications** - Success/error messages with auto-dismiss
- **Loading States** - Spinners for async operations
- **Form Reset** - Auto-clears form after successful submission
- **Keyboard Support** - ESC key to reset form

## 📁 Project Structure

```
TECHERUDITE-PROJECT/
├── frontend/                      # React + Vite Application
│   ├── src/
│   │   ├── components/           # React Components
│   │   │   ├── Header/          # App header component
│   │   │   │   ├── Header.jsx
│   │   │   │   └── Header.css
│   │   │   ├── Notification/    # Alert/toast messages
│   │   │   │   ├── Notification.jsx
│   │   │   │   └── Notification.css
│   │   │   ├── ProductForm/     # Add product form
│   │   │   │   ├── ProductForm.jsx
│   │   │   │   └── ProductForm.css
│   │   │   ├── ProductInventory/# Product list wrapper
│   │   │   │   ├── ProductInventory.jsx
│   │   │   │   └── ProductInventory.css
│   │   │   ├── ProductFilters/  # Search & filter controls
│   │   │   │   ├── ProductFilters.jsx
│   │   │   │   └── ProductFilters.css
│   │   │   ├── ProductTable/    # Product table display
│   │   │   │   ├── ProductTable.jsx
│   │   │   │   └── ProductTable.css
│   │   │   ├── Pagination/      # Pagination controls
│   │   │   │   ├── Pagination.jsx
│   │   │   │   └── Pagination.css
│   │   │   └── Form.css         # Shared form styles
│   │   ├── services/            # API services
│   │   │   └── api.js           # Axios instance
│   │   ├── utils/               # Utility functions
│   │   │   ├── formatters.js    # Date formatting
│   │   │   └── validators.js    # Form validation
│   │   ├── App.jsx              # Main app component
│   │   ├── App.css              # Global styles
│   │   └── main.jsx             # Entry point
│   ├── package.json
│   └── .env.example             # Environment variables template
│
└── backend/                      # Express.js API
    ├── src/
    │   ├── config/
    │   │   └── database.js      # MongoDB connection
    │   ├── controllers/         # Business logic
    │   │   ├── productController.js
    │   │   └── categoryController.js
    │   ├── models/              # Mongoose schemas
    │   │   ├── Product.js
    │   │   └── Category.js
    │   ├── routes/              # API routes
    │   │   ├── productRoutes.js
    │   │   └── categoryRoutes.js
    │   ├── middleware/          # Custom middleware
    │   │   ├── validator.js
    │   │   └── errorHandler.js
    │   ├── seeders/             # Database seeders
    │   │   └── categorySeeder.js
    │   └── server.js            # Entry point
    ├── package.json
    └── .env.example             # Environment variables template
```

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **express-validator** - Request validation

### Frontend
- **React.js** - UI library
- **Vite** - Build tool and dev server
- **Bootstrap 5** - CSS framework for responsive design
- **Axios** - HTTP client
- **React Select** - Multi-select dropdown component

## 📋 Prerequisites

Before running this project, ensure you have:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
  - Or use MongoDB Atlas (cloud version)

## 🔧 Installation & Setup

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB URI
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/inventory-system
#
# For MongoDB Atlas:
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/inventory-system

# Seed categories into database
npm run seed

# Start backend server
npm run dev
```

Backend will run on `http://localhost:5000`

### 2. Frontend Setup

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Start Vite dev server
npm run dev
```

Frontend will run on `http://localhost:3000`

## 📡 API Endpoints

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products (with pagination & filters) |
| GET | `/api/products/:id` | Get single product |
| POST | `/api/products` | Create new product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

### Categories

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | Get all categories |
| GET | `/api/categories/:id` | Get single category |

### Query Parameters (Products)

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | number | 1 | Page number |
| `limit` | number | 10 | Items per page |
| `search` | string | - | Search by product name |
| `categories` | string | - | Comma-separated category IDs |

## 🔐 Validation Rules

### Product
- **name**: Required, unique, 2-100 characters
- **description**: Optional, max 500 characters
- **quantity**: Required, non-negative integer
- **categories**: Required, at least one category

### Response Format
- Success: `{ data: {...}, pagination: {...} }`
- Error: `{ errors: [{ field, message }] }`

## 🎨 Component Architecture

The frontend follows a modular component structure:

```
App.jsx
├── Header
├── Notification
├── ProductForm
├── ProductInventory
│   ├── ProductFilters
│   ├── ProductTable
│   └── Pagination
└── (Services & Utils)
```

### State Management
- **App.jsx** holds all state and passes props down
- Form state is isolated from filter state
- Each component handles its own UI state

### Styling
- Bootstrap 5 for layout and responsive design
- Custom CSS for brand colors and animations
- Component-scoped CSS files

## Available Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with auto-reload
- `npm run seed` - Seed categories into database

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/inventory-system
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## 📝 License

This project is open source and available under the MIT License.
