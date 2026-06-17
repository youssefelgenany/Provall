import { Component, input } from '@angular/core';

@Component({
  selector: 'app-provall-card',
  imports: [],
  templateUrl: './provall-card.html',
  styleUrl: './provall-card.scss'
})
export class ProvallCard {
  readonly clickable = input(false);
  readonly accent = input<'default' | 'success' | 'warning' | 'danger'>('default');
}
