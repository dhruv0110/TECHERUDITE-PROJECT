import { useState, useEffect } from 'react'
import api from './services/api'
import { validateProductForm, getServerFieldError } from './utils/validators'

import Header from './components/Header/Header'
import Notification from './components/Notification/Notification'
import ProductForm from './components/ProductForm/ProductForm'
import ProductInventory from './components/ProductInventory/ProductInventory'
import ProductFilters from './components/ProductFilters/ProductFilters'
import ProductTable from './components/ProductTable/ProductTable'
import Pagination from './components/Pagination/Pagination'

import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [notification, setNotification] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [pagination, setPagination] = useState({
    total: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPrevPage: false
  })

  // Filters state (separate from form state)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterSelectedCategories, setFilterSelectedCategories] = useState([])

  // Form state (separate from filter state)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    quantity: ''
  })
  const [formSelectedCategories, setFormSelectedCategories] = useState([])
  const [formErrors, setFormErrors] = useState({})
  const [serverErrors, setServerErrors] = useState([])

  // Fetch categories on mount
  useEffect(() => {
    fetchCategories()
  }, [])

  // Fetch products whenever filters or page changes
  useEffect(() => {
    if (currentPage === 1) {
      fetchProducts()
    } else {
      setCurrentPage(1)
    }
  }, [filterSelectedCategories, itemsPerPage])

  useEffect(() => {
    fetchProducts()
  }, [currentPage])

  // Debounced search
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (currentPage !== 1) {
        setCurrentPage(1)
      } else {
        fetchProducts()
      }
    }, 500)

    return () => clearTimeout(timeoutId)
  }, [searchTerm])

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories')
      const categoryOptions = response.data.data.map(cat => ({
        value: cat._id,
        label: cat.name
      }))
      setCategories(categoryOptions)
    } catch (error) {
      showNotification('Error loading categories', 'error')
      console.error('Error fetching categories:', error)
    }
  }

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const categoryIds = filterSelectedCategories.map(cat => cat.value).join(',')
      const response = await api.get('/products', {
        params: {
          page: currentPage,
          limit: itemsPerPage,
          search: searchTerm,
          categories: categoryIds
        }
      })

      setProducts(response.data.data)
      setPagination(response.data.pagination)
      setServerErrors([])
    } catch (error) {
      showNotification('Error loading products', 'error')
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 5000)
  }

  const handleInputChange = (e) => {
    if (e.target.name === 'reset') {
      setFormData({ name: '', description: '', quantity: '' })
      setFormErrors({})
      return
    }

    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleFormCategoryChange = (selectedOptions) => {
    setFormSelectedCategories(selectedOptions || [])
  }

  const handleFilterCategoryChange = (selectedOptions) => {
    setFilterSelectedCategories(selectedOptions || [])
  }

  const handleSearchChange = (value) => {
    setSearchTerm(value)
  }

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage)
    setCurrentPage(1) // Reset to first page when changing items per page
  }

  const handleSubmit = async () => {
    const { isValid, errors } = validateProductForm(formData, formSelectedCategories)

    if (!isValid) {
      setFormErrors(errors)
      return
    }

    setSubmitting(true)
    setServerErrors([])

    try {
      await api.post('/products', {
        name: formData.name.trim(),
        description: formData.description.trim(),
        quantity: parseInt(formData.quantity),
        categories: formSelectedCategories.map(cat => cat.value)
      })

      showNotification('Product created successfully!', 'success')
      setFormData({ name: '', description: '', quantity: '' })
      setFormSelectedCategories([])
      fetchProducts()
    } catch (error) {
      if (error.response?.data?.errors) {
        setServerErrors(error.response.data.errors)
        showNotification('Please fix the errors and try again', 'error')
      } else {
        const message = error.response?.data?.message || 'Error creating product'
        showNotification(message, 'error')
      }
      console.error('Error creating product:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) {
      return
    }

    setDeletingId(id)

    try {
      await api.delete(`/products/${id}`)
      showNotification('Product deleted successfully!', 'success')
      fetchProducts()

      if (products.length === 1 && currentPage > 1) {
        setCurrentPage(prev => prev - 1)
      }
    } catch (error) {
      showNotification('Error deleting product', 'error')
      console.error('Error deleting product:', error)
    } finally {
      setDeletingId(null)
    }
  }

  const handleGetServerFieldError = (field) => {
    return getServerFieldError(serverErrors, field)
  }

  return (
    <div className="app">
      <Header />

      <div className="container py-4">
        <Notification notification={notification} />

        <div className="row g-4">
          {/* Product Form Column */}
          <div className="col-lg-4">
            <ProductForm
              formData={formData}
              formErrors={formErrors}
              serverErrors={serverErrors}
              submitting={submitting}
              categories={categories}
              selectedCategories={formSelectedCategories}
              onInputChange={handleInputChange}
              onCategoryChange={handleFormCategoryChange}
              onSubmit={handleSubmit}
              getServerFieldError={handleGetServerFieldError}
            />
          </div>

          {/* Product List Column */}
          <div className="col-lg-8">
            <ProductInventory pagination={pagination}>
              <ProductFilters
                searchTerm={searchTerm}
                onSearchChange={handleSearchChange}
                categories={categories}
                selectedCategories={filterSelectedCategories}
                onCategoryChange={handleFilterCategoryChange}
              />

              <ProductTable
                products={products}
                loading={loading}
                onDelete={handleDelete}
                deletingId={deletingId}
              />

              <Pagination
                pagination={pagination}
                currentPage={currentPage}
                itemsPerPage={itemsPerPage}
                onPageChange={setCurrentPage}
                onItemsPerPageChange={handleItemsPerPageChange}
                loading={loading}
              />
            </ProductInventory>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
