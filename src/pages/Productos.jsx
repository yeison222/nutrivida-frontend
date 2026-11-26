import React, { useState, useEffect } from 'react';
import PlanService from '../services/PlanService';
import TarjetaPlan from '../components/TarjetaPlan';

// Catálogo de planes (productos.html), cargado desde el backend
const Productos = () => {
  const [planes, setPlanes] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    PlanService.getAllPlanes()
      .then(response => setPlanes(response.data))
      .catch(() => setError('No se pudo conectar con el servidor. Verifica que el backend nutrivida esté en ejecución.'));
  }, []);

  return (
    <section id="catalogo" className="seccion">
      <h2 className="titulo">Nuestros Planes y Servicios Nutricionales</h2>
      <p className="descripcion">Selecciona el programa adaptado a tus objetivos de salud y rendimiento:</p>
      {error && <p className="error-msg">{error}</p>}
      <div className="galeria">
        {planes.map(plan => <TarjetaPlan key={plan.id} plan={plan} />)}
      </div>
    </section>
  );
};

export default Productos;
