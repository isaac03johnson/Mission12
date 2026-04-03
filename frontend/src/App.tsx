import { Routes, Route, Link } from 'react-router-dom'
import BookList from './components/BookList'
import CartPage from './pages/CartPage'
import { useCart } from './context/CartContext'

function App() {
  const { cartCount } = useCart()

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link to="/" className="navbar-brand">Mission12 Bookstore</Link>
          <div className="ms-auto">
            <Link to="/cart" className="btn btn-outline-light">
              Cart ({cartCount})
            </Link>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </>
  )
}

export default App