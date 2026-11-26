import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import AuthService from '../services/AuthService';
import { guardarSesion } from '../services/sesion';

// Formato básico de correo: texto@texto.dominio
const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Validaciones del formulario en JavaScript (devuelve un objeto con el error de cada campo)
export const validarCampos = (correo, password) => {
  const errores = {};
  const correoLimpio = correo.trim();

  if (correoLimpio === '') {
    errores.correo = 'Ingresa tu correo electrónico.';
  } else if (!REGEX_CORREO.test(correoLimpio)) {
    errores.correo = 'El correo no tiene un formato válido (ej: nombre@correo.com).';
  }

  if (password === '') {
    errores.password = 'Ingresa tu contraseña.';
  } else if (password.length < 6) {
    errores.password = 'La contraseña debe tener al menos 6 caracteres.';
  } else if (password.includes(' ')) {
    errores.password = 'La contraseña no puede contener espacios.';
  }

  return errores;
};

// Inicio de sesión (login.html): valida en JavaScript y luego contra el backend (JWT)
const Login = () => {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [errores, setErrores] = useState({});
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const sesionExpirada = searchParams.get('sesion') === 'expirada';
  const vieneDeContratar = searchParams.get('contratar') === '1';

  // Al escribir se borra el error de ese campo
  const cambiarCorreo = (valor) => {
    setCorreo(valor);
    if (errores.correo) setErrores({ ...errores, correo: undefined });
  };

  const cambiarPassword = (valor) => {
    setPassword(valor);
    if (errores.password) setErrores({ ...errores, password: undefined });
  };

  const validarLogin = (event) => {
    event.preventDefault();
    setError('');

    // 1. Validación en JavaScript: si hay errores no se envía al backend
    const erroresEncontrados = validarCampos(correo, password);
    setErrores(erroresEncontrados);
    if (Object.keys(erroresEncontrados).length > 0) return;

    // 2. Validación en el backend: devuelve el token JWT si las credenciales son correctas
    setCargando(true);
    AuthService.login(correo.trim().toLowerCase(), password)
      .then(response => {
        const { token, nombre, correo: correoUsuario, rol } = response.data;
        guardarSesion({ token, nombre, correo: correoUsuario, rol });
        navigate(rol === 'nutricionista' ? '/nutricionista' : '/paciente');
      })
      .catch(err => {
        if (err.response?.status === 401) {
          setError('El correo no se encuentra registrado o la contraseña es incorrecta.');
        } else {
          setError('No se pudo conectar con el servidor. Verifica que el backend nutrivida esté en ejecución.');
        }
      })
      .finally(() => setCargando(false));
  };

  return (
    <div className="login-container">
      <h2>Ingreso al Sistema</h2>
      {sesionExpirada && <p className="error-msg">Tu sesión expiró o ya no es válida. Inicia sesión de nuevo.</p>}
      {vieneDeContratar && <p className="info-demo" style={{ marginTop: 0 }}>Inicia sesión (o regístrate) para contratar un plan.</p>}

      {/* noValidate: las validaciones las hace JavaScript (validarCampos) */}
      <form onSubmit={validarLogin} noValidate>
        <div className="form-group">
          <label htmlFor="correo">Correo Electrónico:</label>
          <input
            type="email"
            id="correo"
            placeholder="ejemplo@correo.com"
            value={correo}
            onChange={(e) => cambiarCorreo(e.target.value)}
            className={errores.correo ? 'input-error' : ''}
          />
          {errores.correo && <p className="error-campo">{errores.correo}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="password">Contraseña:</label>
          <input
            type="password"
            id="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => cambiarPassword(e.target.value)}
            className={errores.password ? 'input-error' : ''}
          />
          {errores.password && <p className="error-campo">{errores.password}</p>}
        </div>

        <button type="submit" className="btn-login" disabled={cargando}>
          {cargando ? 'Ingresando...' : 'Iniciar Sesión'}
        </button>
        {error && <p className="error-msg">{error}</p>}
      </form>

      <div className="enlaces-login">
        <p>¿No tienes una cuenta? <Link to="/registro">Regístrate aquí</Link></p>
        <p><Link to="/">← Volver a la página principal</Link></p>
      </div>

      <div className="info-demo">
        <strong>Ingreso con usuarios del sistema (autenticación JWT):</strong><br />
        • <em>Nutricionistas:</em> correo <code>@nutrivida.cl</code> (ej: m.fernandez@nutrivida.cl / 123456)<br />
        • <em>Pacientes:</em> ej: v.morales@gmail.com / 123456, o una cuenta creada en Registrarse.
      </div>
    </div>
  );
};

export default Login;
