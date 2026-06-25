import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface SearchFilters {
  busqueda: string;
  deporte: string;
  comuna: string;
  precioMax: number | null;
}

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule, TitleCasePipe],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss',
})
export class SearchBarComponent {
  @Input() deportes: string[] = [];
  @Input() comunas: string[] = [];
  @Input() showFilters = true;
  @Input() compact = false;
  @Output() search = new EventEmitter<SearchFilters>();

  busqueda = '';
  deporte = '';
  comuna = '';
  precioMax: number | null = null;

  onSearch(): void {
    this.search.emit({
      busqueda: this.busqueda,
      deporte: this.deporte,
      comuna: this.comuna,
      precioMax: this.precioMax,
    });
  }

  onClear(): void {
    this.busqueda = '';
    this.deporte = '';
    this.comuna = '';
    this.precioMax = null;
    this.onSearch();
  }
}
