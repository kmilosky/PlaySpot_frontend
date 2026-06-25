import { EstadoReserva } from './reserva.interface';

/** Entidad HistorialReserva del modelo ER */
export interface HistorialReserva {
  idHistorial: string;
  idReserva: string;
  estadoAnterior: EstadoReserva | null;
  estadoNuevo: EstadoReserva;
  fechaCambio: string;
  descripcionCambio: string;
}
