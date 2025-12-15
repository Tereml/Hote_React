import "./Footer.css"

export default function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-section">
          <h3>Contacto</h3>
          <p><i className="fas fa-map-marker-alt"></i> Av. Principal 123, Ciudad</p>
          <p><i className="fas fa-phone"></i> +1 234 567 890</p>
          <p><i className="fas fa-envelope"></i> info@hoteldelsol.com</p>
        </div>
        <div className="footer-section">
          <h3>Enlaces Rápidos</h3>
          <ul>
            <li><a href="/">Inicio</a></li>
            <li><a href="/reservas">Reservas</a></li>
            <li><a href="/habitaciones">Habitaciones</a></li>
            <li><a href="/servicios">Servicios</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Síguenos</h3>
          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2023 Hotel Del Sol. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
