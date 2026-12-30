import { useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import { cities } from './data/heroDishes.js'
import { flyToCart } from './flyToCart.js'
import { useReducedMotion } from './hooks/useReducedMotion.js'

export default function App() {
  const [city, setCity] = useState(cities[0])
  const [cartCount, setCartCount] = useState(0)
  const cartRef = useRef(null)
  const reducedMotion = useReducedMotion()

  const addToCart = (dish, plate) => {
    setCartCount((count) => count + 1)
    if (!reducedMotion && plate) flyToCart(dish.image, plate, cartRef.current)
  }

  return (
    <>
      <Header city={city} onCityChange={setCity} cartCount={cartCount} cartRef={cartRef} />
      <main>
        <Hero city={city} onAdd={addToCart} />
      </main>
    </>
  )
}
