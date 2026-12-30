import { FREE_DELIVERY_FROM } from '../cart/pricing.js'

export default function DishMeta({ dish }) {
  return (
    <div className="dish-meta">
      <span className={`diet ${dish.veg ? 'veg' : 'non-veg'}`} role="img" aria-label={dish.veg ? 'Veg' : 'Non-veg'} />
      <span>★ {dish.rating}</span>
      <span>{dish.minutes} min</span>
      {dish.price >= FREE_DELIVERY_FROM && <span className="free">Free delivery</span>}
    </div>
  )
}
