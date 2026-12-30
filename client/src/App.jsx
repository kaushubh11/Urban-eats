import { useRef, useState } from 'react'
import { useCart } from './cart/CartContext.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import DishDetails from './components/DishDetails.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Menu, { noFilters } from './components/Menu.jsx'
import Offers from './components/Offers.jsx'
import { cities } from './data/cities.js'
import { flyToCart } from './flyToCart.js'
import { useReducedMotion } from './hooks/useReducedMotion.js'

export default function App() {
  const { add, setCoupon } = useCart()
  const [city, setCity] = useState(cities[0])
  const [filters, setFilters] = useState(noFilters)
  const [cartOpen, setCartOpen] = useState(false)
  const [openDish, setOpenDish] = useState(null)
  const cartRef = useRef(null)
  const reducedMotion = useReducedMotion()

  const addToCart = (dish, photo) => {
    add(dish.id)
    if (!reducedMotion && photo) flyToCart(dish.image, photo, cartRef.current)
  }

  const searchMenu = (search) => {
    setFilters({ ...noFilters, search })
    document.getElementById('menu').scrollIntoView()
  }

  return (
    <>
      <Header city={city} onCityChange={setCity} onOpenCart={() => setCartOpen(true)} cartRef={cartRef} />
      <main>
        <Hero city={city} onAdd={addToCart} onSearch={searchMenu} />
        <Offers onUseCoupon={() => { setCoupon('FIRST40'); setCartOpen(true) }} />
        <Menu filters={filters} onFilter={setFilters} onAdd={addToCart} onOpenDish={setOpenDish} />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <DishDetails dish={openDish} onClose={() => setOpenDish(null)} />
    </>
  )
}
