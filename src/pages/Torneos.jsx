import React, { useState, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Rating } from 'primereact/rating';
import 'primereact/resources/themes/viva-dark/theme.css'

const API = 'http://localhost:3000/api/torneos';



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

    const priceBodyTemplate = (product) => {
        return '$' + product.premio;
    };


    return (
        <div className='container py-4'>
            <DataTable value={datos} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '50rem' }}>
                <Column field="idtorneos" sortable header="ID"></Column>
                <Column field="nombre" sortable header="Nombre"></Column>
                <Column field="nroparticipantes" sortable header="Numero de participantes"></Column>
                <Column field="fecha" sortable header="Fecha"></Column>
                <Column field="premio" sortable header="Premio" body={priceBodyTemplate}></Column>
                <Column field="descripcion" header="Descripcion"></Column>
            </DataTable>
        </div>
    )
}

export default Juegos