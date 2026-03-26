import './Navbar.css'

export const Navbar = () =>{
    return(
         <nav className="navbar navbar-expand-lg bg-dark">
            <div className="container-fluid">
                <a className="navbar-brand ms-4"  href="#">
                  <h1 className="fs-4 m-0 text-uppercase color-cream">
                      Virey
                    <span className="mx-1 fw-bold color-gold">
                        ·
                    </span>
                    Inmobiliria
                  </h1>
                </a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav mx-auto mb-2 mb-lg-0 text-uppercase">
                    <li className="nav-item  ">
                    <a className="nav-link color-link" aria-current="page" href="#">Comprar</a>
                    </li>
                    <li className="nav-item">
                    <a className="nav-link color-link" href="#">Alquilar</a>
                    </li>
                    <li className="nav-item">
                    <a></a>
                    </li>
                    <li className="nav-item">
                    <a className="nav-link color-link"  href='#'>Vender</a>
                    </li>
                    <li className="nav-item">
                    <a className="nav-link color-link" href='#'>Zonas</a>
                    </li>
                </ul>
                <form className="d-flex me-4" role="search">
                    <button className="btn btn-gold" type="submit">Contactar</button>
                </form>
                </div>
            </div>
        </nav>
    )
}