import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { ProvallCard } from '../../../../shared/components/provall-card/provall-card';
import { MOCK_ORDERS } from '../../orders.mock';

@Component({
  selector: 'app-orders-list',
  imports: [CurrencyPipe, PageHeader, ProvallCard],
  templateUrl: './orders-list.html',
  styleUrl: './orders-list.scss'
})
export class OrdersList {
  private readonly router = inject(Router);

  protected readonly orders = MOCK_ORDERS;

  protected openOrder(id: number): void {
    void this.router.navigate(['/orders', id]);
  }

  protected createOrder(): void {
    void this.router.navigate(['/orders/create']);
  }
}
