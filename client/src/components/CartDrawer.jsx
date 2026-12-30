import { useState } from 'react'
import { useCart } from '../cart/CartContext.jsx'
import { FREE_DELIVERY_FROM, isValidCoupon } from '../cart/pricing.js'
import { findDish } from '../data/dishes.js'
import Modal from './Modal.jsx'
import Quantity from './Quantity.jsx'
import './CartDrawer.css'

export default function CartDrawer({ open, onClose }) {
  const { items, coupon, count, price, setCoupon } = useCart()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const missing = FREE_DELIVERY_FROM - price.subtotal

  const applyCoupon = (event) => {
    event.preventDefault()
    const entered = code.trim().toUpperCase()
    if (!entered) return setError('Enter a code first.')
    if (!isValidCoupon(entered)) return setError('That code is not valid.')
    setCoupon(entered)
    setCode('')
    setError('')
  }

  return (
    <Modal open={open} onClose={onClose} label="Your cart" className="drawer">
      <div className="cart-panel">
        <h2>Your cart</h2>

        {count === 0 ? (
          <div className="cart-empty">
            <div className="empty-plate" />
            <h3>Nothing here yet</h3>
            <p>Add a dish and it will land on this plate.</p>
            <button className="button" onClick={onClose}>Find something tasty</button>
          </div>
        ) : (
          <>
            <p className="delivery-note">{missing > 0 ? `Add ₹${missing} more for free delivery` : 'You have free delivery'}</p>
            <div className="delivery-bar"><i style={{ width: `${Math.min(100, (price.subtotal / FREE_DELIVERY_FROM) * 100)}%` }} /></div>

            <ul className="cart-lines">
              {Object.keys(items).map(findDish).map((dish) => (
                <li key={dish.id}>
                  <img src={dish.image} alt="" />
                  <div><strong>{dish.name}</strong>₹{dish.price * items[dish.id]}</div>
                  <Quantity dish={dish} quiet />
                </li>
              ))}
            </ul>

            {coupon ? (
              <div className="coupon-applied"><span><strong>{coupon}</strong> applied</span><button onClick={() => setCoupon(null)}>Remove</button></div>
            ) : (
              <form className="coupon" onSubmit={applyCoupon}>
                <label htmlFor="coupon">Coupon</label>
                <div>
                  <input id="coupon" placeholder="FIRST40" autoComplete="off" value={code} aria-describedby="coupon-error"
                    onChange={(event) => { setCode(event.target.value); setError('') }} />
                  <button className="button button-dark">Apply</button>
                </div>
              </form>
            )}
            <p className="coupon-error" id="coupon-error" aria-live="polite">{error}</p>

            <dl className="cart-total">
              <div><dt>Subtotal</dt><dd>₹{price.subtotal}</dd></div>
              {price.discount > 0 && <div className="saving"><dt>Discount</dt><dd>−₹{price.discount}</dd></div>}
              <div><dt>Delivery</dt><dd>{price.delivery ? `₹${price.delivery}` : 'Free'}</dd></div>
              <div><dt>Taxes</dt><dd>₹{price.tax}</dd></div>
              <div className="to-pay"><dt>To pay</dt><dd key={price.total}>₹{price.total}</dd></div>
            </dl>
            <button className="button cart-checkout" disabled>Checkout coming soon</button>
          </>
        )}
      </div>
    </Modal>
  )
}
