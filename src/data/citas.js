// Citas con los 4 tipos de atención distribuidos entre los 4 nutricionistas (mismas del sitio original)
export const citas = [
  { id_cita: 'NV-1001', rut_paciente: '15.432.987-K', nombre_paciente: 'Gonzalo Arriagada', id_nutricionista: 1, especialidad: 'Control Metabólico', fecha: '2026-09-02', hora: '09:00 AM', estado: 'Confirmada' },
  { id_cita: 'NV-1002', rut_paciente: '18.765.432-1', nombre_paciente: 'Valentina Morales', id_nutricionista: 1, especialidad: 'Nutrición Deportiva', fecha: '2026-09-02', hora: '10:00 AM', estado: 'Pendiente' },
  { id_cita: 'NV-1003', rut_paciente: '19.876.543-2', nombre_paciente: 'Camila Valenzuela', id_nutricionista: 1, especialidad: 'Pérdida de Peso', fecha: '2026-09-04', hora: '11:00 AM', estado: 'Confirmada' },
  { id_cita: 'NV-1004', rut_paciente: '16.543.210-8', nombre_paciente: 'Felipe Soto', id_nutricionista: 1, especialidad: 'Alimentación Vegetariana / Vegana', fecha: '2026-09-04', hora: '03:00 PM', estado: 'Concretada' },
  { id_cita: 'NV-2001', rut_paciente: '17.111.222-3', nombre_paciente: 'Martín Sepúlveda', id_nutricionista: 2, especialidad: 'Nutrición Deportiva', fecha: '2026-09-01', hora: '09:00 AM', estado: 'Confirmada' },
  { id_cita: 'NV-2002', rut_paciente: '14.333.444-5', nombre_paciente: 'Daniela Castro', id_nutricionista: 2, especialidad: 'Pérdida de Peso', fecha: '2026-09-01', hora: '10:00 AM', estado: 'Pendiente' },
  { id_cita: 'NV-2003', rut_paciente: '12.555.666-7', nombre_paciente: 'Esteban Paredes', id_nutricionista: 2, especialidad: 'Control Metabólico', fecha: '2026-09-03', hora: '04:00 PM', estado: 'Confirmada' },
  { id_cita: 'NV-2004', rut_paciente: '13.777.888-9', nombre_paciente: 'Loreto Ugarte', id_nutricionista: 2, especialidad: 'Alimentación Vegetariana / Vegana', fecha: '2026-09-03', hora: '05:00 PM', estado: 'Inasistencia' },
  { id_cita: 'NV-3001', rut_paciente: '11.222.333-4', nombre_paciente: 'Ignacio Silva', id_nutricionista: 3, especialidad: 'Pérdida de Peso', fecha: '2026-09-01', hora: '10:00 AM', estado: 'Confirmada' },
  { id_cita: 'NV-3002', rut_paciente: '16.444.555-6', nombre_paciente: 'Patricia Godoy', id_nutricionista: 3, especialidad: 'Alimentación Vegetariana / Vegana', fecha: '2026-09-02', hora: '11:00 AM', estado: 'Pendiente' },
  { id_cita: 'NV-3003', rut_paciente: '18.666.777-8', nombre_paciente: 'Rodrigo Tapia', id_nutricionista: 3, especialidad: 'Control Metabólico', fecha: '2026-09-02', hora: '03:00 PM', estado: 'Confirmada' },
  { id_cita: 'NV-3004', rut_paciente: '20.888.999-0', nombre_paciente: 'Fernanda Rios', id_nutricionista: 3, especialidad: 'Nutrición Deportiva', fecha: '2026-09-03', hora: '04:00 PM', estado: 'Concretada' },
  { id_cita: 'NV-4001', rut_paciente: '19.123.456-7', nombre_paciente: 'Bastián Contreras', id_nutricionista: 4, especialidad: 'Alimentación Vegetariana / Vegana', fecha: '2026-09-02', hora: '09:00 AM', estado: 'Confirmada' },
  { id_cita: 'NV-4002', rut_paciente: '17.987.654-3', nombre_paciente: 'Javiera Muñoz', id_nutricionista: 4, especialidad: 'Control Metabólico', fecha: '2026-09-03', hora: '10:00 AM', estado: 'Pendiente' },
  { id_cita: 'NV-4003', rut_paciente: '15.654.321-9', nombre_paciente: 'Claudio Bravo', id_nutricionista: 4, especialidad: 'Nutrición Deportiva', fecha: '2026-09-03', hora: '03:00 PM', estado: 'Confirmada' },
  { id_cita: 'NV-4004', rut_paciente: '13.210.987-6', nombre_paciente: 'Andrea Molina', id_nutricionista: 4, especialidad: 'Pérdida de Peso', fecha: '2026-09-04', hora: '04:00 PM', estado: 'Concretada' }
];

// Imagen según la especialidad/plan de la cita
export const obtenerImagenEspecialidad = (especialidad) => {
  const esp = especialidad.toLowerCase();
  if (esp.includes('peso')) return '/img/perdida_peso.png';
  if (esp.includes('deport')) return '/img/deporte.png';
  if (esp.includes('metaból') || esp.includes('metabol')) return '/img/metabolico.png';
  if (esp.includes('vegetar') || esp.includes('vegan')) return '/img/vegetariano.png';
  return '/img/logo.png';
};
