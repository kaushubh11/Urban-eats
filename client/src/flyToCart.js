// Throws a copy of the dish from its plate into the cart, then bounces the cart.
export function flyToCart(image, from, cart) {
  const start = from.getBoundingClientRect()
  const end = cart.getBoundingClientRect()
  const x = end.x + end.width / 2 - (start.x + start.width / 2)
  const y = end.y + end.height / 2 - (start.y + start.height / 2)

  const copy = new Image()
  copy.src = image
  copy.alt = ''
  copy.className = 'flying-dish'
  copy.style.cssText = `left:${start.x}px;top:${start.y}px;width:${start.width}px`
  document.body.append(copy)

  copy.animate(
    [
      { transform: 'none' },
      { transform: `translate(${x * 0.45}px, ${y * 0.7}px) scale(.45) rotate(200deg)`, offset: 0.5 },
      { transform: `translate(${x}px, ${y}px) scale(.05) rotate(500deg)` },
    ],
    { duration: 850, easing: 'cubic-bezier(.5,0,.5,1)' },
  ).onfinish = () => {
    copy.remove()
    cart.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.2) rotate(-5deg)' }, { transform: 'scale(1)' }],
      { duration: 380 },
    )
  }
}
