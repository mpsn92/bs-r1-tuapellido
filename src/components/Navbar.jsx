function Navbar({ darkMode, toggleDarkMode }) {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top border-bottom">
      <div className="container">
        <a className="navbar-brand" href="#inicio">
          Mi Portfolio
        </a>

        <div className="d-flex align-items-center order-lg-3">
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm me-2"
            onClick={toggleDarkMode}
            aria-label="Cambiar modo oscuro"
          >
            {darkMode ? "☀️ Claro" : "🌙 Oscuro"}
          </button>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="#inicio">
                Inicio
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#sobre-mi">
                Sobre mí
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#habilidades">
                Habilidades
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#proyectos">
                Proyectos
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contacto">
                Contacto
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
