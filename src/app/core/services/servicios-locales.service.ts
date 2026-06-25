import { Injectable } from '@angular/core';
import { MockDataService } from './mock-data.service';
import {
  ServicioCercano,
  TipoServicio,
  getTipoServicioLabel,
} from '../../shared/interfaces/servicio-cercano.interface';
import { SERVICIOS_LOCALES_EXTRA } from '../mock/servicios-locales.mock';

/** Normaliza tipos legacy del mock a categorías actuales */
function normalizarTipo(tipo: string): TipoServicio {
  const map: Record<string, TipoServicio> = {
    comida: 'restaurante',
    bencinera: 'servicentro',
    restaurante: 'restaurante',
    fuente_sodas: 'fuente_sodas',
    servicentro: 'servicentro',
    servicio_mecanico: 'servicio_mecanico',
    minimarket: 'minimarket',
  };
  return map[tipo] ?? 'restaurante';
}

@Injectable({ providedIn: 'root' })
export class ServiciosLocalesService {
  constructor(private mockData: MockDataService) {}

  private getTodosServicios(): ServicioCercano[] {
    const deRecintos = this.mockData.getRecintos().flatMap((r) =>
      r.serviciosCercanos.map((s) => ({
        ...s,
        tipo: normalizarTipo(s.tipo as string),
        recintoNombre: r.nombre,
      }))
    );
    return [...deRecintos, ...SERVICIOS_LOCALES_EXTRA];
  }

  getServicios(filtros?: {
    tipo?: TipoServicio | 'todos';
    comuna?: string;
    busqueda?: string;
    recintoId?: string;
  }): ServicioCercano[] {
    let items = this.getTodosServicios();

    if (filtros?.recintoId) {
      items = items.filter((s) => s.idRecinto === filtros.recintoId);
    }
    if (filtros?.tipo && filtros.tipo !== 'todos') {
      items = items.filter((s) => s.tipo === filtros.tipo);
    }
    if (filtros?.comuna) {
      const recintoIds = this.mockData
        .getRecintosByComuna(filtros.comuna)
        .map((r) => r.id);
      items = items.filter((s) => recintoIds.includes(s.idRecinto));
    }
    if (filtros?.busqueda) {
      const q = filtros.busqueda.toLowerCase();
      items = items.filter(
        (s) =>
          s.nombre.toLowerCase().includes(q) ||
          s.direccion.toLowerCase().includes(q) ||
          (s.recintoNombre?.toLowerCase().includes(q) ?? false)
      );
    }

    return items.sort((a, b) => a.nombre.localeCompare(b.nombre));
  }

  getComunasConServicios(): string[] {
    return this.mockData.getComunas();
  }

  getLabel = getTipoServicioLabel;
}
