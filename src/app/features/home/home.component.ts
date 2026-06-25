import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { MockDataService } from '../../core/services/mock-data.service';
import { Recinto } from '../../shared/interfaces/recinto.interface';
import { RecintoCardComponent } from '../../shared/components/recinto-card/recinto-card.component';
import { SearchBarComponent, SearchFilters } from '../../shared/components/search-bar/search-bar.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RecintoCardComponent, SearchBarComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  auth = inject(AuthService);
  private mockData = inject(MockDataService);

  recintos: Recinto[] = [];
  deportes = this.mockData.getDeportes();
  comunas = this.mockData.getComunas();

  ngOnInit(): void {
    this.recintos = this.mockData.getRecintos();
  }

  onSearch(filters: SearchFilters): void {
    this.recintos = this.mockData.filtrarRecintos({
      busqueda: filters.busqueda || undefined,
      deporte: filters.deporte || undefined,
      comuna: filters.comuna || undefined,
      precioMax: filters.precioMax ?? undefined,
    });
  }
}
