import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { ProvallCard } from '../../../../shared/components/provall-card/provall-card';

@Component({
  selector: 'app-invoice-actions',
  imports: [PageHeader, ProvallCard],
  templateUrl: './invoice-actions.html',
  styleUrl: './invoice-actions.scss'
})
export class InvoiceActions {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly orderId = this.route.snapshot.paramMap.get('id');

  protected goBack(): void {
    void this.router.navigate(['/orders', this.orderId]);
  }
}
