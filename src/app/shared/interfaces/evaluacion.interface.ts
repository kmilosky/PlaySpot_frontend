/** Entidad Evaluacion del modelo ER */
export interface Evaluacion {
  idEvaluacion: string;
  idReserva: string;
  puntuacionGeneral: number;
  limpiezaCancha: number;
  puntualidad: number;
  aplicaVeto: boolean;
  comentarios: string;
  fechaEvaluacion: string;
}
