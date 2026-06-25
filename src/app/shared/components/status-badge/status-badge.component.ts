import { Component, Input } from '@angular/core';
import { EstadoReserva } from '../../interfaces/reserva.interface';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `
    <span class="badge" [class]="estado">{{ label }}</span>
  `,
  styles: [`
    .badge {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: capitalize;
    }
    .confirmada { background: var(--color-primary-tint); color: var(--color-primary); }
    .pendiente { background: rgba(212, 175, 55, 0.22); color: #7A6218; }
    .cancelada { background: rgba(30, 30, 30, 0.1); color: var(--color-text); }
  `],
})
export class StatusBadgeComponent {
  @Input({ required: true }) estado!: EstadoReserva;

  get label(): string {
    const labels: Record<EstadoReserva, string> = {
      confirmada: 'Confirmada',
      pendiente: 'Pendiente',
      cancelada: 'Cancelada',
    };
    return labels[this.estado];
  }
}
