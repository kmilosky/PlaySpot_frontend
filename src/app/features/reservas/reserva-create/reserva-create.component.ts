import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { MockDataService } from '../../../core/services/mock-data.service';
import { ReservationService } from '../../../core/services/reservation.service';
import { Recinto } from '../../../shared/interfaces/recinto.interface';
import { Cancha } from '../../../shared/interfaces/cancha.interface';
import { MetodoPago } from '../../../shared/interfaces/pago.interface';

@Component({
  selector: 'app-reserva-create',
  standalone: true,
  imports: [FormsModule, RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './reserva-create.component.html',
  styleUrl: './reserva-create.component.scss',
})
export class ReservaCreateComponent implements OnInit {
  private mockData = inject(MockDataService);
  private reservationService = inject(ReservationService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  recinto!: Recinto;
  cancha!: Cancha;
  fecha = '';
  horaSeleccionada = '';
  duracion = 1;
  metodoPago: MetodoPago = 'webpay';
  loading = signal(false);
  error = signal('');

  minDate = new Date().toISOString().split('T')[0];

  ngOnInit(): void {
    const recintoId = this.route.snapshot.paramMap.get('recintoId')!;
    const canchaId = this.route.snapshot.paramMap.get('canchaId')!;

    const recinto = this.mockData.getRecintoById(recintoId);
    const cancha = this.mockData.getCancha(recintoId, canchaId);

    if (!recinto || !cancha) {
      this.router.navigate(['/recintos']);
      return;
    }

    this.recinto = recinto;
    this.cancha = cancha;
    this.fecha = this.minDate;
  }

  get horariosDisponibles() {
    return this.cancha?.horariosDisponibles.filter((h) => h.disponible) ?? [];
  }

  get total(): number {
    return this.cancha.precioPorHora * this.duracion;
  }

  confirmar(): void {
    this.error.set('');

    if (!this.fecha || !this.horaSeleccionada) {
      this.error.set('Selecciona fecha y horario');
      return;
    }

    this.loading.set(true);

    // Simular delay de pago
    setTimeout(() => {
      const { reserva } = this.reservationService.crearReserva({
        recintoId: this.recinto.id,
        recintoNombre: this.recinto.nombre,
        canchaId: this.cancha.id,
        canchaNombre: this.cancha.nombre,
        deporte: this.cancha.deporte,
        fecha: this.fecha,
        horaInicio: this.horaSeleccionada,
        duracionHoras: this.duracion,
        precioPorHora: this.cancha.precioPorHora,
        metodoPago: this.metodoPago,
      });

      this.loading.set(false);
      this.router.navigate(['/confirmacion', reserva.id]);
    }, 1500);
  }
}
