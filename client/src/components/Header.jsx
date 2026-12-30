import { cities } from '../data/heroDishes.js'

export default function Header({ city, onCityChange, cartCount, cartRef }) {
  return (
    <header className="header gutter">
      <a className="logo" href="/">UrbanEats</a>
      <label className="sr-only" htmlFor="city">Delivery city</label>
      <select id="city" value={city} onChange={(event) => onCityChange(event.target.value)}>
        {cities.map((name) => <option key={name}>{name}</option>)}
      </select>
      <div className="cart" ref={cartRef} role="status">
        Cart <span className="cart-count" key={cartCount}>{cartCount}</span>
      </div>
    </header>
  )
}
