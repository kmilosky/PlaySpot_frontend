import { ServicioCercano } from '../../shared/interfaces/servicio-cercano.interface';

/** Servicios adicionales en Chillán (fuentes de sodas, mecánicos, etc.) */
export const SERVICIOS_LOCALES_EXTRA: ServicioCercano[] = [
  {
    id: 'sl-1', idRecinto: 'r8', recintoNombre: 'Chillán Soccer',
    nombre: 'Fuente de Sodas El Parron', tipo: 'fuente_sodas',
    direccion: 'Av. O\'Higgins 450', distancia: '1.2 km',
    horarioApertura: '10:00', horarioCierre: '22:00',
    latitud: -36.6050, longitud: -72.1020, telefono: '+56 9 8765 4321',
  },
  {
    id: 'sl-2', idRecinto: 'r8', recintoNombre: 'Chillán Soccer',
    nombre: 'Taller Mecánico Rápido Chillán', tipo: 'servicio_mecanico',
    direccion: 'Av. Alonso de Ercilla 2650', distancia: '800m',
    horarioApertura: '08:30', horarioCierre: '19:00',
    latitud: -36.5995, longitud: -72.1120, telefono: '+56 9 7654 3210',
  },
  {
    id: 'sl-3', idRecinto: 'r10', recintoNombre: 'La Curva Soccer',
    nombre: 'Fuente de Sodas Don Pepe', tipo: 'fuente_sodas',
    direccion: 'Av. Vicente Méndez 1100', distancia: '400m',
    horarioApertura: '11:00', horarioCierre: '23:00',
    latitud: -36.6135, longitud: -72.0925, telefono: '+56 9 6543 2109',
  },
  {
    id: 'sl-4', idRecinto: 'r13', recintoNombre: 'CATO PADEL CHILLÁN',
    nombre: 'Automotriz Chillán Express', tipo: 'servicio_mecanico',
    direccion: 'Km 2.5 Camino a Cato', distancia: '600m',
    horarioApertura: '09:00', horarioCierre: '18:30',
    latitud: -36.6188, longitud: -72.0800, telefono: '+56 42 234 5678',
  },
  {
    id: 'sl-5', idRecinto: 'r16', recintoNombre: 'Complejo Deportivo Quilamapu',
    nombre: 'Restaurant El Gaucho', tipo: 'restaurante',
    direccion: 'Av. Paul Harris 780', distancia: '350m',
    horarioApertura: '12:00', horarioCierre: '23:00',
    latitud: -36.6110, longitud: -72.0965, telefono: '+56 9 5432 1098',
  },
  {
    id: 'sl-6', idRecinto: 'r15', recintoNombre: 'Tennis Club Chillán',
    nombre: 'Shell Servicentro Palermo', tipo: 'servicentro',
    direccion: 'Av. O\'Higgins 520', distancia: '450m',
    horarioApertura: '06:00', horarioCierre: '23:00',
    latitud: -36.6080, longitud: -72.0995,
  },
  {
    id: 'sl-7', idRecinto: 'r1', recintoNombre: 'Arena Providencia',
    nombre: 'Fuente de Sodas La Casona', tipo: 'fuente_sodas',
    direccion: 'Av. Providencia 2080', distancia: '300m',
    horarioApertura: '10:00', horarioCierre: '22:00',
    latitud: -33.4258, longitud: -72.6095,
  },
  {
    id: 'sl-8', idRecinto: 'r1', recintoNombre: 'Arena Providencia',
    nombre: 'Taller Mecánico Providencia', tipo: 'servicio_mecanico',
    direccion: 'Av. Providencia 2200', distancia: '500m',
    horarioApertura: '08:00', horarioCierre: '19:00',
    latitud: -33.4270, longitud: -72.6088, telefono: '+56 2 2345 6789',
  },
];
