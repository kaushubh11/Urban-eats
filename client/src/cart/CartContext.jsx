import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { findDish } from '../data/dishes.js'
import { isValidCoupon, priceCart } from './pricing.js'

const STORAGE_KEY = 'urbaneats-cart'
const CartContext = createContext(null)

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {}
    // Drop anything that is no longer on the menu.
    const items = Object.fromEntries(Object.entries(saved.items ?? {})
      .filter(([id, quantity]) => findDish(id) && Number.isInteger(quantity) && quantity > 0))
    return { items, coupon: isValidCoupon(saved.coupon) ? saved.coupon : null }
  } catch {
    return { items: {}, coupon: null }
  }
}

function reducer(cart, action) {
  switch (action.type) {
    case 'add':
      return { ...cart, items: { ...cart.items, [action.id]: (cart.items[action.id] ?? 0) + 1 } }
    case 'remove': {
      const { [action.id]: quantity = 0, ...others } = cart.items
      return { ...cart, items: quantity > 1 ? { ...cart.items, [action.id]: quantity - 1 } : others }
    }
    case 'coupon':
      return { ...cart, coupon: action.code }
    case 'clear':
      return { items: {}, coupon: null }
    default:
      return cart
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(reducer, undefined, loadCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    } catch { /* Storage can be blocked. The cart still works until refresh. */ }
  }, [cart])

  const value = useMemo(() => ({
    ...cart,
    count: Object.values(cart.items).reduce((sum, quantity) => sum + quantity, 0),
    price: priceCart(cart),
    add: (id) => dispatch({ type: 'add', id }),
    remove: (id) => dispatch({ type: 'remove', id }),
    setCoupon: (code) => dispatch({ type: 'coupon', code }),
    clear: () => dispatch({ type: 'clear' }),
  }), [cart])

  return <CartContext value={value}>{children}</CartContext>
}

export const useCart = () => useContext(CartContext)
