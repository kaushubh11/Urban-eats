import { useEffect, useRef } from 'react'
import './Modal.css'

// Native <dialog>: handles focus, Escape and the backdrop for us.
export default function Modal({ open, onClose, label, className, children }) {
  const dialog = useRef(null)

  useEffect(() => {
    if (open && !dialog.current.open) dialog.current.showModal()
    if (!open && dialog.current.open) dialog.current.close()
  }, [open])

  return (
    <dialog ref={dialog} className={`modal ${className}`} aria-label={label} onClose={onClose}
      onClick={(event) => { if (event.target === dialog.current) dialog.current.close() }}>
      <div className="modal-body">
        <button className="modal-close" onClick={() => dialog.current.close()} aria-label="Close">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m5 5 10 10M15 5 5 15" /></svg>
        </button>
        {children}
      </div>
    </dialog>
  )
}
