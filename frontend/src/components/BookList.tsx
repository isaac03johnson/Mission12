import { useEffect, useState } from 'react'
import type { Book } from '../types/Book'

interface BookApiResponse {
  Books: Book[]
  TotalNumBooks: number
}

function BookList() {
  const [books, setBooks] = useState<Book[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)
  const [totalBooks, setTotalBooks] = useState(0)
  const [sortOrder, setSortOrder] = useState('asc')

  useEffect(() => {
    const fetchBooks = async () => {
      const response = await fetch(
        `http://localhost:5162/Books?pageSize=${pageSize}&pageNum=${currentPage}&sortOrder=${sortOrder}`
      )

      const data: BookApiResponse = await response.json()
      setBooks(data.Books)
      setTotalBooks(data.TotalNumBooks)
    }

    fetchBooks()
  }, [currentPage, pageSize, sortOrder])

  const totalPages = Math.ceil(totalBooks / pageSize)

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Online Bookstore</h1>

      <div className="row mb-4">
        <div className="col-md-3">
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

        <div className="col-md-3">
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
      </div>

      {books.map((b) => (
        <div className="card mb-3 shadow-sm" key={b.BookID}>
          <div className="card-body">
            <h3 className="card-title">{b.Title}</h3>
            <p className="card-text mb-1"><strong>Author:</strong> {b.Author}</p>
            <p className="card-text mb-1"><strong>Publisher:</strong> {b.Publisher}</p>
            <p className="card-text mb-1"><strong>ISBN:</strong> {b.ISBN}</p>
            <p className="card-text mb-1"><strong>Classification:</strong> {b.Classification}</p>
            <p className="card-text mb-1"><strong>Category:</strong> {b.Category}</p>
            <p className="card-text mb-1"><strong>Pages:</strong> {b.PageCount}</p>
            <p className="card-text"><strong>Price:</strong> ${b.Price.toFixed(2)}</p>
          </div>
        </div>
      ))}

      <nav>
        <ul className="pagination">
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

          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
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
  )
}

export default BookList