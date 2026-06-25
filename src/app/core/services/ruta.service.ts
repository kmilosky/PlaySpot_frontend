import { Injectable } from '@angular/core';
import { Ruta } from '../../shared/interfaces/ruta.interface';
import { Recinto } from '../../shared/interfaces/recinto.interface';

const STORAGE_KEY = 'playspot_rutas';

@Injectable({ providedIn: 'root' })
export class RutaService {
  private getAll(): Ruta[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  private save(items: Ruta[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  /** Simula consulta de ruta hacia un recinto (entidad Ruta del ER) */
  consultarRuta(data: {
    idUsuario: string;
    recinto: Recinto;
    origen?: string;
  }): Ruta {
    const distanciaKm = +(Math.random() * 8 + 1).toFixed(1);
    const minutos = Math.round(distanciaKm * 3 + 5);

    const ruta: Ruta = {
      idRuta: `ruta-${Date.now()}`,
      idUsuario: data.idUsuario,
      idRecinto: data.recinto.id,
      origen: data.origen ?? 'Mi ubicación',
      destino: `${data.recinto.direccion}, ${data.recinto.comuna}`,
      distanciaKm,
      duracionEstimada: `${minutos} min`,
      fechaConsulta: new Date().toISOString(),
    };

    const items = this.getAll();
    items.push(ruta);
    this.save(items);
    return ruta;
  }

  getByUsuario(idUsuario: string): Ruta[] {
    return this.getAll()
      .filter((r) => r.idUsuario === idUsuario)
      .sort((a, b) => new Date(b.fechaConsulta).getTime() - new Date(a.fechaConsulta).getTime());
  }
}
