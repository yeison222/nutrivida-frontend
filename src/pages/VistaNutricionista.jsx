import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { nutricionistas } from '../data/nutricionistas';
import { citas, obtenerImagenEspecialidad } from '../data/citas';
import { obtenerSesion } from '../services/sesion';

// Color según el estado de la cita
const colorEstado = (estado) => {
  if (estado === 'Pendiente') return '#e67e22';
  if (estado === 'Inasistencia') return '#c0392b';
  return '#27ae60';
};

// Panel del nutricionista (vista_nutricionista.html)
const VistaNutricionista = () => {
  const sesion = obtenerSesion();
  // La ficha del nutricionista se busca por el correo de la sesión
  const idSesion = nutricionistas.find(n => n.email === sesion?.correo)?.id_nutricionista || 1;
  const [idSeleccionado, setIdSeleccionado] = useState(idSesion);

  const nutri = nutricionistas.find(n => n.id_nutricionista === idSeleccionado);
  const citasNutri = citas.filter(c => c.id_nutricionista === idSeleccionado);

  return (
    <section className="seccion">
      <h2 className="titulo">Panel del Profesional Nutricionista</h2>
      <p className="descripcion">
        Bienvenido/a al sistema clínico. Profesional activo: <strong>{sesion?.nombre} ({sesion?.correo})</strong>
      </p>

      <Link to="/planes" className="btn">📋 Gestionar Catálogo de Planes</Link>

      <div className="selector-box">
        <label htmlFor="select-nutricionista"><strong>Ver perfil de nutricionista:</strong> </label>
        <select
          id="select-nutricionista"
          value={idSeleccionado}
          onChange={(e) => setIdSeleccionado(Number(e.target.value))}
          style={{ padding: '5px', borderRadius: '4px' }}
        >
          {nutricionistas.map(n => (
            <option key={n.id_nutricionista} value={n.id_nutricionista}>{n.nombre} ({n.titulo})</option>
          ))}
        </select>
      </div>

      {nutri && (
        <div className="card-nutri">
          <h3 style={{ marginTop: 0 }}>{nutri.nombre}</h3>
          <p><strong>Cargo / Especialidad:</strong> {nutri.titulo} — <em>{nutri.especialidad}</em></p>
          <p><strong>Correo Electrónico:</strong> {nutri.email} | <strong>Teléfono:</strong> {nutri.telefono}</p>
          <p><strong>Días de Atención:</strong> {nutri.dias_atencion.map(d => <span key={d} className="badge">{d}</span>)}</p>
          <p><strong>Bloques Disponibles:</strong> {nutri.bloques_disponibles.join(' — ')}</p>
        </div>
      )}

      <h3 className="titulo" style={{ fontSize: '1.3rem', marginTop: '2rem' }}>Agenda de Pacientes y Citas Asignadas</h3>

      <div className="galeria">
        {citasNutri.length === 0 && <p>No hay citas registradas para este profesional.</p>}
        {citasNutri.map(cita => (
          <article className="tarjeta" key={cita.id_cita}>
            <div className="espacio-imagen">
              <img src={obtenerImagenEspecialidad(cita.especialidad)} alt={cita.especialidad} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '5px' }} />
            </div>
            <h3>{cita.nombre_paciente}</h3>
            <p><strong>RUT:</strong> {cita.rut_paciente}</p>
            <p><strong>Fecha:</strong> {cita.fecha}</p>
            <p><strong>Hora:</strong> {cita.hora}</p>
            <p><strong>Plan:</strong> {cita.especialidad}</p>
            <p className="precio" style={{ color: colorEstado(cita.estado) }}><strong>Estado:</strong> {cita.estado}</p>
            <button className="btn" onClick={() => alert(`Abriendo ficha médica de ${cita.nombre_paciente} (Cita ${cita.id_cita})...`)}>Ver Ficha Clínica</button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default VistaNutricionista;
