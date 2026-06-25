import { Injectable } from '@angular/core';
import { HistorialReserva } from '../../shared/interfaces/historial-reserva.interface';
import { EstadoReserva } from '../../shared/interfaces/reserva.interface';

const STORAGE_KEY = 'playspot_historial_reservas';

@Injectable({ providedIn: 'root' })
export class HistorialReservaService {
  private getAll(): HistorialReserva[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  private save(items: HistorialReserva[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  registrarCambio(data: {
    idReserva: string;
    estadoAnterior: EstadoReserva | null;
    estadoNuevo: EstadoReserva;
    descripcionCambio: string;
  }): HistorialReserva {
    const entry: HistorialReserva = {
      idHistorial: `hist-${Date.now()}`,
      idReserva: data.idReserva,
      estadoAnterior: data.estadoAnterior,
      estadoNuevo: data.estadoNuevo,
      fechaCambio: new Date().toISOString(),
      descripcionCambio: data.descripcionCambio,
    };

    const items = this.getAll();
    items.push(entry);
    this.save(items);
    return entry;
  }

  getByReserva(idReserva: string): HistorialReserva[] {
    return this.getAll().filter((h) => h.idReserva === idReserva);
  }

  getTodos(): HistorialReserva[] {
    return this.getAll();
  }

  eliminarPorReserva(idReserva: string): void {
    this.save(this.getAll().filter((h) => h.idReserva !== idReserva));
  }
}
