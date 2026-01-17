import React, { useState, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Rating } from 'primereact/rating';
import 'primereact/resources/themes/viva-dark/theme.css'

const API = 'http://localhost:3000/api/juegos';



const Juegos = () => {

    const [datos, setDatos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getDatos = async () => {
        try {
            const response = await fetch(API);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            setDatos(data);
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };
    useEffect(() => {
        getDatos();
    }, []);
    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p>Cargando Personajes...</p>
            </div>
        );
    }
    if (error) {
        return (
            <div className="text-center py-5 text-danger">
                <h4>Error al cargar los Personajes</h4>
                <p>{error}</p>
            </div>
        );
    }

    const ratingBodyTemplate = (data) => {
        return <Rating value={data.valoracion} readOnly cancel={false} />;
    };

    const priceBodyTemplate = (product) => {
        return '$' + product.precio;
    };

    const imageBodyTemplate = (product) => {
        return <img src={`http://localhost:3000/img/${product.imagen}`} alt={product.nombre}
            style={{
                width: '120px',
                height: '120px',
                objectFit: 'cover',   // Para que no se distorsione
                borderRadius: '8px',  // Opcional: bordes redondeados
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)' // Opcional: sombra
            }}
            onError={(e) => {
                e.target.src = 'http://localhost:3000/img/default.png'; // 👈 Imagen por defecto
                e.target.style.backgroundColor = '#f5f5f5'; // 👈 Fondo si no hay imagen
            }}
        />;
    };


    return (
        <div className='container py-4'>
            <DataTable value={datos} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '50rem' }}>
                <Column field="idjuego" sortable header="ID"></Column>
                <Column field="nombre" sortable header="Nombre"></Column>
                <Column field="precio" sortable header="Precio" body={priceBodyTemplate}></Column>
                <Column field="valoracion" sortable header="Valoracion" body={ratingBodyTemplate}></Column>
                <Column field="descripcion" header="Descripcion"></Column>
                <Column field="imagen" header="Portada" body={imageBodyTemplate} ></Column>
            </DataTable>
        </div>
    )
}

export default Juegos