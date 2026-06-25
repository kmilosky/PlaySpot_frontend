export type MetodoPago = 'webpay' | 'tarjeta' | 'transferencia';
export type EstadoPago = 'aprobado' | 'pendiente' | 'rechazado';

/** Entidad Pago del modelo ER */
export interface Pago {
  idPago: string;
  idReserva: string;
  monto: number;
  metodoPago: MetodoPago;
  estadoPago: EstadoPago;
  fechaPago: string;
  referenciaTransaccion: string;
}
