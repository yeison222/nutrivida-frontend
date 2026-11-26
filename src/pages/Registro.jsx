import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthService from '../services/AuthService';
import { esRutValido, formatearRut } from '../utils/rut';

// Formato básico de correo: texto@texto.dominio
const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Nombre: solo letras (con tildes y ñ) y espacios
const REGEX_NOMBRE = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü ]+$/;
// Celular chileno: 9 dígitos que empiezan con 9 (se acepta con o sin +56)
const esCelularValido = (telefono) => {
  let digitos = telefono.replace(/\D/g, '');
  if (digitos.startsWith('56') && digitos.length === 11) digitos = digitos.slice(2);
  return /^9\d{8}$/.test(digitos);
};

// Objetivos nutricionales (coinciden con los planes de la clínica)
export const OBJETIVOS = [
  'Pérdida de Peso',
  'Nutrición Deportiva y Recomposición Corporal',
  'Control Metabólico (diabetes, hipertensión)',
  'Alimentación Vegetariana / Vegana'
];

// Validaciones del formulario en JavaScript (devuelve un objeto con el error de cada campo)
export const validarRegistro = ({ nombre, rut, correo, telefono, fechaNacimiento, objetivo, password, confirmar }) => {
  const errores = {};
  const nombreLimpio = nombre.trim();
  const correoLimpio = correo.trim();

  if (nombreLimpio === '') {
    errores.nombre = 'Ingresa tu nombre completo.';
  } else if (nombreLimpio.length < 3) {
    errores.nombre = 'El nombre debe tener al menos 3 caracteres.';
  } else if (!REGEX_NOMBRE.test(nombreLimpio)) {
    errores.nombre = 'El nombre solo puede contener letras y espacios.';
  }

  if (rut.trim() === '') {
    errores.rut = 'Ingresa tu RUT.';
  } else if (!esRutValido(rut)) {
    errores.rut = 'El RUT no es válido. Revisa el dígito verificador (ej: 12.345.678-5).';
  }

  if (correoLimpio === '') {
    errores.correo = 'Ingresa tu correo electrónico.';
  } else if (!REGEX_CORREO.test(correoLimpio)) {
    errores.correo = 'El correo no tiene un formato válido (ej: nombre@correo.com).';
  }

  if (telefono.trim() === '') {
    errores.telefono = 'Ingresa tu teléfono celular.';
  } else if (!esCelularValido(telefono)) {
    errores.telefono = 'Ingresa un celular chileno válido (ej: +56 9 1234 5678).';
  }

  if (fechaNacimiento === '') {
    errores.fechaNacimiento = 'Ingresa tu fecha de nacimiento.';
  } else {
    const fecha = new Date(fechaNacimiento);
    const hoy = new Date();
    const edad = hoy.getFullYear() - fecha.getFullYear();
    if (fecha > hoy) errores.fechaNacimiento = 'La fecha de nacimiento no puede ser futura.';
    else if (edad > 120) errores.fechaNacimiento = 'Revisa el año de nacimiento.';
  }

  if (objetivo === '') {
    errores.objetivo = 'Selecciona tu objetivo nutricional.';
  }

  if (password === '') {
    errores.password = 'Ingresa una contraseña.';
  } else if (password.length < 6) {
    errores.password = 'La contraseña debe tener al menos 6 caracteres.';
  } else if (password.includes(' ')) {
    errores.password = 'La contraseña no puede contener espacios.';
  }

  if (confirmar === '') {
    errores.confirmar = 'Repite la contraseña.';
  } else if (confirmar !== password) {
    errores.confirmar = 'Las contraseñas no coinciden.';
  }

  return errores;
};

const VACIO = { nombre: '', rut: '', correo: '', telefono: '', fechaNacimiento: '', objetivo: '', password: '', confirmar: '' };

