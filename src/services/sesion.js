// Manejo de la sesión en localStorage (misma clave que el sitio HTML original)
export const obtenerSesion = () => JSON.parse(localStorage.getItem('usuarioSesion'));

export const guardarSesion = (sesion) => localStorage.setItem('usuarioSesion', JSON.stringify(sesion));

export const cerrarSesion = () => localStorage.removeItem('usuarioSesion');

// Formato de precios chilenos: 45000 -> "45.000"
export const formatearPrecio = (precio) => Math.round(precio).toLocaleString('es-CL');
