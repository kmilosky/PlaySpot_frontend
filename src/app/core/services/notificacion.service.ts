import { Injectable } from '@angular/core';
import { Notificacion, TipoNotificacion } from '../../shared/interfaces/notificacion.interface';

const STORAGE_KEY = 'playspot_notificaciones';

@Injectable({ providedIn: 'root' })
export class NotificacionService {
  private getAll(): Notificacion[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  private save(items: Notificacion[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  enviar(data: {
    idUsuario: string;
    tipoNotificacion: TipoNotificacion;
    mensaje: string;
  }): Notificacion {
    const notif: Notificacion = {
      idNotificacion: `notif-${Date.now()}`,
      idUsuario: data.idUsuario,
      tipoNotificacion: data.tipoNotificacion,
      mensaje: data.mensaje,
      fechaEnvio: new Date().toISOString(),
      leida: false,
    };

    const items = this.getAll();
    items.push(notif);
    this.save(items);
    return notif;
  }

  getByUsuario(idUsuario: string): Notificacion[] {
    return this.getAll()
      .filter((n) => n.idUsuario === idUsuario)
      .sort((a, b) => new Date(b.fechaEnvio).getTime() - new Date(a.fechaEnvio).getTime());
  }

  getNoLeidas(idUsuario: string): number {
    return this.getByUsuario(idUsuario).filter((n) => !n.leida).length;
  }

  marcarLeida(idNotificacion: string): void {
    const items = this.getAll();
    const index = items.findIndex((n) => n.idNotificacion === idNotificacion);
    if (index !== -1) {
      items[index] = { ...items[index], leida: true };
      this.save(items);
    }
  }
}
