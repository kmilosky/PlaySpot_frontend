export type Deporte = 'fútbol' | 'pádel' | 'tenis' | 'básquetbol' | 'vóleibol';
export type EstadoCancha = 'disponible' | 'ocupada' | 'mantenimiento';

import { HorarioDisponible, HorarioDisponibilidad } from './horario-disponibilidad.interface';

/** Entidad Cancha del modelo ER */
export interface Cancha {
  id: string;
  idRecinto: string;
  nombre: string;
  deporte: Deporte;
  superficie: string;
  capacidad: number;
  precioPorHora: number;
  precioBloque: number;
  estado: EstadoCancha;
  horariosDisponibles: HorarioDisponible[];
  horariosDisponibilidad: HorarioDisponibilidad[];
}
