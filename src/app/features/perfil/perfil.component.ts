import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { ReservationService } from '../../core/services/reservation.service';
import { FavoritoService } from '../../core/services/favorito.service';
import { NotificacionService } from '../../core/services/notificacion.service';
import { RecintoCardComponent } from '../../shared/components/recinto-card/recinto-card.component';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [RouterLink, DatePipe, RecintoCardComponent],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.scss',
})
export class PerfilComponent {
  auth = inject(AuthService);
  private reservationService = inject(ReservationService);
  private favoritoService = inject(FavoritoService);
  private notificacionService = inject(NotificacionService);

  get reservasCount(): number {
    return this.reservationService.getMisReservas().length;
  }

  get reservasActivas(): number {
    return this.reservationService.getMisReservas().filter((r) => r.estado === 'confirmada').length;
  }

  get favoritosCount(): number {
    return this.favoritoService.getCount();
  }

  get notificacionesNoLeidas(): number {
    const user = this.auth.user();
    return user ? this.notificacionService.getNoLeidas(user.id) : 0;
  }

  get favoritos() {
    return this.favoritoService.getMisFavoritos();
  }

  getRolLabel(rol: string): string {
    const labels: Record<string, string> = {
      admin: 'Administrador',
      propietario: 'Propietario',
      usuario: 'Usuario',
    };
    return labels[rol] ?? rol;
  }
}
