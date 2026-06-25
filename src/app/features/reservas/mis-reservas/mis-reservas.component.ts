import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ReservationService } from '../../../core/services/reservation.service';
import { Reserva } from '../../../shared/interfaces/reserva.interface';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-mis-reservas',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DatePipe, StatusBadgeComponent],
  templateUrl: './mis-reservas.component.html',
  styleUrl: './mis-reservas.component.scss',
})
export class MisReservasComponent implements OnInit {
  private reservationService = inject(ReservationService);
  reservas: Reserva[] = [];

  ngOnInit(): void {
    this.loadReservas();
  }

  loadReservas(): void {
    this.reservas = this.reservationService.getMisReservas();
  }

  cancelar(id: string): void {
    if (confirm('¿Estás seguro de cancelar esta reserva?')) {
      this.reservationService.cancelarReserva(id);
      this.loadReservas();
    }
  }

  getMetodoLabel(metodo: string): string {
    const labels: Record<string, string> = {
      webpay: 'WebPay',
      tarjeta: 'Tarjeta',
      transferencia: 'Transferencia',
    };
    return labels[metodo] || metodo;
  }
}
