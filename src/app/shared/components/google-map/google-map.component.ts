import { Component, Input, computed } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import {
  getGoogleMapsDirectionsUrl,
  getGoogleMapsEmbedUrl,
  getGoogleMapsPlaceUrl,
} from '../../utils/google-maps.util';

@Component({
  selector: 'app-google-map',
  standalone: true,
  templateUrl: './google-map.component.html',
  styleUrl: './google-map.component.scss',
})
export class GoogleMapComponent {
  @Input({ required: true }) latitud!: number;
  @Input({ required: true }) longitud!: number;
  @Input() titulo = 'Ubicación';
  @Input() altura = '380px';
  @Input() zoom = 16;

  constructor(private sanitizer: DomSanitizer) {}

  embedUrl = computed(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(
      getGoogleMapsEmbedUrl(this.latitud, this.longitud, this.zoom)
    )
  );

  abrirEnMaps(): void {
    window.open(getGoogleMapsPlaceUrl(this.latitud, this.longitud, this.titulo), '_blank');
  }

  comoLlegar(): void {
    window.open(getGoogleMapsDirectionsUrl(this.latitud, this.longitud), '_blank');
  }
}
