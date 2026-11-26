import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PlanService from '../services/PlanService';
import BotonArriba from '../components/BotonArriba';

const estiloImagen = { width: '100%', height: '100%', objectFit: 'cover', borderRadius: '5px' };

// Página de inicio (index.html)
const Inicio = () => {
  const [planes, setPlanes] = useState([]);

  useEffect(() => {
    PlanService.getAllPlanes()
      .then(response => setPlanes(response.data))
      .catch(error => console.log('Error al obtener los planes:', error));
  }, []);

  return (
    <>
      {/* 1. Presentación de la Clínica */}
      <section id="inicio" className="seccion">
        <h2 className="titulo">Bienvenido a NutriVida Temuco</h2>
        <p className="descripcion">
          Desde 2016 acompañándote a alcanzar tus metas de salud. Contamos con 4 nutricionistas especializados
          en pérdida de peso, control de enfermedades metabólicas, nutrición deportiva y pautas vegetarianas o veganas.
        </p>
        <br />
        <Link to="/productos" className="btn">Explorar Catálogo de Planes</Link>
      </section>

      {/* 2. Servicios destacados (desde el backend) */}
      <section id="destacados" className="seccion">
        <h2 className="titulo">Nuestros Servicios Destacados</h2>
        <div className="galeria">
          {planes.map(plan => (
            <article className="tarjeta" key={plan.id}>
              <div className="espacio-imagen">
                <Link to={`/producto?id=${plan.id}`}>
                  <img src={`/${plan.imagen || 'img/logo.png'}`} alt={plan.nombre} style={estiloImagen} />
                </Link>
              </div>
              <h3>{plan.nombre}</h3>
              <p>{plan.descripcion}</p>
              <Link to={`/producto?id=${plan.id}`} className="btn">Ver Detalle</Link>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Video */}
      <section id="video-presentacion" className="seccion">
        <h2 className="titulo">Conoce Nuestra Clínica y Metodología</h2>
        <div className="video-container" style={{ textAlign: 'center', marginTop: '1rem' }}>
          <video controls width="560" style={{ maxWidth: '100%', borderRadius: '8px' }}>
            <source src="/video/nutri-vida.mp4" type="video/mp4" />
            Tu navegador no soporta la reproducción de video HTML5.
          </video>
        </div>
      </section>

      <BotonArriba />
    </>
  );
};

export default Inicio;
