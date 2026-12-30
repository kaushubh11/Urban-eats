import { useCallback, useEffect, useRef, useState } from 'react'
import { heroDishes } from '../data/heroDishes.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import Plate from './Plate.jsx'
import './Hero.css'

const SLIDE_MS = 5500
const SWIPE_PX = 40

const garnishes = [
  { image: 'leaf', left: '2%', top: '6%', width: 58, depth: 52 },
  { image: 'tomato', left: '84%', top: '8%', width: 62, depth: -68 },
  { image: 'leaf', left: '90%', top: '70%', width: 50, depth: 88 },
  { image: 'tomato', left: '-4%', top: '80%', width: 48, depth: -44 },
]

export default function Hero({ city, onAdd }) {
  const reducedMotion = useReducedMotion()
  const [slide, setSlide] = useState({ index: 0, previous: null, direction: 1, turn: 0 })
  const [paused, setPaused] = useState(false)
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')
  const hero = useRef(null)
  const plate = useRef(null)
  const swipeStart = useRef(null)
  const playing = !paused && !reducedMotion
  const dish = heroDishes[slide.index]

  const goTo = useCallback((getIndex, direction = 1) => {
    setSlide((current) => {
      const count = heroDishes.length
      const index = (getIndex(current.index) + count) % count
      if (index === current.index) return current
      return { index, previous: reducedMotion ? null : current.index, direction, turn: current.turn + 1 }
    })
  }, [reducedMotion])

  const next = useCallback(() => goTo((index) => index + 1, 1), [goTo])
  const previous = () => goTo((index) => index - 1, -1)
  const finishTurn = () => setSlide((current) => ({ ...current, previous: null }))

  useEffect(() => {
    heroDishes.forEach(({ image }) => {
      const preload = new Image()
      preload.src = image
      preload.decode().catch(() => {})
    })
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(function tick() {
      // Never change the dish while someone is using the search or buttons.
      if (!document.hidden && !hero.current.contains(document.activeElement)) next()
      else retry = setTimeout(tick, SLIDE_MS)
    }, SLIDE_MS)
    let retry
    return () => { clearTimeout(timer); clearTimeout(retry) }
  }, [playing, slide.turn, next])

  const moveGarnishes = (event) => {
    if (reducedMotion || event.pointerType === 'touch') return
    hero.current.style.setProperty('--px', event.clientX / window.innerWidth - 0.5)
    hero.current.style.setProperty('--py', event.clientY / window.innerHeight - 0.5)
  }

  const endSwipe = (event) => {
    if (swipeStart.current === null) return
    const distance = event.clientX - swipeStart.current
    swipeStart.current = null
    if (distance < -SWIPE_PX) next()
    if (distance > SWIPE_PX) previous()
  }

  const submitSearch = (event) => {
    event.preventDefault()
    const text = search.trim().toLowerCase()
    if (!text) return
    const found = heroDishes.findIndex(({ name }) => name.toLowerCase().includes(text))
    setMessage(found < 0 ? `No match for “${search.trim()}” yet.` : '')
    if (found >= 0) goTo(() => found)
  }

  return (
    <section
      className="hero gutter"
      ref={hero}
      style={{ '--hero-bg': dish.background, '--hero-text': dish.text }}
      onPointerMove={moveGarnishes}
      aria-label="Featured dishes"
    >
      <div className="hero-copy">
        <h1>Hot food, fast to your door</h1>
        <p className="hero-lead">Order from kitchens across {city} and follow your rider all the way home.</p>

        <form className="hero-search" onSubmit={submitSearch} role="search">
          <label className="sr-only" htmlFor="search">Search dishes</label>
          <input id="search" type="search" placeholder="Search for a dish" autoComplete="off"
            value={search} onChange={(event) => { setSearch(event.target.value); setMessage('') }} />
          <button className="button">Search</button>
        </form>
        <p className="hero-message" aria-live="polite">{message}</p>

        <div className="hero-dish">
          <div className="hero-dish-text" key={dish.id}>
            <strong>{dish.name}</strong>
            <span>₹{dish.price}, about {dish.minutes} min</span>
          </div>
          <button className="button button-invert" onClick={() => onAdd(dish, plate.current)}
            aria-label={`Add ${dish.name} to cart`}>Add to cart</button>
        </div>
      </div>

      <div className="hero-stage" onPointerDown={(event) => { swipeStart.current = event.clientX }}
        onPointerUp={endSwipe} onPointerLeave={endSwipe} onPointerCancel={() => { swipeStart.current = null }}>
        {slide.previous !== null && (
          <Plate key={slide.turn - 1} dish={heroDishes[slide.previous]} direction={slide.direction} leaving animate />
        )}
        <Plate key={slide.turn} dish={dish} direction={slide.direction} plateRef={plate}
          animate={!reducedMotion} onDone={finishTurn} />
        {garnishes.map(({ image, left, top, width, depth }) => (
          <div className="garnish" key={left} style={{ left, top, width, '--depth': `${depth}px` }}>
            <img src={`/dishes/${image}.webp`} alt="" style={{ animationDelay: `-${width / 10}s` }} />
          </div>
        ))}
      </div>

      <div className="hero-controls">
        <button onClick={previous} aria-label="Previous dish">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 4 6 10l6 6" /></svg>
        </button>
        {!reducedMotion && (
          <button onClick={() => setPaused(!paused)} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>
            <svg viewBox="0 0 20 20" fill="currentColor"><path d={paused ? 'M6 3l11 7-11 7z' : 'M5 4h3v12H5zM12 4h3v12h-3z'} /></svg>
          </button>
        )}
        <button onClick={next} aria-label="Next dish">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m8 4 6 6-6 6" /></svg>
        </button>
      </div>
    </section>
  )
}
