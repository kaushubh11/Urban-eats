import { useEffect, useRef, useState } from 'react'
import { useCart } from '../cart/CartContext.jsx'
import { validateAddress } from '../cart/validateAddress.js'
import { cities } from '../data/cities.js'
import { findDish } from '../data/dishes.js'
import Modal from './Modal.jsx'
import PriceSummary from './PriceSummary.jsx'
import './Checkout.css'

function Field({ name, label, error, wide, onChange, ...input }) {
  return (
    <div className={wide ? 'field wide' : 'field'}>
      <label htmlFor={`checkout-${name}`}>{label}</label>
      <input id={`checkout-${name}`} name={name} aria-invalid={Boolean(error)} aria-describedby={`checkout-${name}-error`}
        onChange={() => onChange(name)} {...input} />
      <p className="field-error" id={`checkout-${name}-error`}>{error}</p>
    </div>
  )
}

function Confirmation({ order, onClose }) {
  const heading = useRef(null)
  useEffect(() => heading.current.focus(), [])
  const longest = Math.max(...order.dishes.map((dish) => dish.minutes))

  return (
    <div className="confirmation">
      <div className="confirmation-plate">
        <img src={order.dishes[0].image} alt="" />
        <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path pathLength="1" d="m11 21 6 6 12-14" /></svg>
      </div>
      <h2 ref={heading} tabIndex={-1}>Your order is in, {order.details.name.split(/\s+/)[0]}</h2>
      <p>Expect it in about {longest} minutes at {order.details.address}, {order.details.city} {order.details.pin}.</p>
      <p><strong>Keep ₹{order.price.total} ready to pay the rider.</strong></p>
      <button className="button" onClick={onClose}>Back to the menu</button>
    </div>
  )
}

export default function Checkout({ open, onClose, city, onCityChange }) {
  const { items, price, clear } = useCart()
  const [errors, setErrors] = useState({})
  const [order, setOrder] = useState(null)

  // Start on the form each time, not on the last confirmation.
  useEffect(() => { if (open) setOrder(null) }, [open])

  const placeOrder = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const { details, errors: found } = validateAddress(Object.fromEntries(new FormData(form)))
    setErrors(found)
    const [firstError] = Object.keys(found)
    if (firstError) return form.elements[firstError].focus()

    // Only kept on this page for now. This will be sent to the orders API, which must work out the price itself.
    setOrder({ details, price, dishes: Object.keys(items).map(findDish) })
    clear()
  }

  const field = (name) => ({
    name,
    error: errors[name],
    onChange: () => errors[name] && setErrors({ ...errors, [name]: undefined }),
  })

  return (
    <Modal open={open} onClose={onClose} label={order ? 'Order placed' : 'Checkout'} className="sheet checkout-sheet">
      {order ? <Confirmation order={order} onClose={onClose} /> : (
        <form className="checkout" onSubmit={placeOrder} noValidate>
          <div className="checkout-address">
            <h2>Where should we bring it?</h2>
            <div className="fields">
              <Field {...field('name')} label="Full name" autoComplete="name" />
              <Field {...field('phone')} label="Mobile number" type="tel" autoComplete="tel" />
              <Field {...field('email')} label="Email" type="email" autoComplete="email" wide />
              <Field {...field('address')} label="House number and street" autoComplete="street-address" wide />
              <Field {...field('landmark')} label="Landmark (optional)" autoComplete="off" wide />
              <div className="field">
                <label htmlFor="checkout-city">City</label>
                <select id="checkout-city" name="city" value={city} onChange={(event) => onCityChange(event.target.value)}>
                  {cities.map((name) => <option key={name}>{name}</option>)}
                </select>
              </div>
              <Field {...field('pin')} label="PIN code" inputMode="numeric" autoComplete="postal-code" />
            </div>
          </div>

          <div className="checkout-summary">
            <h3>Your order</h3>
            <ul>
              {Object.keys(items).map(findDish).map((dish) => (
                <li key={dish.id}><img src={dish.image} alt="" /><span>{items[dish.id]} × {dish.name}</span><span>₹{dish.price * items[dish.id]}</span></li>
              ))}
            </ul>
            <PriceSummary price={price} />
            <p className="cash"><strong>Cash on delivery</strong>Pay the rider when your food arrives.</p>
            <button className="button">Place order</button>
          </div>
        </form>
      )}
    </Modal>
  )
}
