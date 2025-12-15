import "./Navbar.css"

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav-logo">
        <img src="/img/hotelLogo.png" alt="Hotel Del Sol" />
        <span>Hotel Del Sol</span>
      </div>

      <input type="checkbox" id="nav-toggle" />
      <label htmlFor="nav-toggle" className="nav-hamburger">
        <span></span>
        <span></span>
        <span></span>
      </label>

      <nav className="nav-menu">
        <a href="/">Inicio</a>
        <a href="/reservas">Reservas</a>
        <a href="/catalogo">Catálogo</a>
        <a href="/admin">Administrador</a>
      </nav>
    </header>
  )
}
