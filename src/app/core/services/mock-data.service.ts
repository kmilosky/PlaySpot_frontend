import { Injectable } from '@angular/core';
import { Recinto } from '../../shared/interfaces/recinto.interface';
import { Cancha } from '../../shared/interfaces/cancha.interface';
import { ROLES_MOCK } from '../../shared/interfaces/rol.interface';
import {
  crearCancha,
  crearServicio,
  getRecintosChillan,
} from '../mock/mock-data.factory';
import { imagenRecinto } from '../mock/recinto-images';

@Injectable({ providedIn: 'root' })
export class MockDataService {
  readonly roles = ROLES_MOCK;

  private recintos: Recinto[] = [
    ...this.buildRecintosBase(),
    ...getRecintosChillan(),
  ];

  private buildRecintosBase(): Recinto[] {
    const items: Omit<Recinto, 'canchas' | 'serviciosCercanos'>[] = [
      {
        id: 'r1', idPropietario: 'prop-1', nombre: 'Arena Providencia',
        descripcion: 'Complejo deportivo premium en el corazón de Providencia. Canchas de fútbol 7, pádel y tenis con iluminación LED y vestuarios modernos.',
        direccion: 'Av. Providencia 2145', comuna: 'Providencia', ciudad: 'Santiago',
        deportes: ['fútbol', 'pádel', 'tenis'], rating: 4.8, precioDesde: 15000,
        ...imagenRecinto('r1', ['r1-2.jpg']),
        latitud: -33.4264, longitud: -70.6108, estadoRecinto: 'activo',
        horarioApertura: '07:00', horarioCierre: '23:00', destacado: true,
      },
      {
        id: 'r2', idPropietario: 'prop-1', nombre: 'Club Deportivo Ñuñoa',
        descripcion: 'Tradición deportiva en Ñuñoa desde 1998. Instalaciones amplias con canchas de básquetbol, vóleibol y fútbol.',
        direccion: 'Av. Grecia 1800', comuna: 'Ñuñoa', ciudad: 'Santiago',
        deportes: ['básquetbol', 'vóleibol', 'fútbol'], rating: 4.5, precioDesde: 12000,
        ...imagenRecinto('r2'),
        latitud: -33.4569, longitud: -70.5975, estadoRecinto: 'activo',
        horarioApertura: '08:00', horarioCierre: '22:00', destacado: true,
      },
      {
        id: 'r3', idPropietario: 'prop-2', nombre: 'Padel Club Las Condes',
        descripcion: 'El mejor club de pádel de Las Condes. Canchas profesionales con reserva online y tienda de accesorios.',
        direccion: 'Av. Apoquindo 4500', comuna: 'Las Condes', ciudad: 'Santiago',
        deportes: ['pádel', 'tenis'], rating: 4.9, precioDesde: 20000,
        ...imagenRecinto('r3'),
        latitud: -33.4087, longitud: -70.5672, estadoRecinto: 'activo',
        horarioApertura: '07:00', horarioCierre: '23:30', destacado: true,
      },
      {
        id: 'r4', idPropietario: 'prop-2', nombre: 'Estadio Municipal Maipú',
        descripcion: 'Recinto municipal con canchas de fútbol 11 y 7. Precios accesibles y estacionamiento gratuito.',
        direccion: 'Av. Los Pajaritos 3200', comuna: 'Maipú', ciudad: 'Santiago',
        deportes: ['fútbol'], rating: 4.2, precioDesde: 8000,
        ...imagenRecinto('r4'),
        latitud: -33.5112, longitud: -70.7583, estadoRecinto: 'activo',
        horarioApertura: '09:00', horarioCierre: '21:00',
      },
      {
        id: 'r5', idPropietario: 'prop-1', nombre: 'Sport Center Viña del Mar',
        descripcion: 'Complejo deportivo frente al mar con tenis, vóleibol de playa y fútbol. Ideal para verano.',
        direccion: 'Av. San Martín 850', comuna: 'Viña del Mar', ciudad: 'Valparaíso',
        deportes: ['tenis', 'vóleibol', 'fútbol'], rating: 4.6, precioDesde: 10000,
        ...imagenRecinto('r5'),
        latitud: -33.0245, longitud: -71.5518, estadoRecinto: 'activo',
        horarioApertura: '08:00', horarioCierre: '22:00', destacado: true,
      },
      {
        id: 'r6', idPropietario: 'prop-2', nombre: 'Multideportivo La Florida',
        descripcion: 'Centro multideportivo con instalaciones para toda la familia. Clases grupales y arriendo por hora.',
        direccion: 'Av. Vicuña Mackenna 6100', comuna: 'La Florida', ciudad: 'Santiago',
        deportes: ['fútbol', 'básquetbol', 'vóleibol', 'pádel'], rating: 4.4, precioDesde: 11000,
        ...imagenRecinto('r6'),
        latitud: -33.5212, longitud: -70.5989, estadoRecinto: 'activo',
        horarioApertura: '07:30', horarioCierre: '22:30',
      },
      {
        id: 'r7', idPropietario: 'prop-2', nombre: 'Tennis Club Concepción',
        descripcion: 'Club histórico de tenis en el sur de Chile. Canchas de primer nivel y academia juvenil.',
        direccion: 'Av. Pedro de Valdivia 1200', comuna: 'Concepción', ciudad: 'Biobío',
        deportes: ['tenis', 'pádel'], rating: 4.7, precioDesde: 13000,
        ...imagenRecinto('r7'),
        latitud: -36.8201, longitud: -73.0444, estadoRecinto: 'activo',
        horarioApertura: '08:00', horarioCierre: '21:00',
      },
    ];

    const canchasMap: Record<string, Cancha[]> = {
      r1: [
        crearCancha('r1', 'c1', 'Cancha Fútbol 7 Norte', 'fútbol', 'Césped sintético', 14, 18000),
        crearCancha('r1', 'c2', 'Cancha Fútbol 7 Sur', 'fútbol', 'Césped sintético', 14, 18000),
        crearCancha('r1', 'c3', 'Pádel Premium 1', 'pádel', 'Cristal', 4, 22000),
        crearCancha('r1', 'c4', 'Tenis Central', 'tenis', 'Polvo de ladrillo', 4, 15000),
      ],
      r2: [
        crearCancha('r2', 'c5', 'Básquetbol Principal', 'básquetbol', 'Parquet', 10, 14000),
        crearCancha('r2', 'c6', 'Vóleibol Indoor', 'vóleibol', 'Madera', 12, 12000),
        crearCancha('r2', 'c7', 'Fútbol 5 Techado', 'fútbol', 'Césped sintético', 10, 16000),
      ],
      r3: [
        crearCancha('r3', 'c8', 'Pádel 1 - Panorámica', 'pádel', 'Cristal', 4, 25000),
        crearCancha('r3', 'c9', 'Pádel 2 - Central', 'pádel', 'Cristal', 4, 25000),
        crearCancha('r3', 'c10', 'Tenis Profesional', 'tenis', 'Hard court', 4, 20000),
      ],
      r4: [
        crearCancha('r4', 'c11', 'Fútbol 11 Principal', 'fútbol', 'Césped natural', 22, 35000),
        crearCancha('r4', 'c12', 'Fútbol 7 A', 'fútbol', 'Césped sintético', 14, 12000),
        crearCancha('r4', 'c13', 'Fútbol 7 B', 'fútbol', 'Césped sintético', 14, 12000),
      ],
      r5: [
        crearCancha('r5', 'c14', 'Tenis Vista al Mar', 'tenis', 'Polvo de ladrillo', 4, 12000),
        crearCancha('r5', 'c15', 'Vóleibol Playa 1', 'vóleibol', 'Arena', 8, 10000),
        crearCancha('r5', 'c16', 'Fútbol Playa', 'fútbol', 'Arena', 10, 15000),
      ],
      r6: [
        crearCancha('r6', 'c17', 'Fútbol 7 La Florida', 'fútbol', 'Césped sintético', 14, 15000),
        crearCancha('r6', 'c18', 'Básquetbol Cubierto', 'básquetbol', 'Parquet', 10, 13000),
        crearCancha('r6', 'c19', 'Pádel Familiar', 'pádel', 'Muro', 4, 18000),
        crearCancha('r6', 'c20', 'Vóleibol Sala', 'vóleibol', 'Madera', 12, 11000),
      ],
      r7: [
        crearCancha('r7', 'c21', 'Tenis 1 - Central', 'tenis', 'Hard court', 4, 15000),
        crearCancha('r7', 'c22', 'Tenis 2 - Lateral', 'tenis', 'Hard court', 4, 13000),
        crearCancha('r7', 'c23', 'Pádel Biobío', 'pádel', 'Cristal', 4, 18000),
      ],
    };

    const serviciosMap: Record<string, ReturnType<typeof crearServicio>[]> = {
      r1: [
        crearServicio('r1', -33.4264, -70.6108, { id: 's1', nombre: 'Copec Providencia', tipo: 'servicentro', distancia: '200m', horarioApertura: '06:00', horarioCierre: '22:00' }),
        crearServicio('r1', -33.4264, -70.6108, { id: 's2', nombre: 'Burger Lab', tipo: 'restaurante', distancia: '150m', horarioApertura: '12:00', horarioCierre: '23:00' }),
        crearServicio('r1', -33.4264, -70.6108, { id: 's3', nombre: 'Unimarc Express', tipo: 'minimarket', distancia: '300m', horarioApertura: '08:00', horarioCierre: '21:00' }),
      ],
      r2: [
        crearServicio('r2', -33.4569, -70.5975, { id: 's4', nombre: 'Shell Ñuñoa', tipo: 'servicentro', distancia: '400m', horarioApertura: '06:00', horarioCierre: '23:00' }),
        crearServicio('r2', -33.4569, -70.5975, { id: 's5', nombre: 'Pizza Express Ñuñoa', tipo: 'restaurante', distancia: '250m', horarioApertura: '11:00', horarioCierre: '00:00' }),
      ],
      r3: [
        crearServicio('r3', -33.4087, -70.5672, { id: 's6', nombre: 'Petrobras Apoquindo', tipo: 'servicentro', distancia: '500m', horarioApertura: '06:00', horarioCierre: '22:00' }),
        crearServicio('r3', -33.4087, -70.5672, { id: 's7', nombre: 'Starbucks Apoquindo', tipo: 'restaurante', distancia: '100m', horarioApertura: '07:00', horarioCierre: '21:00' }),
        crearServicio('r3', -33.4087, -70.5672, { id: 's8', nombre: 'Jumbo Express', tipo: 'minimarket', distancia: '600m', horarioApertura: '08:00', horarioCierre: '22:00' }),
      ],
      r4: [
        crearServicio('r4', -33.5112, -70.7583, { id: 's9', nombre: 'Copec Maipú', tipo: 'servicentro', distancia: '350m', horarioApertura: '06:00', horarioCierre: '22:00' }),
        crearServicio('r4', -33.5112, -70.7583, { id: 's10', nombre: 'Minimarket Don Pedro', tipo: 'minimarket', distancia: '200m', horarioApertura: '07:00', horarioCierre: '22:00' }),
      ],
      r5: [
        crearServicio('r5', -33.0245, -71.5518, { id: 's11', nombre: 'Shell Reñaca', tipo: 'servicentro', distancia: '800m', horarioApertura: '06:00', horarioCierre: '23:00' }),
        crearServicio('r5', -33.0245, -71.5518, { id: 's12', nombre: 'Empanadas del Mar', tipo: 'restaurante', distancia: '150m', horarioApertura: '10:00', horarioCierre: '22:00' }),
      ],
      r6: [
        crearServicio('r6', -33.5212, -70.5989, { id: 's13', nombre: 'Copec La Florida', tipo: 'servicentro', distancia: '450m', horarioApertura: '06:00', horarioCierre: '22:00' }),
        crearServicio('r6', -33.5212, -70.5989, { id: 's14', nombre: 'McDonald\'s Florida Center', tipo: 'restaurante', distancia: '700m', horarioApertura: '10:00', horarioCierre: '23:00' }),
        crearServicio('r6', -33.5212, -70.5989, { id: 's15', nombre: 'OK Market', tipo: 'minimarket', distancia: '180m', horarioApertura: '08:00', horarioCierre: '21:00' }),
      ],
      r7: [
        crearServicio('r7', -36.8201, -73.0444, { id: 's16', nombre: 'Terpel Concepción', tipo: 'servicentro', distancia: '300m', horarioApertura: '06:00', horarioCierre: '22:00' }),
        crearServicio('r7', -36.8201, -73.0444, { id: 's17', nombre: 'Café del Club', tipo: 'restaurante', distancia: '50m', horarioApertura: '08:00', horarioCierre: '20:00' }),
      ],
    };

    return items.map((r) => ({
      ...r,
      canchas: canchasMap[r.id],
      serviciosCercanos: serviciosMap[r.id],
    }));
  }

