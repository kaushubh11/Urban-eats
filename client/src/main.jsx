import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/gabarito/600.css'
import '@fontsource/gabarito/800.css'
import '@fontsource-variable/figtree'
import './index.css'
import App from './App.jsx'
import { CartProvider } from './cart/CartContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </StrictMode>,
)
