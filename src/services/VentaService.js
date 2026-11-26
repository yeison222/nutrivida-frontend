import api from './api';

// Ventas del paciente con sesión (el token JWT lo agrega api.js)
class VentaService {
  // El paciente contrata un plan: el backend calcula el total y la deja a su nombre
  contratar(planId, sesiones) {
    return api.post('/ventas/contratar', { planId, sesiones });
  }

  // Planes contratados por el paciente con sesión
  misVentas() {
    return api.get('/ventas/mis-ventas');
  }
}

export default new VentaService();
