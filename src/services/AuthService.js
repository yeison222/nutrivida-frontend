import api from './api';

// Login y registro contra el backend: ambos devuelven { token, nombre, correo, rol }
class AuthService {
  login(correo, password) {
    return api.post('/auth/login', { correo, password });
  }

  // datos: { nombre, rut, correo, password, telefono, fechaNacimiento, objetivo }
  registrar(datos) {
    return api.post('/auth/registro', datos);
  }
}

export default new AuthService();
