import { FREE_DELIVERY_FROM } from '../cart/pricing.js'
import './Offers.css'

export default function Offers({ onUseCoupon }) {
  return (
    <section className="offers gutter" aria-label="Offers">
      <div><strong>40% off your first order</strong><button onClick={onUseCoupon}>Use code FIRST40</button></div>
      <div><strong>Free delivery</strong>On orders of ₹{FREE_DELIVERY_FROM} or more</div>
      <div><strong>Around 30 minutes</strong>From kitchen to doorstep</div>
    </section>
  )
}
