import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Recinto } from '../../interfaces/recinto.interface';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-recinto-card',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './recinto-card.component.html',
  styleUrl: './recinto-card.component.scss',
})
export class RecintoCardComponent {
  @Input({ required: true }) recinto!: Recinto;
}
