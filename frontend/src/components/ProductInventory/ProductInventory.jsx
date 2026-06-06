import './ProductInventory.css'

function ProductInventory({ children }) {
  return (
    <div className="card shadow-sm h-100">
      <div className="card-header bg-white border-bottom">
        <h5 className="card-title mb-0">Product Inventory</h5>
      </div>
      <div className="card-body">
        {children}
      </div>
    </div>
  )
}

export default ProductInventory
