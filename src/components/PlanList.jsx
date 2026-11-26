import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import PlanService from '../services/PlanService';
import { formatearPrecio } from '../services/sesion';

const PLANES_POR_PAGINA = 3;

// Lista de planes con búsqueda, paginación, editar y eliminar (guía 3.2.2 - BookList + desafíos)
const PlanList = () => {
  const location = useLocation();
  const [planes, setPlanes] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [pagina, setPagina] = useState(1);
  const [error, setError] = useState('');
  // Mensaje que envía PlanForm al guardar (desafío 6: feedback al usuario)
  const [mensaje, setMensaje] = useState(location.state?.mensaje || '');
  // Plan recién creado o editado: se muestra su página y su fila resaltada
  const idResaltado = location.state?.idResaltado;

  useEffect(() => {
    fetchPlanes();
  }, []);

  const fetchPlanes = () => {
    PlanService.getAllPlanes().then(response => {
      setPlanes(response.data);
      setError('');
      const posicion = response.data.findIndex(p => p.id === idResaltado);
      if (posicion >= 0) setPagina(Math.floor(posicion / PLANES_POR_PAGINA) + 1);
    }).catch(error => {
      console.log('Error al obtener los planes:', error);
      setError('No se pudo conectar con el servidor. Verifica que el backend nutrivida esté en ejecución.');
    });
  };

  const deletePlan = (plan) => {
    if (!window.confirm(`¿Eliminar el plan "${plan.nombre}"?`)) return;
    PlanService.deletePlan(plan.id).then(() => {
      setMensaje(`Plan "${plan.nombre}" eliminado correctamente.`);
      fetchPlanes();
    }).catch(error => {
      console.log('Error al eliminar el plan:', error);
      const estado = error.response?.status;
      if (estado === 401) setError('Tu sesión expiró. Inicia sesión de nuevo.');
      else if (estado === 403) setError('No tienes permisos para eliminar planes (requiere rol nutricionista).');
      else if (!error.response) setError('No se pudo conectar con el servidor. Verifica que el backend nutrivida esté en ejecución.');
      else setError(`No se pudo eliminar el plan (error ${estado}).`);
    });
  };

  // Desafío 2: búsqueda por nombre o categoría
  const texto = busqueda.toLowerCase();
  const filtrados = planes.filter(p =>
    p.nombre.toLowerCase().includes(texto) || p.categoria.toLowerCase().includes(texto)
  );

  // Desafío 1: paginación
  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / PLANES_POR_PAGINA));
  const paginaActual = Math.min(pagina, totalPaginas);
  const inicio = (paginaActual - 1) * PLANES_POR_PAGINA;
  const planesPagina = filtrados.slice(inicio, inicio + PLANES_POR_PAGINA);

  const buscar = (valor) => {
    setBusqueda(valor);
    setPagina(1); // al buscar se vuelve a la primera página
  };

  return (
    <section className="seccion">
      <h2 className="titulo">Gestión de Planes Nutricionales</h2>
      <p className="descripcion">Administra el catálogo de planes guardado en el backend.</p>

      {mensaje && <p className="exito-msg">{mensaje}</p>}
      {error && <p className="error-msg">{error}</p>}

      <div className="barra-herramientas">
        <Link to="/planes/add" className="btn">➕ Agregar Nuevo Plan</Link>
        <input
          type="text"
          className="buscador"
          placeholder="Buscar por nombre o categoría..."
          value={busqueda}
          onChange={(e) => buscar(e.target.value)}
        />
      </div>

      <div className="contenedor-tabla">
        <table className="tabla-planes">
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {planesPagina.map(plan => (
              <tr key={plan.id} className={plan.id === idResaltado ? 'fila-resaltada' : ''}>
                <td><img src={`/${plan.imagen || 'img/logo.png'}`} alt={plan.nombre} /></td>
                <td>{plan.nombre}</td>
                <td>{plan.categoria}</td>
                <td>${formatearPrecio(plan.precio)}</td>
                <td>
                  <div className="acciones">
                    <Link to={`/planes/edit/${plan.id}`} className="btn">Editar</Link>
                    <button className="btn-eliminar" onClick={() => deletePlan(plan)}>Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
            {planesPagina.length === 0 && !error && (
              <tr><td colSpan="5">No se encontraron planes.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="paginacion">
        <button className="btn" disabled={paginaActual === 1} onClick={() => setPagina(paginaActual - 1)}>« Anterior</button>
        <span>Página {paginaActual} de {totalPaginas}</span>
        <button className="btn" disabled={paginaActual === totalPaginas} onClick={() => setPagina(paginaActual + 1)}>Siguiente »</button>
      </div>
    </section>
  );
};

export default PlanList;
