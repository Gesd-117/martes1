import { Link } from "react-router-dom"

const Header = () => {
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <Link to={"/home"} className="navbar-brand" href="#">Inicio</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link to={"/juegos"} className="nav-link" href="#">Juegos</Link>
                        </li>
                        <li className="nav-item">
                            <Link to={"/generos"} className="nav-link" href="#">Generos</Link>
                        </li>
                        <li className="nav-item">
                            <Link to={"/plataformas"} className="nav-link" href="#" >Plataformas</Link>
                        </li>
                        <li className="nav-item">
                            <Link to={"/torneos"} className="nav-link" href="#" >Torneos</Link>
                        </li>
                    </ul>
                    <form className="d-flex" role="search">
                        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                        <button className="btn btn-outline-success" type="submit">Search</button>
                    </form>
                </div>
            </div>
        </nav>

    )
}

export default Header