import { findDish } from '../data/dishes.js'

export const FREE_DELIVERY_FROM = 199
const DELIVERY_FEE = 30
const TAX_RATE = 0.05
const COUPONS = { FIRST40: 0.4 }

export const isValidCoupon = (code) => Object.hasOwn(COUPONS, code)

// An estimate for display. The server must work out the real price when an order is placed.
export function priceCart({ items, coupon }) {
  const subtotal = Object.entries(items).reduce((sum, [id, quantity]) => sum + findDish(id).price * quantity, 0)
  const discount = coupon ? Math.round(subtotal * COUPONS[coupon]) : 0
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE
  const tax = Math.round((subtotal - discount) * TAX_RATE)
  return { subtotal, discount, delivery, tax, total: subtotal - discount + delivery + tax }
}
