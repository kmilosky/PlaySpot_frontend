export type TipoServicio =
  | 'restaurante'
  | 'fuente_sodas'
  | 'servicentro'
  | 'servicio_mecanico'
  | 'minimarket';

/** Entidad ServicioCercano del modelo ER */
export interface ServicioCercano {
  id: string;
  idRecinto: string;
  recintoNombre?: string;
  nombre: string;
  tipo: TipoServicio;
  direccion: string;
  distancia: string;
  horarioApertura: string;
  horarioCierre: string;
  latitud: number;
  longitud: number;
  telefono?: string;
}

export const CATEGORIAS_SERVICIO: { id: TipoServicio | 'todos'; label: string; icon: string }[] = [
  { id: 'todos', label: 'Todos', icon: '📍' },
  { id: 'restaurante', label: 'Restaurantes', icon: '🍽️' },
  { id: 'fuente_sodas', label: 'Fuentes de sodas', icon: '🥤' },
  { id: 'servicentro', label: 'Servicentros', icon: '⛽' },
  { id: 'servicio_mecanico', label: 'Servicios mecánicos', icon: '🔧' },
];

export function getTipoServicioLabel(tipo: TipoServicio): string {
  const labels: Record<TipoServicio, string> = {
    restaurante: 'Restaurante',
    fuente_sodas: 'Fuente de sodas',
    servicentro: 'Servicentro',
    servicio_mecanico: 'Servicio mecánico',
    minimarket: 'Minimarket',
  };
  return labels[tipo];
}
