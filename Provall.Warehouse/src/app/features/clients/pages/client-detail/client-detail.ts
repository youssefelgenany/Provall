import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { MobileHeaderService } from '../../../../core/services/mobile-header.service';
import { resolveLoadFailure } from '../../../../core/utils/network.util';
import { WarehouseClient } from '../../../inventory/models/inventory.models';
import { formatClientLabel, formatDateTime } from '../../../inventory/utils/inventory-display.util';
import { OrdersDataService } from '../../../orders/services/orders-data.service';
import { PageState } from '../../../../shared/components/page-state/page-state';
import { ProvallCard } from '../../../../shared/components/provall-card/provall-card';

@Component({
  selector: 'app-client-detail',
  imports: [PageState, ProvallCard],
  templateUrl: './client-detail.html',
  styleUrl: './client-detail.scss'
})
export class ClientDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly ordersService = inject(OrdersDataService);
  private readonly mobileHeader = inject(MobileHeaderService);

  protected readonly loading = signal(true);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly client = signal<WarehouseClient | null>(null);

  ngOnInit(): void {
    const clientId = Number(this.route.snapshot.paramMap.get('id'));
    if (!clientId) {
      this.loading.set(false);
      return;
    }

    this.ordersService
      .getClient(clientId)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (client) => {
          this.client.set(client);
          this.mobileHeader.setPageHeader({ title: formatClientLabel(client) });
        },
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.client.set(null);
        }
      });
  }

  protected retry(): void {
    this.ngOnInit();
  }

  protected clientLabel(): string {
    const client = this.client();
    return client ? formatClientLabel(client) : '—';
  }

  protected createdAt(): string {
    const client = this.client();
    return client ? formatDateTime(client.createdAt) : '—';
  }

  protected goBack(): void {
    void this.router.navigate(['/clients']);
  }
}
