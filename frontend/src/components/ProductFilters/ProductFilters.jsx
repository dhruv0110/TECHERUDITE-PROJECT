import Select from 'react-select'
import './ProductFilters.css'
import '../Form.css'

function ProductFilters({
  searchTerm,
  onSearchChange,
  categories,
  selectedCategories,
  onCategoryChange
}) {
  return (
    <div className="row g-3 mb-4">
      <div className="col-md-6">
        <label className="form-label mb-2">Search Products</label>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="form-control"
          placeholder="Search by name..."
        />
      </div>

      <div className="col-md-6">
        <label className="form-label mb-2">Filter by Categories</label>
        <Select
          isMulti
          options={categories}
          value={selectedCategories}
          onChange={onCategoryChange}
          placeholder="All categories"
          className="react-select-container"
          classNamePrefix="react-select"
          isClearable
        />
      </div>
    </div>
  )
}

export default ProductFilters
