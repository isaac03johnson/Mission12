import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function CartSummary() {
  const { cartCount, cartTotal } = useCart()

  return (
    <div className="card shadow-sm sticky-top" style={{ top: '1rem' }}>
      <div className="card-body">
        <h4 className="card-title">
          Cart Summary <span className="badge text-bg-primary rounded-pill">{cartCount}</span>
        </h4>
        <p className="mb-2">Items: {cartCount}</p>
        <p className="mb-3">Total: ${cartTotal.toFixed(2)}</p>
        <Link to="/cart" className="btn btn-primary w-100">
          Go to Cart
        </Link>
      </div>
    </div>
  )
}

export default CartSummary