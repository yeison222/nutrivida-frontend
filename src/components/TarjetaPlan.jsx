import React from 'react';
import { Link } from 'react-router-dom';
import { formatearPrecio } from '../services/sesion';

// Tarjeta de un plan del catálogo (misma estructura que productos.html)
const TarjetaPlan = ({ plan }) => (
  <article className="tarjeta">
    <div className="espacio-imagen">
      <img
        src={`/${plan.imagen || 'img/logo.png'}`}
        alt={plan.nombre}
        style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '5px' }}
      />
    </div>
    <h3>{plan.nombre}</h3>
    <p>{plan.descripcion}</p>
    <p className="precio"><strong>Precio:</strong> ${formatearPrecio(plan.precio)} / sesión</p>
    <Link to={`/producto?id=${plan.id}`} className="btn">Ver Detalles del Plan</Link>
  </article>
);

export default TarjetaPlan;
