import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { MockDataService } from '../../core/services/mock-data.service';
import { Recinto } from '../../shared/interfaces/recinto.interface';
import { GoogleMapComponent } from '../../shared/components/google-map/google-map.component';

@Component({
  selector: 'app-mapa',
  standalone: true,
  imports: [RouterLink, FormsModule, DecimalPipe, GoogleMapComponent],
  templateUrl: './mapa.component.html',
  styleUrl: './mapa.component.scss',
})
export class MapaComponent implements OnInit {
  private mockData = inject(MockDataService);

  recintos: Recinto[] = [];
  comunas: string[] = [];
  seleccionado = signal<Recinto | null>(null);
  busqueda = '';
  comuna = '';

  ngOnInit(): void {
    this.recintos = this.mockData.getRecintos();
    this.comunas = this.mockData.getComunas();
    if (this.recintos.length) {
      this.seleccionado.set(this.recintos[0]);
    }
  }

  get recintosFiltrados(): Recinto[] {
    return this.recintos.filter((r) => {
      if (this.comuna && r.comuna !== this.comuna) return false;
      if (this.busqueda) {
        const q = this.busqueda.toLowerCase();
        return (
          r.nombre.toLowerCase().includes(q) ||
          r.direccion.toLowerCase().includes(q) ||
          r.comuna.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }

  seleccionar(recinto: Recinto): void {
    this.seleccionado.set(recinto);
  }
}
