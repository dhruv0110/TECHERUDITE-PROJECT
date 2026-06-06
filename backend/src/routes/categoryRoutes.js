import express from 'express'
import { getAllCategories, getCategoryById } from '../controllers/categoryController.js'
import { asyncHandler } from '../middleware/validator.js'

const router = express.Router()

router.get('/', asyncHandler(getAllCategories))
router.get('/:id', asyncHandler(getCategoryById))

export default router
