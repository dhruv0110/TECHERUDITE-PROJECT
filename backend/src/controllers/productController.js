import Product from '../models/Product.js'
import Category from '../models/Category.js'

export const createProduct = async (req, res) => {
  try {
    const { name, description, quantity, categories } = req.body

    const existingProduct = await Product.findOne({ name: name.trim() })
    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: 'A product with this name already exists'
      })
    }

    if (categories && categories.length > 0) {
      const validCategories = await Category.find({ _id: { $in: categories } })
      if (validCategories.length !== categories.length) {
        return res.status(400).json({
          success: false,
          message: 'One or more invalid category IDs provided'
        })
      }
    }

    const product = await Product.create({
      name: name.trim(),
      description,
      quantity,
      categories
    })

    const populatedProduct = await Product.findById(product._id).populate('categories', 'name')

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: populatedProduct
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'A product with this name already exists'
      })
    }
    res.status(500).json({
      success: false,
      message: 'Error creating product',
      error: error.message
    })
  }
}

export const getProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10
    const search = req.query.search || ''
    const categories = req.query.categories ? req.query.categories.split(',') : []

    const skip = (page - 1) * limit
    let query = {}
    if (search) {
      query.name = { $regex: search, $options: 'i' }
    }

    if (categories.length > 0) {
      query.categories = { $in: categories }
    }

    const [products, total] = await Promise.all([
      Product.find(query)
        .populate('categories', 'name')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Product.countDocuments(query)
    ])

    const totalPages = Math.ceil(total / limit)

    res.json({
      success: true,
      data: products,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message
    })
  }
}

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('categories', 'name description')

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      })
    }

    res.json({
      success: true,
      data: product
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching product',
      error: error.message
    })
  }
}

export const updateProduct = async (req, res) => {
  try {
    const { name, description, quantity, categories } = req.body

    if (name) {
      const existingProduct = await Product.findOne({
        name: name.trim(),
        _id: { $ne: req.params.id }
      })
      if (existingProduct) {
        return res.status(400).json({
          success: false,
          message: 'A product with this name already exists'
        })
      }
    }

    const updateData = {}
    if (name) updateData.name = name.trim()
    if (description !== undefined) updateData.description = description
    if (quantity !== undefined) updateData.quantity = quantity
    if (categories) updateData.categories = categories

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('categories', 'name')

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      })
    }

    res.json({
      success: true,
      message: 'Product updated successfully',
      data: product
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'A product with this name already exists'
      })
    }
    res.status(500).json({
      success: false,
      message: 'Error updating product',
      error: error.message
    })
  }
}

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      })
    }

    res.json({
      success: true,
      message: 'Product deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting product',
      error: error.message
    })
  }
}
