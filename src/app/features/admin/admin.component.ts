import { Component, inject, OnInit } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ReservationService } from '../../core/services/reservation.service';
import { PagoService } from '../../core/services/pago.service';
import { HistorialReservaService } from '../../core/services/historial-reserva.service';
import { Reserva } from '../../shared/interfaces/reserva.interface';
import { Pago } from '../../shared/interfaces/pago.interface';
import { HistorialReserva } from '../../shared/interfaces/historial-reserva.interface';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, StatusBadgeComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
})
export class AdminComponent implements OnInit {
  private reservationService = inject(ReservationService);
  private pagoService = inject(PagoService);
  private historialService = inject(HistorialReservaService);

  stats = { totalRecintos: 0, totalReservas: 0, ingresosSimulados: 0, reservasActivas: 0 };
  reservas: Reserva[] = [];
  pagos: Pago[] = [];
  historial: HistorialReserva[] = [];

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.stats = this.reservationService.getEstadisticas();
    this.reservas = this.reservationService.getTodasReservas();
    this.pagos = this.pagoService.getTodosPagos();
    this.historial = this.historialService.getTodos();
  }

  eliminarReserva(id: string, codigo: string): void {
    if (confirm(`¿Eliminar permanentemente la reserva ${codigo}? Esta acción no se puede deshacer.`)) {
      this.reservationService.eliminarReserva(id);
      this.loadData();
    }
  }

  getPagoReserva(idReserva: string): Pago | undefined {
    return this.pagos.find((p) => p.idReserva === idReserva);
  }
}
