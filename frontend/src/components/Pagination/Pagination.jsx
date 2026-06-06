import './Pagination.css'

const ITEMS_PER_PAGE_OPTIONS = [5, 10, 20, 50]

function Pagination({ pagination, currentPage, itemsPerPage, onPageChange, onItemsPerPageChange, loading }) {
  if (pagination.total === 0) return null

  const maxVisiblePages = 5
  const pages = []

  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
  let endPage = Math.min(pagination.totalPages, startPage + maxVisiblePages - 1)

  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1)
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i)
  }

  const startIndex = (currentPage - 1) * itemsPerPage + 1
  const endIndex = Math.min(currentPage * itemsPerPage, pagination.total)

  return (
    <div className="pagination-wrapper">
      <div className="d-flex justify-content-between justify-content-md-center align-items-center flex-wrap gap-2 mb-3">
        <div className="d-flex align-items-center gap-2">
          <label htmlFor="itemsPerPage" className="text-muted small mb-0">
            Show
          </label>
          <select
            id="itemsPerPage"
            className="form-select form-select-sm"
            style={{ width: 'auto' }}
            value={itemsPerPage}
            onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
            disabled={loading}
          >
            {ITEMS_PER_PAGE_OPTIONS.map(option => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <label className="text-muted small mb-0">
            per page
          </label>
        </div>

        <div className="text-muted small">
          Showing <span className="fw-semibold text-dark">{startIndex}</span> to{' '}
          <span className="fw-semibold text-dark">{endIndex}</span> of{' '}
          <span className="fw-semibold text-dark">{pagination.total}</span> entries
        </div>
      </div>

      {pagination.totalPages > 1 && (
        <nav aria-label="Page navigation">
          <ul className="pagination justify-content-center flex-wrap">
            <li className="page-item">
              <button
                className="page-link"
                onClick={() => onPageChange(1)}
                disabled={!pagination.hasPrevPage || loading}
                aria-label="First"
              >
                <span aria-hidden="true">&laquo;</span>
                <span className="d-none d-sm-inline ms-1">First</span>
              </button>
            </li>
            <li className="page-item">
              <button
                className="page-link"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={!pagination.hasPrevPage || loading}
                aria-label="Previous"
              >
                <span aria-hidden="true">&lsaquo;</span>
                <span className="d-none d-sm-inline ms-1">Previous</span>
              </button>
            </li>

            {startPage > 1 && (
              <li className="page-item disabled">
                <span className="page-link">...</span>
              </li>
            )}

            {pages.map((page) => (
              <li key={page} className={`page-item ${page === currentPage ? 'active' : ''}`}>
                <button
                  className="page-link"
                  onClick={() => onPageChange(page)}
                  disabled={loading}
                  aria-label={`Page ${page}`}
                  aria-current={page === currentPage ? 'page' : undefined}
                >
                  {page}
                </button>
              </li>
            ))}

            {endPage < pagination.totalPages && (
              <li className="page-item disabled">
                <span className="page-link">...</span>
              </li>
            )}

            <li className="page-item">
              <button
                className="page-link"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={!pagination.hasNextPage || loading}
                aria-label="Next"
              >
                <span className="d-none d-sm-inline me-1">Next</span>
                <span aria-hidden="true">&rsaquo;</span>
              </button>
            </li>
            <li className="page-item">
              <button
                className="page-link"
                onClick={() => onPageChange(pagination.totalPages)}
                disabled={!pagination.hasNextPage || loading}
                aria-label="Last"
              >
                <span className="d-none d-sm-inline me-1">Last</span>
                <span aria-hidden="true">&raquo;</span>
              </button>
            </li>
          </ul>
        </nav>
      )}

      {/* Page Info */}
      {pagination.totalPages > 1 && (
        <div className="text-center mt-3">
          <span className="badge bg-light text-dark border">
            Page <span className="fw-bold">{currentPage}</span> of {pagination.totalPages}
          </span>
        </div>
      )}
    </div>
  )
}

export default Pagination
