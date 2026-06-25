export type EstadoCuenta = 'activa' | 'suspendida' | 'inactiva';

/** Entidad Usuario del modelo ER */
export interface User {
  id: string;
  rut: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  password?: string;
  estadoCuenta: EstadoCuenta;
  fechaRegistro: string;
  idRol: number;
  /** Derivado del idRol para compatibilidad con la UI */
  rol: 'usuario' | 'admin' | 'propietario';
}
