import { MetodoPago } from './pago.interface';

export type EstadoReserva = 'confirmada' | 'pendiente' | 'cancelada';

/** Entidad Reserva del modelo ER */
export interface Reserva {
  id: string;
  codigo: string;
  userId: string;
  canchaId: string;
  recintoId: string;
  recintoNombre: string;
  canchaNombre: string;
  deporte: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  duracionHoras: number;
  precioPorHora: number;
  total: number;
  metodoPago: MetodoPago;
  estado: EstadoReserva;
  fechaCreacion: string;
}
