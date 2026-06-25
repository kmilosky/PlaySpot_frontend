import { Cancha, Deporte } from '../../shared/interfaces/cancha.interface';
import {
  DiaSemana,
  HorarioDisponible,
  HorarioDisponibilidad,
} from '../../shared/interfaces/horario-disponibilidad.interface';
import { Recinto } from '../../shared/interfaces/recinto.interface';
import { ServicioCercano, TipoServicio } from '../../shared/interfaces/servicio-cercano.interface';

const DIAS: DiaSemana[] = [
  'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo',
];

const HORARIOS_BASE: HorarioDisponible[] = [
  { hora: '08:00', disponible: true },
  { hora: '09:00', disponible: true },
  { hora: '10:00', disponible: false },
  { hora: '11:00', disponible: true },
  { hora: '12:00', disponible: true },
  { hora: '13:00', disponible: false },
  { hora: '14:00', disponible: true },
  { hora: '15:00', disponible: true },
  { hora: '16:00', disponible: true },
  { hora: '17:00', disponible: false },
  { hora: '18:00', disponible: true },
  { hora: '19:00', disponible: true },
  { hora: '20:00', disponible: true },
  { hora: '21:00', disponible: true },
];

export function crearHorariosER(idCancha: string, apertura = '08:00', cierre = '22:00'): HorarioDisponibilidad[] {
  const horarios: HorarioDisponibilidad[] = [];
  DIAS.forEach((dia, i) => {
    horarios.push({
      idHorario: `h-${idCancha}-${i}`,
      idCancha,
      diaSemana: dia,
      horaInicio: apertura,
      horaFin: cierre,
      disponible: dia !== 'domingo',
    });
  });
  return horarios;
}

export function crearCancha(
  idRecinto: string,
  id: string,
  nombre: string,
  deporte: Deporte,
  superficie: string,
  capacidad: number,
  precio: number
): Cancha {
  return {
    id,
    idRecinto,
    nombre,
    deporte,
    superficie,
    capacidad,
    precioPorHora: precio,
    precioBloque: precio,
    estado: 'disponible',
    horariosDisponibles: HORARIOS_BASE.map((h) => ({ ...h })),
    horariosDisponibilidad: crearHorariosER(id),
  };
}

export function crearServicio(
  idRecinto: string,
  recintoLat: number,
  recintoLng: number,
  data: {
    id: string;
    nombre: string;
    tipo: TipoServicio;
    distancia: string;
    horarioApertura: string;
    horarioCierre: string;
    direccion?: string;
    latitud?: number;
    longitud?: number;
  }
): ServicioCercano {
  return {
    idRecinto,
    id: data.id,
    nombre: data.nombre,
    tipo: data.tipo,
    distancia: data.distancia,
    horarioApertura: data.horarioApertura,
    horarioCierre: data.horarioCierre,
    direccion: data.direccion ?? `Cerca de ${idRecinto}`,
    latitud: data.latitud ?? recintoLat + 0.002,
    longitud: data.longitud ?? recintoLng + 0.002,
  };
}

export { getRecintosChillan } from './recintos-chillan.mock';

