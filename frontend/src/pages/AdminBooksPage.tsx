import { useEffect, useState } from 'react'
import type { Book } from '../types/Book'

interface BookApiResponse {
  Books: Book[]
  TotalNumBooks: number
}

const emptyBook: Book = {
  BookID: 0,
  Title: '',
  Author: '',
  Publisher: '',
  ISBN: '',
  Classification: '',
  Category: '',
  PageCount: 0,
  Price: 0,
}

function AdminBooksPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [formData, setFormData] = useState<Book>(emptyBook)
  const [isEditing, setIsEditing] = useState(false)

  const fetchBooks = async () => {
    const response = await fetch('https://books-johnson-backend-cgfgfrdga2a4grhb.francecentral-01.azurewebsites.net/Books?pageSize=1000&pageNum=1')
    const data: BookApiResponse = await response.json()
    setBooks(data.Books)
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === 'PageCount' || name === 'Price' || name === 'BookID'
          ? Number(value)
          : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (isEditing) {
      await fetch(`https://books-johnson-backend-cgfgfrdga2a4grhb.francecentral-01.azurewebsites.net/Books/${formData.BookID}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
    } else {
      const bookToSend = { ...formData }
      await fetch('https://books-johnson-backend-cgfgfrdga2a4grhb.francecentral-01.azurewebsites.net/Books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookToSend),
      })
    }

    setFormData(emptyBook)
    setIsEditing(false)
    fetchBooks()
  }

  const handleEdit = (book: Book) => {
    setFormData(book)
    setIsEditing(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id: number) => {
    await fetch(`https://books-johnson-backend-cgfgfrdga2a4grhb.francecentral-01.azurewebsites.net/Books/${id}`, {
      method: 'DELETE',
    })

    fetchBooks()
  }

  const handleCancel = () => {
    setFormData(emptyBook)
    setIsEditing(false)
  }

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Admin Books</h1>

      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h3>{isEditing ? 'Edit Book' : 'Add Book'}</h3>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <input className="form-control" name="Title" placeholder="Title" value={formData.Title} onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <input className="form-control" name="Author" placeholder="Author" value={formData.Author} onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <input className="form-control" name="Publisher" placeholder="Publisher" value={formData.Publisher} onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <input className="form-control" name="ISBN" placeholder="ISBN" value={formData.ISBN} onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <input className="form-control" name="Classification" placeholder="Classification" value={formData.Classification} onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <input className="form-control" name="Category" placeholder="Category" value={formData.Category} onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <input className="form-control" name="PageCount" type="number" placeholder="Pages" value={formData.PageCount} onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <input className="form-control" name="Price" type="number" step="0.01" placeholder="Price" value={formData.Price} onChange={handleChange} required />
              </div>
            </div>

            <div className="mt-3 d-flex gap-2">
              <button className="btn btn-primary" type="submit">
                {isEditing ? 'Update Book' : 'Add Book'}
              </button>

              {isEditing && (
                <button className="btn btn-secondary" type="button" onClick={handleCancel}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-striped align-middle">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Category</th>
              <th>Price</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.BookID}>
                <td>{book.Title}</td>
                <td>{book.Author}</td>
                <td>{book.Category}</td>
                <td>${book.Price.toFixed(2)}</td>
                <td className="d-flex gap-2">
                  <button className="btn btn-sm btn-warning" onClick={() => handleEdit(book)}>
                    Edit
                  </button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(book.BookID)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminBooksPage