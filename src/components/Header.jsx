import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { obtenerSesion, cerrarSesion } from '../services/sesion';

// Encabezado con menú según el tipo de usuario (visitante, paciente o nutricionista)
const Header = () => {
  const navigate = useNavigate();
  const sesion = obtenerSesion();
  const claseActiva = ({ isActive }) => (isActive ? 'activo' : undefined);

  const salir = (e) => {
    e.preventDefault();
    cerrarSesion();
    navigate('/login');
  };

  const botonSalir = (
    <li>
      <a href="#" onClick={salir} style={{ backgroundColor: '#c0392b', color: 'white', borderRadius: '4px', padding: '6px 12px' }}>
        Cerrar Sesión
      </a>
    </li>
  );

  return (
    <header id="encabezado">
      <div className="header-container">
        <h1>Clínica NutriVida <img src="/img/logo.png" alt="Logo NutriVida" width="50" height="50" /></h1>
        <p>
          {sesion?.rol === 'nutricionista'
            ? 'Portal Clínico de Gestión Médica'
            : 'Asesoría nutricional personalizada en Temuco, Región de La Araucanía'}
        </p>
      </div>

      <nav id="menu-principal">
        <ul>
          {!sesion && (
            <>
              <li><NavLink to="/" end className={claseActiva}>Inicio</NavLink></li>
              <li><NavLink to="/productos" className={claseActiva}>Catálogo de Planes</NavLink></li>
              <li><NavLink to="/producto" className={claseActiva}>Detalle de Plan</NavLink></li>
              <li><NavLink to="/login" className={claseActiva}>Iniciar Sesión</NavLink></li>
              <li><NavLink to="/registro" className={claseActiva}>Registrarse</NavLink></li>
            </>
          )}
          {sesion?.rol === 'paciente' && (
            <>
              <li><NavLink to="/paciente" className={claseActiva}>Mi Panel y Planes Activos</NavLink></li>
              <li><NavLink to="/productos" className={claseActiva}>Catálogo de Planes</NavLink></li>
              {botonSalir}
            </>
          )}
          {sesion?.rol === 'nutricionista' && (
            <>
              <li><NavLink to="/nutricionista" className={claseActiva}>Agenda y Pacientes Activos</NavLink></li>
              <li><NavLink to="/planes" className={claseActiva}>Gestión de Planes</NavLink></li>
              {botonSalir}
            </>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
