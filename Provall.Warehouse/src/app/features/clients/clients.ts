import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { resolveLoadFailure } from '../../core/utils/network.util';
import { WarehouseClient } from '../inventory/models/inventory.models';
import { formatClientLabel, formatDateTime } from '../inventory/utils/inventory-display.util';
import { OrdersDataService } from '../orders/services/orders-data.service';
import { PageState } from '../../shared/components/page-state/page-state';
import { ProvallCard } from '../../shared/components/provall-card/provall-card';
import { ProvallInput } from '../../shared/components/provall-input/provall-input';

@Component({
  selector: 'app-clients',
  imports: [ReactiveFormsModule, PageState, ProvallCard, ProvallInput],
  templateUrl: './clients.html',
  styleUrl: './clients.scss'
})
export class Clients implements OnInit {
  private readonly router = inject(Router);
  private readonly ordersService = inject(OrdersDataService);

  protected readonly loading = signal(true);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly clients = signal<WarehouseClient[]>([]);
  protected readonly searchControl = new FormControl('', { nonNullable: true });

  protected readonly filteredClients = computed(() => {
    const query = this.searchControl.value.trim().toLowerCase();
    const list = [...this.clients()].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    if (!query) {
      return list;
    }

    return list.filter((client) => {
      const label = formatClientLabel(client).toLowerCase();
      const phone = client.phoneNumber?.toLowerCase() ?? '';
      const address = client.address?.toLowerCase() ?? '';
      return label.includes(query) || phone.includes(query) || address.includes(query);
    });
  });

  ngOnInit(): void {
    this.loadClients();
  }

  protected retry(): void {
    this.loadClients();
  }

  protected clientLabel(client: WarehouseClient): string {
    return formatClientLabel(client);
  }

  protected createdAt(client: WarehouseClient): string {
    return formatDateTime(client.createdAt);
  }

  protected openClient(clientId: number): void {
    void this.router.navigate(['/clients', clientId]);
  }

  private loadClients(): void {
    this.loading.set(true);
    this.failureKind.set(null);

    this.ordersService
      .getClients()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (clients) => this.clients.set(clients),
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.clients.set([]);
        }
      });
  }
}
