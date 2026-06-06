import { useEffect } from 'react'
import Select from 'react-select'
import './ProductForm.css'
import '../Form.css'
import '../ProductInventory/ProductInventory.css'

function ProductForm({
  formData,
  formErrors,
  serverErrors,
  submitting,
  categories,
  selectedCategories,
  onInputChange,
  onCategoryChange,
  onSubmit,
  getServerFieldError
}) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && !submitting) {
        onInputChange({ target: { name: 'reset' } })
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [submitting])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-white border-bottom">
        <h5 className="card-title mb-0">Add New Product</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-12">
              <label className="form-label">Product Name <span className="text-danger">*</span></label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={onInputChange}
                className={`form-control ${formErrors.name || getServerFieldError('name') ? 'is-invalid' : ''}`}
                placeholder="Enter product name"
                disabled={submitting}
                autoFocus
              />
              {(formErrors.name || getServerFieldError('name')) && (
                <div className="invalid-feedback d-block">
                  {formErrors.name || getServerFieldError('name')}
                </div>
              )}
            </div>

            <div className="col-12">
              <label className="form-label">Quantity <span className="text-danger">*</span></label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={onInputChange}
                className={`form-control ${formErrors.quantity || getServerFieldError('quantity') ? 'is-invalid' : ''}`}
                placeholder="0"
                min="0"
                disabled={submitting}
              />
              {(formErrors.quantity || getServerFieldError('quantity')) && (
                <div className="invalid-feedback d-block">
                  {formErrors.quantity || getServerFieldError('quantity')}
                </div>
              )}
            </div>

            <div className="col-12">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={onInputChange}
                className="form-control"
                placeholder="Enter product description (optional)"
                disabled={submitting}
                rows={3}
              />
              {getServerFieldError('description') && (
                <div className="invalid-feedback d-block">{getServerFieldError('description')}</div>
              )}
            </div>

            <div className="col-12">
              <label className="form-label">Categories <span className="text-danger">*</span></label>
              <Select
                isMulti
                options={categories}
                value={selectedCategories}
                onChange={onCategoryChange}
                placeholder="Select categories..."
                className="react-select-container"
                classNamePrefix="react-select"
                isDisabled={submitting}
                noOptionsMessage={() => 'Loading categories...'}
              />
              {(formErrors.categories || getServerFieldError('categories')) && (
                <div className="invalid-feedback d-block">
                  {formErrors.categories || getServerFieldError('categories')}
                </div>
              )}
            </div>

            <div className="col-12">
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Adding Product...
                  </>
                ) : (
                  <>
                    <span className="me-1">+</span>
                    Add Product
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ProductForm
