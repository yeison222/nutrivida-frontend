import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { obtenerSesion, formatearPrecio } from '../services/sesion';
import VentaService from '../services/VentaService';
import PlanService from '../services/PlanService';

const estiloImagen = { width: '100%', height: '100%', objectFit: 'cover', borderRadius: '5px' };

// Panel del paciente (vista_paciente.html): muestra los planes que contrató (desde el backend)
const VistaPaciente = () => {
  const sesion = obtenerSesion();
  const nombre = sesion?.nombre || 'Paciente';

  const [ventas, setVentas] = useState([]);
  const [planes, setPlanes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Se piden al mismo tiempo las ventas del paciente y el catálogo (para mostrar nombre e imagen del plan)
    Promise.all([VentaService.misVentas(), PlanService.getAllPlanes()])
      .then(([respuestaVentas, respuestaPlanes]) => {
        setVentas(respuestaVentas.data);
        setPlanes(respuestaPlanes.data);
      })
      .catch(err => {
        if (err.response?.status === 400) setError(err.response.data);
        else setError('No se pudieron cargar tus planes. Verifica que el backend nutrivida esté en ejecución.');
      })
      .finally(() => setCargando(false));
  }, []);

  const planDe = (venta) => planes.find(p => p.id === venta.planId);

  return (
    <section className="seccion">
      <h2 className="titulo">Bienvenido/a, {nombre}</h2>
      <p className="descripcion">Desde este panel puedes revisar los planes que has contratado.</p>

      <h3 className="titulo" style={{ fontSize: '1.3rem', marginTop: '2rem' }}>Mis Planes Contratados</h3>

      {cargando && <p className="descripcion">Cargando tus planes...</p>}
      {error && <p className="error-msg">{error}</p>}

      {!cargando && !error && ventas.length === 0 && (
        <p className="descripcion">
          Aún no has contratado planes. <Link to="/productos">Revisa el catálogo</Link> y elige el tuyo.
        </p>
      )}

      <div className="galeria">
        {ventas.map(venta => {
          const plan = planDe(venta);
          return (
            <article className="tarjeta" key={venta.id}>
              <div className="espacio-imagen">
                <img src={`/${plan?.imagen || 'img/logo.png'}`} alt={plan?.nombre || 'Plan'} style={estiloImagen} />
              </div>
              <h3>{plan?.nombre || `Plan #${venta.planId}`}</h3>
              <p><strong>Fecha de contratación:</strong> {venta.fecha}</p>
              <p><strong>Sesiones:</strong> {venta.sesiones}</p>
              <p><strong>Estado:</strong> {venta.estado}</p>
              <p className="precio" style={{ color: '#27ae60' }}><strong>Total:</strong> ${formatearPrecio(venta.total)} CLP</p>
              <Link to={`/producto?id=${venta.planId}`} className="btn">Ver Plan</Link>
            </article>
          );
        })}
      </div>

      <p style={{ textAlign: 'center', marginTop: '1.5rem' }}>
        <Link to="/productos" className="btn">Contratar otro plan</Link>
      </p>
    </section>
  );
};

export default VistaPaciente;
