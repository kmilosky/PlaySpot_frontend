import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MockDataService } from '../../core/services/mock-data.service';
import { RecintoCardComponent } from '../../shared/components/recinto-card/recinto-card.component';
import { SearchBarComponent, SearchFilters } from '../../shared/components/search-bar/search-bar.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, RecintoCardComponent, SearchBarComponent],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss',
})
export class LandingComponent {
  private mockData = inject(MockDataService);
  private router = inject(Router);

  destacados = this.mockData.getRecintosDestacados();
  deportes = this.mockData.getDeportes();
  comunas = this.mockData.getComunas();

  onSearch(filters: SearchFilters): void {
    this.router.navigate(['/recintos'], { queryParams: filters });
  }
}
