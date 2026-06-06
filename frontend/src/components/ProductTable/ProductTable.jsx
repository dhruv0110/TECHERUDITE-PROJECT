import { formatDate } from '../../utils/formatters'
import './ProductTable.css'

function ProductTable({ products, loading, onDelete, deletingId }) {
  const getQuantityBadgeClass = (quantity) => {
    if (quantity > 10) return 'bg-success'
    if (quantity > 0) return 'bg-warning text-dark'
    return 'bg-danger'
  }

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary mb-3" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="text-muted mb-0">Loading products...</p>
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-5">
        <div className="display-1 mb-3">📦</div>
        <h5 className="text-muted">No products found</h5>
        <p className="text-muted mb-0">Add your first product to get started</p>
      </div>
    )
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th>Product Name</th>
            <th>Categories</th>
            <th>Quantity</th>
            <th className="d-none d-md-table-cell">Added On</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id}>
              <td>
                <div className="fw-semibold">{product.name}</div>
                {product.description && (
                  <small className="text-muted d-block">{product.description}</small>
                )}
              </td>
              <td>
                <div className="d-flex flex-wrap gap-1">
                  {product.categories.map((cat) => (
                    <span key={cat._id} className="badge bg-primary">
                      {cat.name}
                    </span>
                  ))}
                </div>
              </td>
              <td>
                <span className={`badge ${getQuantityBadgeClass(product.quantity)}`}>
                  {product.quantity} units
                </span>
              </td>
              <td className="d-none d-md-table-cell">
                <small className="text-muted">{formatDate(product.createdAt)}</small>
              </td>
              <td className="text-end">
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => onDelete(product._id, product.name)}
                  disabled={deletingId === product._id}
                >
                  {deletingId === product._id ? (
                    <span className="spinner-border spinner-border-sm" role="status"></span>
                  ) : (
                    <>
                      <span className="d-none d-sm-inline me-1">🗑️</span>
                      <span>Delete</span>
                    </>
                  )}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ProductTable
