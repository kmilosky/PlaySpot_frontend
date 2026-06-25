export interface Rol {
  idRol: number;
  nombreRol: 'usuario' | 'admin' | 'propietario';
}

export const ROLES_MOCK: Rol[] = [
  { idRol: 1, nombreRol: 'usuario' },
  { idRol: 2, nombreRol: 'admin' },
  { idRol: 3, nombreRol: 'propietario' },
];

export function getRolById(idRol: number): Rol | undefined {
  return ROLES_MOCK.find((r) => r.idRol === idRol);
}

export function getRolByNombre(nombre: Rol['nombreRol']): Rol {
  return ROLES_MOCK.find((r) => r.nombreRol === nombre)!;
}
