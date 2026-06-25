/** Entidad Ruta del modelo ER */
export interface Ruta {
  idRuta: string;
  idUsuario: string;
  idRecinto: string;
  origen: string;
  destino: string;
  distanciaKm: number;
  duracionEstimada: string;
  fechaConsulta: string;
}
