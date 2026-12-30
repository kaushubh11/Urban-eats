import { useLayoutEffect, useRef } from 'react'
import { categories, dishes } from '../data/dishes.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import DishMeta from './DishMeta.jsx'
import Quantity from './Quantity.jsx'
import './Menu.css'

const diets = ['All', 'Veg', 'Non-veg']

export const noFilters = { category: 'All', diet: 'All', search: '' }

const matches = (dish, { category, diet, search }) =>
  (category === 'All' || dish.category === category) &&
  (diet === 'All' || dish.veg === (diet === 'Veg')) &&
  `${dish.name} ${dish.category}`.toLowerCase().includes(search.trim().toLowerCase())

// Picking a category always shows its dishes: old search text is cleared,
// and so is a diet that the category has nothing for.
const pickCategory = ({ diet }, category) => {
  const next = { category, diet, search: '' }
  return dishes.some((dish) => matches(dish, next)) ? next : { ...next, diet: 'All' }
}

// Prefer a top-down photo, so every category icon can rotate.
const sampleDish = (category) => {
  const options = dishes.filter((dish) => dish.category === category)
  return options.find((dish) => dish.spins) ?? options[0] ?? dishes[1]
}

// Cards that stay glide to their new place. New ones pop in.
function useGlide(grid, listKey, enabled) {
  const positions = useRef(new Map())

  useLayoutEffect(() => {
    const before = positions.current
    positions.current = new Map([...grid.current.children].map((card) => [card.dataset.id, [card.offsetLeft, card.offsetTop]]))
    if (!enabled || before.size === 0) return
    ;[...grid.current.children].forEach((card, index) => {
      const from = before.get(card.dataset.id)
      const frames = from
        ? [{ transform: `translate(${from[0] - card.offsetLeft}px, ${from[1] - card.offsetTop}px)` }, { transform: 'none' }]
        : [{ opacity: 0, transform: 'translateY(40px) scale(.7)' }, { opacity: 1, transform: 'none' }]
      card.animate(frames, { duration: 520, delay: from ? 0 : index * 35, fill: 'backwards', easing: 'cubic-bezier(.2,1.15,.4,1)' })
    })
  }, [grid, listKey, enabled])
}

export default function Menu({ filters, onFilter, onAdd, onOpenDish }) {
  const grid = useRef(null)
  const reducedMotion = useReducedMotion()
  const visible = dishes.filter((dish) => matches(dish, filters))
  useGlide(grid, visible.map((dish) => dish.id).join(), !reducedMotion)

  return (
    <section className="menu gutter" id="menu">
      <h2>What are you craving?</h2>

      <div className="categories" role="group" aria-label="Category">
        {categories.map((category) => {
          const sample = sampleDish(category)
          return (
            <button key={category} aria-pressed={filters.category === category} onClick={() => onFilter(pickCategory(filters, category))}>
              <img className={sample.spins ? 'spins' : ''} src={sample.image} alt="" />
              {category}
            </button>
          )
        })}
      </div>

      <div className="menu-tools">
        <label className="sr-only" htmlFor="menu-search">Search the menu</label>
        <input id="menu-search" type="search" placeholder="Search the menu" autoComplete="off"
          value={filters.search} onChange={(event) => onFilter({ ...filters, search: event.target.value })} />
        <div className="diet-switch" role="group" aria-label="Diet" style={{ '--active': diets.indexOf(filters.diet) }}>
          {diets.map((diet) => (
            <button key={diet} aria-pressed={filters.diet === diet} onClick={() => onFilter({ ...filters, diet })}>{diet}</button>
          ))}
        </div>
        <p aria-live="polite">{visible.length} {visible.length === 1 ? 'dish' : 'dishes'}</p>
      </div>

      <div className="dish-grid" ref={grid}>
        {visible.map((dish) => (
          <article className="dish-card" key={dish.id} data-id={dish.id} style={{ '--tint': dish.tint }}>
            <button className="dish-photo" onClick={() => onOpenDish(dish)} aria-label={`See ${dish.name}`}>
              <img src={dish.image} alt="" loading="lazy" />
            </button>
            <h3>{dish.name}</h3>
            <p>{dish.description}</p>
            <DishMeta dish={dish} />
            <div className="dish-foot">
              <span className="dish-price">₹{dish.price}</span>
              <Quantity dish={dish} onAdd={(event) => onAdd(dish, event.currentTarget.closest('.dish-card').querySelector('img'))} />
            </div>
          </article>
        ))}
      </div>

      {visible.length === 0 && (
        <div className="menu-empty">
          <h3>No dishes match that</h3>
          <button className="button" onClick={() => onFilter(noFilters)}>Show the whole menu</button>
        </div>
      )}
    </section>
  )
}
