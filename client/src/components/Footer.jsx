export default function Footer() {
  return (
    <footer className="footer gutter">
      <span className="footer-logo">UrbanEats</span>
      <span>Hot food, fast to your door.</span>
      <span>© {new Date().getFullYear()} UrbanEats</span>
    </footer>
  )
}
