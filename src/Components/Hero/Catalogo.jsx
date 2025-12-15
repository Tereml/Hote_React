import "./Catalogo.css"

export default function Catalogo() {
  return (
    <section className="rooms-slider-section">
      <h2 className="section-title">Galería de Habitaciones</h2>
      <div className="slider-container">
        <div className="slider-track">
          <div className="slider-slide active">
            <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Suite Presidencial"/>
            <div className="slide-content">
              <h3>Suite Presidencial</h3>
              <p>Amplia suite con vistas panorámicas, jacuzzi y sala de estar privada</p>
              <div className="room-price">$450/noche</div>
              <a href="#" className="btn">Reservar Ahora</a>
            </div>
          </div>
          <div className="slider-slide">
            <img src="https://images.unsplash.com/photo-1586105251261-72a756497a11?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1856&q=80" alt="Habitación Deluxe"/>
            <div className="slide-content">
              <h3>Habitación Deluxe</h3>
              <p>Espaciosa habitación con balcón y amenities de lujo</p>
              <div className="room-price">$280/noche</div>
              <a href="#" className="btn">Reservar Ahora</a>
            </div>
          </div>
          <div className="slider-slide">
            <img src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80" alt="Habitación Familiar"/>
            <div className="slide-content">
              <h3>Habitación Familiar</h3>
              <p>Perfecta para familias, con espacio adicional y comodidades</p>
              <div className="room-price">$320/noche</div>
              <a href="#" className="btn">Reservar Ahora</a>
            </div>
          </div>
          <div className="slider-slide">
            <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Habitación Ejecutiva"/>
            <div className="slide-content">
              <h3>Habitación Ejecutiva</h3>
              <p>Diseñada para viajeros de negocios con zona de trabajo</p>
              <div className="room-price">$260/noche</div>
              <a href="#" className="btn">Reservar Ahora</a>
            </div>
          </div>
          <div className="slider-slide">
            <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80" alt="Habitación Estándar"/>
            <div className="slide-content">
              <h3>Habitación Estándar</h3>
              <p>Cómoda y acogedora, perfecta para estancias cortas</p>
              <div className="room-price">$180/noche</div>
              <a href="./form.html" className="btn">Reservar Ahora</a>
            </div>
          </div>
        </div>
        <button className="slider-btn slider-prev">
          <i className="fas fa-chevron-left"></i>
        </button>
        <button className="slider-btn slider-next">
          <i className="fas fa-chevron-right"></i>
        </button>
        <div className="slider-dots">
          <span className="dot active" data-slide="0"></span>
          <span className="dot" data-slide="1"></span>
          <span className="dot" data-slide="2"></span>
          <span className="dot" data-slide="3"></span>
          <span className="dot" data-slide="4"></span>
        </div>
      </div>
    </section>
  )
}
