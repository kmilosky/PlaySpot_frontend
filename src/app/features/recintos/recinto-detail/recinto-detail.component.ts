import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { MockDataService } from '../../../core/services/mock-data.service';
import { AuthService } from '../../../core/services/auth.service';
import { FavoritoService } from '../../../core/services/favorito.service';
import { RutaService } from '../../../core/services/ruta.service';
import { Recinto } from '../../../shared/interfaces/recinto.interface';
import { Cancha } from '../../../shared/interfaces/cancha.interface';
import { Ruta } from '../../../shared/interfaces/ruta.interface';
import { GoogleMapComponent } from '../../../shared/components/google-map/google-map.component';
import { CanchaCardComponent } from '../../../shared/components/cancha-card/cancha-card.component';
import { getTipoServicioLabel, TipoServicio } from '../../../shared/interfaces/servicio-cercano.interface';

@Component({
  selector: 'app-recinto-detail',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DecimalPipe, CanchaCardComponent, GoogleMapComponent],
  templateUrl: './recinto-detail.component.html',
  styleUrl: './recinto-detail.component.scss',
})
export class RecintoDetailComponent implements OnInit {
  private mockData = inject(MockDataService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private favoritoService = inject(FavoritoService);
  private rutaService = inject(RutaService);
  auth = inject(AuthService);

  recinto!: Recinto;
  selectedCancha: Cancha | null = null;
  esFavorito = false;
  rutaSimulada: Ruta | null = null;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    const found = this.mockData.getRecintoById(id);
    if (!found) {
      this.router.navigate(['/recintos']);
      return;
    }
    this.recinto = found;
    this.esFavorito = this.favoritoService.esFavorito(id);

    if (this.auth.isLoggedIn()) {
      const user = this.auth.user()!;
      this.rutaSimulada = this.rutaService.consultarRuta({
        idUsuario: user.id,
        recinto: found,
      });
    }
  }

  toggleFavorito(): void {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.esFavorito = this.favoritoService.toggle(this.recinto.id);
  }

  selectCancha(cancha: Cancha): void {
    this.selectedCancha = cancha;
  }

  reservar(): void {
    if (!this.selectedCancha) return;
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.router.navigate(['/reservar', this.recinto.id, this.selectedCancha.id]);
  }

  getServicioIcon(tipo: string): string {
    const icons: Record<string, string> = {
      restaurante: '🍽️',
      comida: '🍽️',
      fuente_sodas: '🥤',
      servicentro: '⛽',
      bencinera: '⛽',
      servicio_mecanico: '🔧',
      minimarket: '🏪',
    };
    return icons[tipo] || '📍';
  }

  getServicioLabel(tipo: string): string {
    const normalizado = tipo === 'comida' ? 'restaurante' : tipo === 'bencinera' ? 'servicentro' : tipo;
    return getTipoServicioLabel(normalizado as TipoServicio);
  }

  getDiasDisponibles(cancha: Cancha): string {
    const dias = cancha.horariosDisponibilidad
      .filter((h) => h.disponible)
      .map((h) => h.diaSemana.slice(0, 3));
    return [...new Set(dias)].join(', ');
  }
}
