// Validación y formato del RUT chileno (algoritmo módulo 11)

// Quita puntos, guion y espacios: "12.345.678-5" -> "123456785"
export const limpiarRut = (rut) => rut.replace(/[.\-\s]/g, '').toUpperCase();

// Calcula el dígito verificador del cuerpo del RUT
export const calcularDv = (cuerpo) => {
  let suma = 0;
  let multiplicador = 2;
  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += Number(cuerpo[i]) * multiplicador;
    multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
  }
  const resto = 11 - (suma % 11);
  if (resto === 11) return '0';
  if (resto === 10) return 'K';
  return String(resto);
};

// true si tiene 7 u 8 dígitos y el dígito verificador es correcto
export const esRutValido = (rut) => {
  const limpio = limpiarRut(rut);
  if (!/^\d{7,8}[0-9K]$/.test(limpio)) return false;
  return calcularDv(limpio.slice(0, -1)) === limpio.slice(-1);
};

// Da formato mientras se escribe: "123456785" -> "12.345.678-5"
export const formatearRut = (rut) => {
  const limpio = limpiarRut(rut).replace(/[^0-9K]/g, '').slice(0, 9);
  if (limpio.length <= 1) return limpio;
  const cuerpo = limpio.slice(0, -1).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${cuerpo}-${limpio.slice(-1)}`;
};
