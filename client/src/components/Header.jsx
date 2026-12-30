import { useCart } from '../cart/CartContext.jsx'
import { cities } from '../data/cities.js'

export default function Header({ city, onCityChange, onOpenCart, cartRef }) {
  const { count } = useCart()

  return (
    <header className="header gutter">
      <a className="logo" href="/">UrbanEats</a>
      <a className="header-link" href="#menu">Menu</a>
      <label className="sr-only" htmlFor="city">Delivery city</label>
      <select id="city" value={city} onChange={(event) => onCityChange(event.target.value)}>
        {cities.map((name) => <option key={name}>{name}</option>)}
      </select>
      <button className="cart" ref={cartRef} onClick={onOpenCart} aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}>
        Cart <span className="cart-count" key={count}>{count}</span>
      </button>
    </header>
  )
}
