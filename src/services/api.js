import axios from 'axios';
import { obtenerSesion, cerrarSesion } from './sesion';

// Cliente HTTP para el backend Spring Boot (nutrivida)
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 10000 // si el backend no responde en 10 segundos, la petición falla con un mensaje
});

// Antes de cada petición: si hay sesión, envía el token JWT en el header Authorization
api.interceptors.request.use(config => {
  const sesion = obtenerSesion();
  if (sesion?.token) {
    config.headers.Authorization = `Bearer ${sesion.token}`;
  }
  return config;
});

// Si el backend responde 401 (token vencido o inexistente), se cierra la sesión y se vuelve al login
api.interceptors.response.use(
  response => response,
  error => {
    const enLogin = error.config?.url?.includes('/auth/');
    if (error.response?.status === 401 && !enLogin) {
      cerrarSesion();
      window.location.href = '/login?sesion=expirada';
    }
    return Promise.reject(error);
  }
);

export default api;
