import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ReservationService } from '../../../core/services/reservation.service';
import { PagoService } from '../../../core/services/pago.service';
import { Reserva } from '../../../shared/interfaces/reserva.interface';
import { Pago } from '../../../shared/interfaces/pago.interface';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-reserva-confirmation',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DatePipe, StatusBadgeComponent],
  templateUrl: './reserva-confirmation.component.html',
  styleUrl: './reserva-confirmation.component.scss',
})
export class ReservaConfirmationComponent implements OnInit {
  private reservationService = inject(ReservationService);
  private pagoService = inject(PagoService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  reserva!: Reserva;
  pago?: Pago;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('reservaId')!;
    const found = this.reservationService.getReservaById(id);
    if (!found) {
      this.router.navigate(['/mis-reservas']);
      return;
    }
    this.reserva = found;
    this.pago = this.pagoService.getPagoByReserva(id);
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
