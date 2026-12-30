import { useCart } from '../cart/CartContext.jsx'

export default function Quantity({ dish, onAdd, quiet }) {
  const { items, add, remove } = useCart()
  const quantity = items[dish.id] ?? 0
  const handleAdd = (event) => (onAdd ? onAdd(event) : add(dish.id))

  return (
    <div className={`quantity${quiet ? ' quantity-quiet' : ''}`}>
      {quantity > 0 && <>
        <button onClick={() => remove(dish.id)} aria-label={`Remove one ${dish.name}`}>−</button>
        <span key={quantity} aria-live="polite">{quantity}</span>
      </>}
      <button key="add" className={quantity ? '' : 'quantity-add'} onClick={handleAdd}
        aria-label={quantity ? `Add one more ${dish.name}` : `Add ${dish.name}`}>{quantity ? '+' : 'Add'}</button>
    </div>
  )
}
