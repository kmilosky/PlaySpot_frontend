export type TipoNotificacion = 'reserva' | 'pago' | 'cancelacion' | 'sistema';

/** Entidad Notificacion del modelo ER */
export interface Notificacion {
  idNotificacion: string;
  idUsuario: string;
  tipoNotificacion: TipoNotificacion;
  mensaje: string;
  fechaEnvio: string;
  leida: boolean;
}
