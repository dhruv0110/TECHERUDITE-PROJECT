export const validateProductForm = (formData, selectedCategories) => {
  const errors = {}

  if (!formData.name.trim()) {
    errors.name = 'Product name is required'
  } else if (formData.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
  }

  if (formData.quantity === '') {
    errors.quantity = 'Quantity is required'
  } else if (parseInt(formData.quantity) < 0) {
    errors.quantity = 'Quantity cannot be negative'
  }

  if (selectedCategories.length === 0) {
    errors.categories = 'At least one category is required'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}

export const getServerFieldError = (serverErrors, field) => {
  const error = serverErrors.find(err => err.field === field)
  return error ? error.message : ''
}
