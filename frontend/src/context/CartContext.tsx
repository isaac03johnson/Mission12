import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { Book } from '../types/Book'
import type { CartItem } from '../types/CartItem'

interface CartContextType {
  cart: CartItem[]
  addToCart: (book: Book) => void
  removeFromCart: (bookId: number) => void
  updateQuantity: (bookId: number, quantity: number) => void
  clearCart: () => void
  cartCount: number
  cartTotal: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = sessionStorage.getItem('cart')
    return savedCart ? JSON.parse(savedCart) : []
  })

  useEffect(() => {
    sessionStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (book: Book) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.book.BookID === book.BookID)

      if (existing) {
        return prev.map((item) =>
          item.book.BookID === book.BookID
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...prev, { book, quantity: 1 }]
    })
  }

  const removeFromCart = (bookId: number) => {
    setCart((prev) => prev.filter((item) => item.book.BookID !== bookId))
  }

  const updateQuantity = (bookId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(bookId)
      return
    }

    setCart((prev) =>
      prev.map((item) =>
        item.book.BookID === bookId ? { ...item, quantity } : item
      )
    )
  }

  const clearCart = () => setCart([])

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.book.Price * item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}