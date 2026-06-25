import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MockDataService } from '../../../core/services/mock-data.service';
import { RecintoService } from '../../../core/services/recinto.service'; // <-- NUEVO SERVICIO
import { Recinto } from '../../../shared/interfaces/recinto.interface';
import { RecintoCardComponent } from '../../../shared/components/recinto-card/recinto-card.component';
import { SearchBarComponent, SearchFilters } from '../../../shared/components/search-bar/search-bar.component';

@Component({
  selector: 'app-recinto-list',
  standalone: true,
  imports: [RecintoCardComponent, SearchBarComponent],
  templateUrl: './recinto-list.component.html',
  styleUrl: './recinto-list.component.scss',
})
export class RecintoListComponent implements OnInit {
  private mockData = inject(MockDataService);
  private route = inject(ActivatedRoute);
  private recintoService = inject(RecintoService); // <-- INYECTAMOS EL BACKEND

  recintos: Recinto[] = [];
  todosLosRecintos: Recinto[] = []; // Guardamos una copia de la BD para filtrar localmente
  
  // Dejamos esto por ahora para que tus selects del HTML no se rompan
  deportes = this.mockData.getDeportes();
  comunas = this.mockData.getComunas();

  ngOnInit(): void {
    const params = this.route.snapshot.queryParams;

    // LLAMADA REAL AL BACKEND (Asíncrona)
    this.recintoService.getRecintos().subscribe({
      next: (data) => {
        // Cuando el backend responde con éxito, guardamos los datos
        this.todosLosRecintos = data;
        // Aplicamos los filtros si es que el usuario entró con parámetros en la URL
        this.aplicarFiltros({
          busqueda: params['busqueda'],
          deporte: params['deporte'],
          comuna: params['comuna'],
          precioMax: params['precioMax'] ? +params['precioMax'] : undefined
        });
      },
      error: (err) => {
        console.error('Error al cargar recintos desde el backend:', err);
      }
    });
  }

  onSearch(filters: SearchFilters): void {
    this.aplicarFiltros(filters);
  }

  // Lógica para filtrar los datos que ya trajo la base de datos
  private aplicarFiltros(filtros: any): void {
    let filtrados = this.todosLosRecintos;

    if (filtros.busqueda) {
      filtrados = filtrados.filter(r => 
        r.nombre.toLowerCase().includes(filtros.busqueda.toLowerCase())
      );
    }
    
    // Aquí puedes agregar más ifs para filtrar por comuna o precio 
    // dependiendo de cómo estén definidas las propiedades en tu base de datos

    this.recintos = filtrados;
  }
}