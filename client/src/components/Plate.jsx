import { useLayoutEffect, useRef } from 'react'

// One dish on the stage. Rolls in when mounted, rolls out when `leaving`.
export default function Plate({ dish, direction, leaving, animate, onDone, plateRef }) {
  const wrapper = useRef(null)
  const image = useRef(null)

  useLayoutEffect(() => {
    if (!animate) return
    const side = direction * 125
    const slide = leaving
      ? [{ transform: 'none' }, { transform: `translateX(${-side}%) scale(.6)`, opacity: 0 }]
      : [{ transform: `translateX(${side}%) scale(.6)` }, { transform: 'none' }]
    const spin = leaving
      ? [{ transform: 'none' }, { transform: `rotate(${-direction * 220}deg)` }]
      : [{ transform: `rotate(${direction * 260}deg)` }, { transform: 'none' }]
    const timing = leaving
      ? { duration: 800, easing: 'cubic-bezier(.6,0,.8,.4)', fill: 'forwards' }
      : { duration: 1000, delay: 160, easing: 'cubic-bezier(.15,1.05,.35,1)', fill: 'backwards' }

    const animations = [wrapper.current.animate(slide, timing), image.current.animate(spin, timing)]
    animations[0].onfinish = onDone
    return () => animations.forEach((animation) => animation.cancel())
    // Runs once per phase: a plate enters, then later leaves.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leaving])

  return (
    <div className="plate" ref={wrapper} aria-hidden="true">
      <img src={dish.image} alt="" draggable="false" ref={(node) => {
        image.current = node
        if (plateRef && node) plateRef.current = node
      }} />
    </div>
  )
}
