export type DiaSemana =
  | 'lunes'
  | 'martes'
  | 'miércoles'
  | 'jueves'
  | 'viernes'
  | 'sábado'
  | 'domingo';

/** Entidad HorarioDisponibilidad del modelo ER */
export interface HorarioDisponibilidad {
  idHorario: string;
  idCancha: string;
  diaSemana: DiaSemana;
  horaInicio: string;
  horaFin: string;
  disponible: boolean;
}

/** Slots horarios simplificados para la UI de reserva */
export interface HorarioDisponible {
  hora: string;
  disponible: boolean;
}
