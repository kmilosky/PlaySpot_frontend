import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  CATEGORIAS_SERVICIO,
  ServicioCercano,
  TipoServicio,
} from '../../shared/interfaces/servicio-cercano.interface';
import { ServiciosLocalesService } from '../../core/services/servicios-locales.service';
import { GoogleMapComponent } from '../../shared/components/google-map/google-map.component';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [FormsModule, GoogleMapComponent],
  templateUrl: './servicios.component.html',
  styleUrl: './servicios.component.scss',
})
export class ServiciosComponent implements OnInit {
  private serviciosService = inject(ServiciosLocalesService);

  categorias = CATEGORIAS_SERVICIO;
  comunas: string[] = [];
  servicios: ServicioCercano[] = [];

  categoriaActiva = signal<TipoServicio | 'todos'>('todos');
  comuna = '';
  busqueda = '';
  seleccionado = signal<ServicioCercano | null>(null);

  ngOnInit(): void {
    this.comunas = this.serviciosService.getComunasConServicios();
    this.filtrar();
  }

  filtrar(): void {
    this.servicios = this.serviciosService.getServicios({
      tipo: this.categoriaActiva(),
      comuna: this.comuna || undefined,
      busqueda: this.busqueda || undefined,
    });
    if (this.servicios.length && !this.seleccionado()) {
      this.seleccionado.set(this.servicios[0]);
    } else if (this.seleccionado() && !this.servicios.find((s) => s.id === this.seleccionado()!.id)) {
      this.seleccionado.set(this.servicios[0] ?? null);
    }
  }

  setCategoria(cat: TipoServicio | 'todos'): void {
    this.categoriaActiva.set(cat);
    this.filtrar();
  }

  seleccionar(s: ServicioCercano): void {
    this.seleccionado.set(s);
  }

  getLabel(tipo: TipoServicio): string {
    return this.serviciosService.getLabel(tipo);
  }
}
