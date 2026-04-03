import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart()

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="alert alert-info">
          Your cart is empty.
        </div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-striped table-bordered align-middle">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.book.BookID}>
                    <td>{item.book.Title}</td>
                    <td>${item.book.Price.toFixed(2)}</td>
                    <td style={{ width: '140px' }}>
                      <input
                        type="number"
                        min="1"
                        className="form-control"
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(item.book.BookID, Number(e.target.value))
                        }
                      />
                    </td>
                    <td>${(item.book.Price * item.quantity).toFixed(2)}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeFromCart(item.book.BookID)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="text-end mb-3">
            <h4>Total: ${cartTotal.toFixed(2)}</h4>
          </div>
        </>
      )}

      <div className="d-flex gap-2">
        <Link to="/" className="btn btn-outline-primary">
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}

export default CartPage