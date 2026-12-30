import { useEffect, useState } from 'react'
import DishMeta from './DishMeta.jsx'
import Modal from './Modal.jsx'
import Quantity from './Quantity.jsx'
import './DishDetails.css'

export default function DishDetails({ dish, onClose }) {
  // Keep showing the last dish while the window animates closed.
  const [shown, setShown] = useState(dish)
  useEffect(() => { if (dish) setShown(dish) }, [dish])
  const current = dish ?? shown

  return (
    <Modal open={Boolean(dish)} onClose={onClose} label={current?.name ?? 'Dish details'} className="sheet">
      {current && (
        <div className="details" style={{ '--tint': current.tint }}>
          <div className="details-photo">
            <img key={current.id} src={current.image} alt={current.name} />
          </div>
          <div className="details-copy">
            <h2>{current.name}</h2>
            <DishMeta dish={current} />
            <p>{current.description}</p>
            <span className="dish-price">₹{current.price}</span>
            <Quantity dish={current} />
          </div>
        </div>
      )}
    </Modal>
  )
}
