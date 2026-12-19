const NavbarC = () => {
  return (
    <>
      <nav className="navbar md:navbar-expand bg-1">
        <div className="container-fluid">
          <a className="navbar-brand img-logo" href="#">
            <img
              src="https://static.vecteezy.com/system/resources/thumbnails/070/808/869/small/angry-yellow-duck-mascot-logo-on-shield-emblem-free-png.png"
              alt="logo"
            />
          </a>
          <button
            className="btn-icon navbar-toggler"
            type="button"
            data-bs-toggle="drawer"
            data-bs-target="#navbarDrawer"
            aria-controls="navbarDrawer"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" aria-hidden="true"></span>
          </button>
          <dialog
            className="drawer drawer-end"
            id="navbarDrawer"
            aria-labelledby="navbarDrawerLabel"
          >
            <div className="drawer-header">
              <h5 className="drawer-title" id="navbarDrawerLabel">
                Menu
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="drawer"
                aria-label="Close"
              ></button>
            </div>
            <div className="md:drawer-body mb-2 md:mb-0">
              <ul className="nav navbar-nav ms-auto">
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="#">
                    Inicio
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Sobre Nosotros
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Contacto
                  </a>
                </li>
              </ul>

              <ul className="nav navbar-nav ms-auto">
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Iniciar Sesion
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/register">
                    Registrarse
                  </a>
                </li>
              </ul>
            </div>
          </dialog>
        </div>
      </nav>
    </>
  );
};

export default NavbarC;
