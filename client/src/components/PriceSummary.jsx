export default function PriceSummary({ price }) {
  return (
    <dl className="price-summary">
      <div><dt>Subtotal</dt><dd>₹{price.subtotal}</dd></div>
      {price.discount > 0 && <div className="saving"><dt>Discount</dt><dd>−₹{price.discount}</dd></div>}
      <div><dt>Delivery</dt><dd>{price.delivery ? `₹${price.delivery}` : 'Free'}</dd></div>
      <div><dt>Taxes</dt><dd>₹{price.tax}</dd></div>
      <div className="to-pay"><dt>To pay</dt><dd key={price.total}>₹{price.total}</dd></div>
    </dl>
  )
}
