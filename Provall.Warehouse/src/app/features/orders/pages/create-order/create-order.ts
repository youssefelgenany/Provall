import { Component } from '@angular/core';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { ProvallInput } from '../../../../shared/components/provall-input/provall-input';

@Component({
  selector: 'app-create-order',
  imports: [PageHeader, ProvallInput],
  templateUrl: './create-order.html',
  styleUrl: './create-order.scss'
})
export class CreateOrder {
  protected goBack(): void {
    history.back();
  }

  protected savePlaceholder(): void {
    this.goBack();
  }
}
