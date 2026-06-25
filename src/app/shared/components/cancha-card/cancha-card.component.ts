import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Cancha } from '../../interfaces/cancha.interface';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cancha-card',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './cancha-card.component.html',
  styleUrl: './cancha-card.component.scss',
})
export class CanchaCardComponent {
  @Input({ required: true }) cancha!: Cancha;
  @Input() selected = false;
  @Output() select = new EventEmitter<Cancha>();
}
