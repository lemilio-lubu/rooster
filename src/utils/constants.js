export const ROLES = ['Administrador', 'Pasante', 'Trabajador'];

export const LS_KEYS = {
  EMPLOYEES: 'family_employees',
  LOGS: 'family_logs',
  SEDES: 'family_sedes',
  AREAS: 'family_areas',
  ADMINS: 'family_admins'
};

export const DEFAULT_EMPLOYEES = [
  { id: '1', cedula: '12345678', name: 'Ana Arango', role: 'Administrador', area: 'Gerencia', sede: 'Sede Principal' },
  { id: '2', cedula: '87654321', name: 'Beto Benitez', role: 'Trabajador', area: 'Desarrollo', sede: 'Sede Norte' }
];

export const DEFAULT_SEDES = ['Sede Principal', 'Sede Norte', 'Sede Sur'];
export const DEFAULT_AREAS = ['Gerencia', 'Desarrollo', 'Diseño', 'Soporte'];
export const DEFAULT_ADMINS = [{ id: '1', name: 'Admin Master', user: 'admin_1' }];
