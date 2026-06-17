import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { ProvallCard } from '../../../../shared/components/provall-card/provall-card';
import { MOCK_ORDERS } from '../../orders.mock';

@Component({
  selector: 'app-order-detail',
  imports: [CurrencyPipe, PageHeader, ProvallCard],
  templateUrl: './order-detail.html',
  styleUrl: './order-detail.scss'
})
export class OrderDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly order = MOCK_ORDERS.find(
    (item) => item.id === Number(this.route.snapshot.paramMap.get('id'))
  );

  protected goBack(): void {
    void this.router.navigate(['/orders']);
  }

  protected openInvoiceActions(): void {
    void this.router.navigate(['/orders', this.order?.id, 'invoice']);
  }
}