  getRecintos(): Recinto[] {
    return [...this.recintos];
  }

  getRecintoById(id: string): Recinto | undefined {
    return this.recintos.find((r) => r.id === id);
  }

  getCancha(recintoId: string, canchaId: string): Cancha | undefined {
    return this.getRecintoById(recintoId)?.canchas.find((c) => c.id === canchaId);
  }

  getRecintosDestacados(): Recinto[] {
    return this.recintos.filter((r) => r.destacado);
  }

  getRecintosByComuna(comuna: string): Recinto[] {
    return this.recintos.filter((r) => r.comuna === comuna);
  }

  getComunas(): string[] {
    return [...new Set(this.recintos.map((r) => r.comuna))].sort();
  }

  getDeportes(): string[] {
    const deportes = new Set<string>();
    this.recintos.forEach((r) => r.deportes.forEach((d) => deportes.add(d)));
    return [...deportes].sort();
  }

  getTotalRecintos(): number {
    return this.recintos.length;
  }

  filtrarRecintos(filtros: {
    busqueda?: string;
    deporte?: string;
    comuna?: string;
    precioMax?: number;
  }): Recinto[] {
    return this.recintos.filter((r) => {
      if (filtros.busqueda) {
        const q = filtros.busqueda.toLowerCase();
        const match =
          r.nombre.toLowerCase().includes(q) ||
          r.comuna.toLowerCase().includes(q) ||
          r.ciudad.toLowerCase().includes(q) ||
          r.direccion.toLowerCase().includes(q);
        if (!match) return false;
      }
      if (filtros.deporte && !r.deportes.includes(filtros.deporte as Recinto['deportes'][0])) {
        return false;
      }
      if (filtros.comuna && r.comuna !== filtros.comuna) return false;
      if (filtros.precioMax && r.precioDesde > filtros.precioMax) return false;
      return r.estadoRecinto === 'activo';
    });
  }
}
