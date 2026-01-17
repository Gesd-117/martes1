import React from 'react'
import { Link } from 'react-router-dom'

const Carrusel = () => {
    return (
        <div id="carouselExampleIndicators" className="carousel slide">
            <div className="carousel-indicators">
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to={0} className="active" aria-current="true" aria-label="Slide 1" />
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to={1} aria-label="Slide 2" />
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to={2} aria-label="Slide 3" />
            </div>
            <div className="carousel-inner">
                <div className="carousel-item active">
                    <Link to={"/juegos"}><img src="/carrusel2.jpg" className="d-block w-100" alt="..." /></Link>
                </div>
                <div className="carousel-item">
                    <Link to={"/generos"}><img src="./carrusel1.jpg" className="d-block w-100" alt="..." /></Link>
                </div>
                <div className="carousel-item">
                    <Link to={"/plataformas"}><img src="/carrusel3.jpg" className="d-block w-100" alt="..." /></Link>
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true" />
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true" />
                <span className="visually-hidden">Next</span>
            </button>
        </div>

    )
}

export default Carrusel