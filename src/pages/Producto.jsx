import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import PlanService from '../services/PlanService';
import VentaService from '../services/VentaService';
import { formatearPrecio, obtenerSesion } from '../services/sesion';

// Detalle de un plan (producto.html) con selector de plan y cálculo de sesiones
const Producto = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [planes, setPlanes] = useState([]);
  const [cantidad, setCantidad] = useState(1);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [errorContrato, setErrorContrato] = useState('');
  const [contratando, setContratando] = useState(false);
  const navigate = useNavigate();
  const sesion = obtenerSesion();

  useEffect(() => {
    PlanService.getAllPlanes()
      .then(response => setPlanes(response.data))
      .catch(() => setError('No se pudo conectar con el servidor. Verifica que el backend nutrivida esté en ejecución.'));
  }, []);

  // Plan seleccionado según ?id= de la URL (si no viene, el primero)
  const idUrl = searchParams.get('id');
  const plan = planes.find(p => String(p.id) === idUrl) || planes[0];

  const cambiarPlan = (e) => {
    setSearchParams({ id: e.target.value });
    setMensaje('');
    setErrorContrato('');
  };

  // Contratar: sin sesión -> login; paciente -> se registra la venta en el backend
  const contratarPlan = () => {
    setMensaje('');
    setErrorContrato('');

    if (!sesion?.token) {
      navigate('/login?contratar=1');
      return;
    }
    if (sesion.rol !== 'paciente') {
      setErrorContrato('Solo los pacientes pueden contratar planes.');
      return;
    }

    setContratando(true);
    VentaService.contratar(plan.id, cantidad)
      .then(response => {
        setMensaje(`¡Plan contratado! Total pagado: $${formatearPrecio(response.data.total)} CLP (${cantidad} sesión/es).`);
      })
      .catch(err => {
        if (err.response?.status === 400) setErrorContrato(err.response.data || 'No se pudo contratar el plan.');
        else if (err.response?.status === 403) setErrorContrato('Solo los pacientes pueden contratar planes.');
        else if (!err.response) setErrorContrato('No se pudo conectar con el servidor. Verifica que el backend nutrivida esté en ejecución.');
        else setErrorContrato(`No se pudo contratar el plan (error ${err.response.status}).`);
      })
      .finally(() => setContratando(false));
  };

  // 4 sesiones tienen 10% de descuento
  const total = plan ? plan.precio * cantidad * (cantidad === 4 ? 0.9 : 1) : 0;

  if (error) return <section className="seccion"><p className="error-msg">{error}</p></section>;
  if (!plan) return <section className="seccion"><p className="descripcion">Cargando información...</p></section>;

  return (
    <section id="detalle-producto" className="seccion">
      <h2 className="titulo">{plan.nombre}</h2>

      <article className="tarjeta-detalle">
        <div className="imagen-contenedor" style={{ maxWidth: '400px', margin: '0 auto' }}>
          <img src={`/${plan.imagen || 'img/logo.png'}`} alt={plan.nombre} style={{ width: '100%', borderRadius: '8px', display: 'block' }} />
        </div>

        <div className="informacion-servicio">
          <h3>Descripción del Servicio</h3>
          <p>{plan.descripcion}</p>

          <p className="precio"><strong>Valor Base por Sesión:</strong> ${formatearPrecio(plan.precio)} CLP</p>

          <h4>Información Adicional:</h4>
          <ul>
            <li>Incluye medición antropométrica por bioimpedancia.</li>
            <li>Plan mensual digital descargable.</li>
            <li>Acceso al portal de seguimiento del paciente.</li>
          </ul>

          <div className="calculador-sesiones" style={{ background: '#f4f6f7', padding: '1.2rem', borderRadius: '8px', marginTop: '1rem' }}>
            <h4 style={{ marginTop: 0 }}>Personaliza tu Plan:</h4>

            <label htmlFor="selector-plan"><strong>Plan Seleccionado:</strong></label><br />
            <select id="selector-plan" value={plan.id} onChange={cambiarPlan} style={{ width: '100%', padding: '8px', margin: '8px 0 15px 0' }}>
              {planes.map(p => (
                <option key={p.id} value={p.id}>{p.nombre} (${formatearPrecio(p.precio)})</option>
              ))}
            </select>

            <label htmlFor="cantidad-sesiones"><strong>Número de Sesiones:</strong></label><br />
            <select id="cantidad-sesiones" value={cantidad} onChange={(e) => setCantidad(Number(e.target.value))} style={{ width: '100%', padding: '8px', marginTop: '8px' }}>
              <option value="1">1 Sesión</option>
              <option value="2">2 Sesiones (1 Mes)</option>
              <option value="4">4 Sesiones (2 Meses - 10% Descuento)</option>
            </select>
            <br /><br />

            <p style={{ fontSize: '1.2rem', marginBottom: '5px' }}><strong>Total a Pagar: ${formatearPrecio(total)} CLP</strong></p>
            {cantidad === 4 && (
              <p style={{ color: '#27ae60', fontWeight: 'bold', margin: 0 }}>¡Se aplicó un 10% de descuento por paquete bimestral!</p>
            )}
          </div>

          {mensaje && (
            <div className="exito-msg" style={{ marginTop: '1rem' }}>
              {mensaje} <Link to="/paciente">Ver mis planes</Link>
            </div>
          )}
          {errorContrato && <p className="error-msg">{errorContrato}</p>}

          <br />
          <button className="btn" onClick={contratarPlan} disabled={contratando}>
            {contratando ? 'Contratando...' : (sesion?.token ? 'Contratar Plan' : 'Inicia sesión para contratar')}
          </button>{' '}
          <Link to="/productos" className="btn" style={{ backgroundColor: '#7f8c8d' }}>Volver al Catálogo</Link>
        </div>
      </article>
    </section>
  );
};

export default Producto;
