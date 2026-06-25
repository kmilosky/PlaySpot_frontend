import { Injectable } from '@angular/core';
import { Pago, MetodoPago } from '../../shared/interfaces/pago.interface';

const STORAGE_KEY = 'playspot_pagos';

@Injectable({ providedIn: 'root' })
export class PagoService {
  private getAll(): Pago[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  private save(pagos: Pago[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pagos));
  }

  crearPago(data: {
    idReserva: string;
    monto: number;
    metodoPago: MetodoPago;
  }): Pago {
    const pago: Pago = {
      idPago: `pago-${Date.now()}`,
      idReserva: data.idReserva,
      monto: data.monto,
      metodoPago: data.metodoPago,
      estadoPago: 'aprobado',
      fechaPago: new Date().toISOString(),
      referenciaTransaccion: `TX-${Date.now().toString(36).toUpperCase()}`,
    };

    const pagos = this.getAll();
    pagos.push(pago);
    this.save(pagos);
    return pago;
  }

  getPagoByReserva(idReserva: string): Pago | undefined {
    return this.getAll().find((p) => p.idReserva === idReserva);
  }

  getTodosPagos(): Pago[] {
    return this.getAll();
  }

  eliminarPorReserva(idReserva: string): void {
    this.save(this.getAll().filter((p) => p.idReserva !== idReserva));
  }
}
