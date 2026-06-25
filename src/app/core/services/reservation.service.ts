import { Injectable } from '@angular/core';
import { Reserva, EstadoReserva } from '../../shared/interfaces/reserva.interface';
import { MetodoPago } from '../../shared/interfaces/pago.interface';
import { Pago } from '../../shared/interfaces/pago.interface';
import { AuthService } from './auth.service';
import { PagoService } from './pago.service';
import { HistorialReservaService } from './historial-reserva.service';
import { NotificacionService } from './notificacion.service';
import { MockDataService } from './mock-data.service';

const STORAGE_KEY = 'playspot_reservas';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  constructor(
    private auth: AuthService,
    private pagoService: PagoService,
    private historialService: HistorialReservaService,
    private notificacionService: NotificacionService,
    private mockData: MockDataService
  ) {}

  private getAll(): Reserva[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  private save(reservas: Reserva[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reservas));
  }

  private generarCodigo(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'PS-';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  crearReserva(data: {
    recintoId: string;
    recintoNombre: string;
    canchaId: string;
    canchaNombre: string;
    deporte: string;
    fecha: string;
    horaInicio: string;
    duracionHoras: number;
    precioPorHora: number;
    metodoPago: MetodoPago;
  }): { reserva: Reserva; pago: Pago } {
    const user = this.auth.user();
    if (!user) throw new Error('Usuario no autenticado');

    const horaFin = this.calcularHoraFin(data.horaInicio, data.duracionHoras);
    const total = data.precioPorHora * data.duracionHoras;

    const reserva: Reserva = {
      id: `res-${Date.now()}`,
      codigo: this.generarCodigo(),
      userId: user.id,
      recintoId: data.recintoId,
      recintoNombre: data.recintoNombre,
      canchaId: data.canchaId,
      canchaNombre: data.canchaNombre,
      deporte: data.deporte,
      fecha: data.fecha,
      horaInicio: data.horaInicio,
      horaFin,
      duracionHoras: data.duracionHoras,
      precioPorHora: data.precioPorHora,
      total,
      metodoPago: data.metodoPago,
      estado: 'confirmada',
      fechaCreacion: new Date().toISOString(),
    };

    const reservas = this.getAll();
    reservas.push(reserva);
    this.save(reservas);

    // Entidad Pago (1:1 con Reserva)
    const pago = this.pagoService.crearPago({
      idReserva: reserva.id,
      monto: total,
      metodoPago: data.metodoPago,
    });

    // Entidad HistorialReserva
    this.historialService.registrarCambio({
      idReserva: reserva.id,
      estadoAnterior: null,
      estadoNuevo: 'confirmada',
      descripcionCambio: 'Reserva creada y pago aprobado',
    });

    // Entidad Notificacion
    this.notificacionService.enviar({
      idUsuario: user.id,
      tipoNotificacion: 'reserva',
      mensaje: `Reserva ${reserva.codigo} confirmada en ${data.recintoNombre}`,
    });
    this.notificacionService.enviar({
      idUsuario: user.id,
      tipoNotificacion: 'pago',
      mensaje: `Pago de $${total.toLocaleString('es-CL')} aprobado (${pago.referenciaTransaccion})`,
    });

    return { reserva, pago };
  }

  getMisReservas(): Reserva[] {
    const user = this.auth.user();
    if (!user) return [];
    return this.getAll()
      .filter((r) => r.userId === user.id)
      .sort((a, b) => new Date(b.fechaCreacion).getTime() - new Date(a.fechaCreacion).getTime());
  }

  getReservaById(id: string): Reserva | undefined {
    return this.getAll().find((r) => r.id === id);
  }

  cancelarReserva(id: string): boolean {
    const reservas = this.getAll();
    const index = reservas.findIndex((r) => r.id === id);
    if (index === -1) return false;

    const anterior = reservas[index].estado;
    reservas[index] = { ...reservas[index], estado: 'cancelada' as EstadoReserva };
    this.save(reservas);

    this.historialService.registrarCambio({
      idReserva: id,
      estadoAnterior: anterior,
      estadoNuevo: 'cancelada',
      descripcionCambio: 'Reserva cancelada por el usuario',
    });

    const user = this.auth.user();
    if (user) {
      this.notificacionService.enviar({
        idUsuario: user.id,
        tipoNotificacion: 'cancelacion',
        mensaje: `Tu reserva ${reservas[index].codigo} ha sido cancelada`,
      });
    }

    return true;
  }

  getTodasReservas(): Reserva[] {
    return this.getAll();
  }

  eliminarReserva(id: string): boolean {
    const reservas = this.getAll();
    const reserva = reservas.find((r) => r.id === id);
    if (!reserva) return false;

    this.save(reservas.filter((r) => r.id !== id));
    this.pagoService.eliminarPorReserva(id);
    this.historialService.eliminarPorReserva(id);

    return true;
  }

  getEstadisticas(): {
    totalRecintos: number;
    totalReservas: number;
    ingresosSimulados: number;
    reservasActivas: number;
  } {
    const reservas = this.getAll();
    const confirmadas = reservas.filter((r) => r.estado === 'confirmada');
    return {
      totalRecintos: this.mockData.getTotalRecintos(),
      totalReservas: reservas.length,
      ingresosSimulados: confirmadas.reduce((sum, r) => sum + r.total, 0),
      reservasActivas: confirmadas.length,
    };
  }

  private calcularHoraFin(horaInicio: string, duracion: number): string {
    const [h, m] = horaInicio.split(':').map(Number);
    const totalMin = h * 60 + m + duracion * 60;
    const newH = Math.floor(totalMin / 60) % 24;
    const newM = totalMin % 60;
    return `${String(newH).padStart(2, '0')}:${String(newM).padStart(2, '0')}`;
  }
}
