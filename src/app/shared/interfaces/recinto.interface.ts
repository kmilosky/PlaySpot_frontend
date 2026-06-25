export type TipoServicio = 'bencinera' | 'comida' | 'minimarket';
export type EstadoRecinto = 'activo' | 'inactivo' | 'mantenimiento';

import { Cancha, Deporte } from './cancha.interface';
import { ServicioCercano } from './servicio-cercano.interface';

/** Entidad RecintoDeportivo del modelo ER */
export interface Recinto {
  id: string;
  idPropietario: string;
  nombre: string;
  descripcion: string;
  direccion: string;
  comuna: string;
  ciudad: string;
  deportes: Deporte[];
  rating: number;
  precioDesde: number;
  imagen: string;
  imagenes: string[];
  latitud: number;
  longitud: number;
  estadoRecinto: EstadoRecinto;
  serviciosCercanos: ServicioCercano[];
  horarioApertura: string;
  horarioCierre: string;
  canchas: Cancha[];
  destacado?: boolean;
}
