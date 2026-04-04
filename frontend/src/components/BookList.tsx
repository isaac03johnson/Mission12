import { useEffect, useState } from 'react'
import type { Book } from '../types/Book'
import { useCart } from '../context/CartContext'
import CartSummary from './CartSummary'

interface BookApiResponse {
  Books: Book[]
  TotalNumBooks: number
}

function BookList() {
  const [books, setBooks] = useState<Book[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [selectedCategory, setSelectedCategory] = useState(
    sessionStorage.getItem('selectedCategory') || 'All'
  )
  const [currentPage, setCurrentPage] = useState(
    Number(sessionStorage.getItem('currentPage')) || 1
  )
  const [pageSize, setPageSize] = useState(
    Number(sessionStorage.getItem('pageSize')) || 5
  )
  const [totalBooks, setTotalBooks] = useState(0)
  const [sortOrder, setSortOrder] = useState(
    sessionStorage.getItem('sortOrder') || 'asc'
  )

  const { addToCart } = useCart()

  useEffect(() => {
    sessionStorage.setItem('selectedCategory', selectedCategory)
    sessionStorage.setItem('currentPage', currentPage.toString())
    sessionStorage.setItem('pageSize', pageSize.toString())
    sessionStorage.setItem('sortOrder', sortOrder)
  }, [selectedCategory, currentPage, pageSize, sortOrder])

  useEffect(() => {
    const fetchCategories = async () => {
      const response = await fetch('https://books-johnson-backend-cgfgfrdga2a4grhb.francecentral-01.azurewebsites.net/Books/Categories')
      const data: string[] = await response.json()
      setCategories(data)
    }

    fetchCategories()
  }, [])

  useEffect(() => {
    const fetchBooks = async () => {
      const response = await fetch(
        `https://books-johnson-backend-cgfgfrdga2a4grhb.francecentral-01.azurewebsites.net/Books?pageSize=${pageSize}&pageNum=${currentPage}&sortOrder=${sortOrder}&category=${selectedCategory}`
      )

      const data: BookApiResponse = await response.json()
      setBooks(data.Books)
      setTotalBooks(data.TotalNumBooks)
    }

    fetchBooks()
  }, [currentPage, pageSize, sortOrder, selectedCategory])

  const totalPages = Math.ceil(totalBooks / pageSize)

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        <div className="col-lg-2 mb-4">
          <div className="accordion" id="categoryAccordion">
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#categoryCollapse"
                >
                  Categories
                </button>
              </h2>
              <div
                id="categoryCollapse"
                className="accordion-collapse collapse show"
              >
                <div className="accordion-body">
                  <button
                    className={`btn btn-sm mb-2 w-100 ${
                      selectedCategory === 'All' ? 'btn-primary' : 'btn-outline-primary'
                    }`}
                    onClick={() => {
                      setSelectedCategory('All')
                      setCurrentPage(1)
                    }}
                  >
                    All
                  </button>

                  {categories.map((cat) => (
                    <button
                      key={cat}
                      className={`btn btn-sm mb-2 w-100 ${
                        selectedCategory === cat ? 'btn-primary' : 'btn-outline-primary'
                      }`}
                      onClick={() => {
                        setSelectedCategory(cat)
                        setCurrentPage(1)
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-7">
          <h1 className="mb-4">Online Bookstore</h1>

          <div className="row mb-4">
            <div className="col-md-4">
              <label className="form-label">Results per page</label>
              <select
                className="form-select"
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value))
                  setCurrentPage(1)
                }}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={15}>15</option>
                <option value={20}>20</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Sort by title</label>
              <select
                className="form-select"
                value={sortOrder}
                onChange={(e) => {
                  setSortOrder(e.target.value)
                  setCurrentPage(1)
                }}
              >
                <option value="asc">A to Z</option>
                <option value="desc">Z to A</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Selected Category</label>
              <div className="form-control bg-light">{selectedCategory}</div>
            </div>
          </div>

          {books.map((b) => (
            <div className="card mb-3 shadow-sm" key={b.BookID}>
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-md-9">
                    <h3 className="card-title">{b.Title}</h3>
                    <p className="card-text mb-1"><strong>Author:</strong> {b.Author}</p>
                    <p className="card-text mb-1"><strong>Publisher:</strong> {b.Publisher}</p>
                    <p className="card-text mb-1"><strong>ISBN:</strong> {b.ISBN}</p>
                    <p className="card-text mb-1"><strong>Classification:</strong> {b.Classification}</p>
                    <p className="card-text mb-1"><strong>Category:</strong> {b.Category}</p>
                    <p className="card-text mb-1"><strong>Pages:</strong> {b.PageCount}</p>
                    <p className="card-text"><strong>Price:</strong> ${b.Price.toFixed(2)}</p>
                  </div>

                  <div className="col-md-3 text-md-end">
                    <button
                      className="btn btn-success"
                      onClick={() => addToCart(b)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <nav>
            <ul className="pagination flex-wrap">
              <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                <button
                  className="page-link"
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  Previous
                </button>
              </li>

              {[...Array(totalPages)].map((_, i) => (
                <li
                  key={i + 1}
                  className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}
                >
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}

              <li className={`page-item ${currentPage === totalPages || totalPages === 0 ? 'disabled' : ''}`}>
                <button
                  className="page-link"
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div className="col-lg-3">
          <CartSummary />
        </div>
      </div>
    </div>
  )
}

export default BookList