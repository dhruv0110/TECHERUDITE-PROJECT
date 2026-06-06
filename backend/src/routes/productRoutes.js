import express from 'express'
import { body, param } from 'express-validator'
import { validate, asyncHandler } from '../middleware/validator.js'
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} from '../controllers/productController.js'

const router = express.Router()

const createProductValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Product name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2-100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
  body('quantity')
    .notEmpty().withMessage('Quantity is required')
    .isInt({ min: 0 }).withMessage('Quantity must be a non-negative integer'),
  body('categories')
    .isArray({ min: 1 }).withMessage('At least one category is required')
    .custom((categories) => {
      return categories.every(cat =>
        cat && typeof cat === 'string' && /^[0-9a-fA-F]{24}$/.test(cat)
      )
    }).withMessage('Invalid category IDs format')
]

const updateProductValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2-100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
  body('quantity')
    .optional()
    .isInt({ min: 0 }).withMessage('Quantity must be a non-negative integer'),
  body('categories')
    .optional()
    .isArray({ min: 1 }).withMessage('At least one category is required')
]

const idValidation = [
  param('id')
    .isMongoId().withMessage('Invalid product ID format')
]

router.get('/', asyncHandler(getProducts))
router.get('/:id', idValidation, asyncHandler(getProductById))
router.post('/', createProductValidation, validate, asyncHandler(createProduct))
router.put('/:id', idValidation, updateProductValidation, validate, asyncHandler(updateProduct))
router.delete('/:id', idValidation, asyncHandler(deleteProduct))

export default router