// Registro de pacientes (registro.html): valida en JavaScript y crea la cuenta en el backend
const Registro = () => {
  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [error, setError] = useState('');
  const [exito, setExito] = useState(false);
  const [cargando, setCargando] = useState(false);

  // Actualiza un campo y borra su mensaje de error
  const cambiar = (campo) => (e) => {
    // El RUT se formatea solo mientras se escribe (puntos y guion)
    const valor = campo === 'rut' ? formatearRut(e.target.value) : e.target.value;
    setDatos({ ...datos, [campo]: valor });
    if (errores[campo]) setErrores({ ...errores, [campo]: undefined });
  };

  const registrarPaciente = (event) => {
    event.preventDefault();
    setError('');

    // 1. Validación en JavaScript: si hay errores no se envía al backend
    const erroresEncontrados = validarRegistro(datos);
    setErrores(erroresEncontrados);
    if (Object.keys(erroresEncontrados).length > 0) return;

    // 2. Registro en el backend (la contraseña se guarda encriptada con BCrypt)
    setCargando(true);
    AuthService.registrar({
      nombre: datos.nombre.trim(),
      rut: datos.rut,
      correo: datos.correo.trim().toLowerCase(),
      password: datos.password,
      telefono: datos.telefono.trim(),
      fechaNacimiento: datos.fechaNacimiento,
      objetivo: datos.objetivo
    })
      .then(() => setExito(true))
      .catch(err => {
        // 409: el backend indica si se repite el correo o el RUT
        if (err.response?.status === 409) setError(err.response.data || 'Este correo o RUT ya está registrado.');
        else if (err.response?.status === 400) setError(err.response.data);
        else setError('No se pudo conectar con el servidor. Verifica que el backend nutrivida esté en ejecución.');
      })
      .finally(() => setCargando(false));
  };

  // Campo con su etiqueta y su mensaje de error
  const campo = (id, etiqueta, tipo, placeholder, extra = {}) => (
    <div className="form-group">
      <label htmlFor={id}>{etiqueta}</label>
      <input
        type={tipo}
        id={id}
        placeholder={placeholder}
        value={datos[id]}
        onChange={cambiar(id)}
        className={errores[id] ? 'input-error' : ''}
        {...extra}
      />
      {errores[id] && <p className="error-campo">{errores[id]}</p>}
    </div>
  );

  const hoy = new Date().toISOString().split('T')[0];

  return (
    <div className="login-container registro-container">
      <h2>Registro de Nuevo Paciente</h2>

      {exito ? (
        <div className="registro-exito">
          <h3>¡Registro Completado con Éxito! 🎉</h3>
          <p>Tu cuenta ha sido creada correctamente. Ya puedes iniciar sesión con tus credenciales.</p>
          <Link to="/login" className="btn">Ir a Iniciar Sesión</Link>
        </div>
      ) : (
        /* noValidate: las validaciones las hace JavaScript (validarRegistro) */
        <form onSubmit={registrarPaciente} noValidate>
          {campo('nombre', 'Nombre Completo:', 'text', 'Ej: Juan Pérez')}
          {campo('rut', 'RUT:', 'text', 'Ej: 12.345.678-5')}
          {campo('correo', 'Correo Electrónico:', 'email', 'paciente@correo.com')}
          {campo('telefono', 'Teléfono Celular:', 'tel', '+56 9 1234 5678')}
          {campo('fechaNacimiento', 'Fecha de Nacimiento:', 'date', '', { max: hoy })}

          <div className="form-group">
            <label htmlFor="objetivo">Objetivo Nutricional:</label>
            <select
              id="objetivo"
              value={datos.objetivo}
              onChange={cambiar('objetivo')}
              className={errores.objetivo ? 'input-error' : ''}
            >
              <option value="">-- Selecciona tu objetivo --</option>
              {OBJETIVOS.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
            {errores.objetivo && <p className="error-campo">{errores.objetivo}</p>}
          </div>
          {campo('password', 'Contraseña:', 'password', 'Mínimo 6 caracteres')}
          {campo('confirmar', 'Confirmar Contraseña:', 'password', 'Repite la contraseña')}

          <button type="submit" className="btn-login" disabled={cargando}>
            {cargando ? 'Creando cuenta...' : 'Crear Cuenta'}
          </button>
          {error && <p className="error-msg">{error}</p>}
        </form>
      )}

      <div className="enlaces-login">
        <p>¿Ya tienes una cuenta? <Link to="/login">Inicia sesión aquí</Link></p>
        <p><Link to="/">← Volver a la página principal</Link></p>
      </div>
    </div>
  );
};

export default Registro;
