import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-product-completeness-badge',
  imports: [MatIconModule, MatTooltipModule, TranslatePipe],
  templateUrl: './product-completeness-badge.html',
  styleUrl: './product-completeness-badge.scss'
})
export class ProductCompletenessBadge {
  readonly complete = input.required<boolean>();
}
