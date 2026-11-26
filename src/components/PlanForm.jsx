import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import PlanService from '../services/PlanService';

const CATEGORIAS = ['deporte', 'peso', 'metabolico', 'vegetariano'];
const IMAGENES = ['img/deporte.png', 'img/perdida_peso.png', 'img/metabolico.png', 'img/vegetariano.png', 'img/logo.png'];

// Formulario para crear o editar un plan (guía 3.2.2 - BookForm)
const PlanForm = () => {
  const [nombre, setNombre] = useState('');
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');
  const [imagen, setImagen] = useState('img/logo.png');
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      PlanService.getPlanById(id).then(response => {
        setNombre(response.data.nombre);
        setCategoria(response.data.categoria);
        setDescripcion(response.data.descripcion);
        setPrecio(response.data.precio);
        setImagen(response.data.imagen || 'img/logo.png');
      }).catch(() => setError('No se encontró el plan.'));
    }
  }, [id]);

  const saveOrUpdatePlan = (e) => {
    e.preventDefault();
    // Desafío 5: validación de formularios en el frontend
    if (nombre.trim().length < 3) {
      setError('El nombre debe tener al menos 3 caracteres.');
      return;
    }
    if (descripcion.trim().length < 10) {
      setError('La descripción debe tener al menos 10 caracteres.');
      return;
    }
    if (Number(precio) < 1000 || Number(precio) > 500000) {
      setError('El precio debe estar entre $1.000 y $500.000.');
      return;
    }
    const plan = { nombre: nombre.trim(), categoria, descripcion: descripcion.trim(), precio: Number(precio), imagen };

    setError('');
    setGuardando(true);
    const peticion = id ? PlanService.updatePlan(id, plan) : PlanService.createPlan(plan);
    peticion
      // Vuelve a la lista indicando qué plan se guardó, para mostrarlo resaltado
      .then(response => navigate('/planes', {
        state: {
          mensaje: id ? 'Plan actualizado correctamente.' : 'Plan creado correctamente.',
          idResaltado: Number(id || response.data?.id)
        }
      }))
      .catch(err => {
        const estado = err.response?.status;
        if (estado === 401) setError('Tu sesión expiró. Inicia sesión de nuevo.');
        else if (estado === 403) setError('No tienes permisos para guardar planes (requiere rol nutricionista).');
        else if (estado === 400) setError('Los datos del plan no son válidos.');
        else if (!err.response) setError('No se pudo conectar con el servidor. Verifica que el backend nutrivida esté en ejecución.');
        else setError(`El servidor respondió con un error (${estado}).`);
      })
      .finally(() => setGuardando(false));
  };

  return (
    <section className="seccion">
      <h2 className="titulo" style={{ textAlign: 'center' }}>{id ? 'Editar Plan' : 'Agregar Plan'}</h2>
      <form className="form-plan" onSubmit={saveOrUpdatePlan}>
        <div className="form-group">
          <label htmlFor="nombre">Nombre:</label>
          <input id="nombre" type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="categoria">Categoría:</label>
          <select id="categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            {CATEGORIAS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="descripcion">Descripción:</label>
          <textarea id="descripcion" rows="3" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="precio">Precio por sesión (CLP):</label>
          <input id="precio" type="number" min="1000" max="500000" value={precio} onChange={(e) => setPrecio(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="imagen">Imagen:</label>
          <select id="imagen" value={imagen} onChange={(e) => setImagen(e.target.value)}>
            {IMAGENES.map(img => <option key={img} value={img}>{img}</option>)}
          </select>
        </div>
        {error && <p className="error-msg">{error}</p>}
        <button type="submit" className="btn-login" disabled={guardando}>
          {guardando ? 'Guardando...' : (id ? 'Actualizar' : 'Guardar')}
        </button>
        <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          <Link to="/planes">Volver a la lista</Link>
        </p>
      </form>
    </section>
  );
};

export default PlanForm;
