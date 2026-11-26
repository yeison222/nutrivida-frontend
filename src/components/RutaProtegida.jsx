import React from 'react';
import { Navigate } from 'react-router-dom';
import { obtenerSesion, cerrarSesion } from '../services/sesion';

// Solo deja pasar si hay sesión con token JWT y con el rol indicado; si no, envía al login
const RutaProtegida = ({ rol, children }) => {
  const sesion = obtenerSesion();

  // Sesión antigua sin token (de antes de usar JWT): se borra y se pide iniciar sesión de nuevo
  if (sesion && !sesion.token) {
    cerrarSesion();
    return <Navigate to="/login?sesion=expirada" replace />;
  }

  if (!sesion || sesion.rol !== rol) return <Navigate to="/login" replace />;
  return children;
};

export default RutaProtegida;
