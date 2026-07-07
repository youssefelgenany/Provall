import { Location } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { resolveLoadFailure } from '../../core/utils/network.util';
import { WarehouseClient } from '../inventory/models/inventory.models';
import { OrdersDataService } from '../orders/services/orders-data.service';
import { PageState } from '../../shared/components/page-state/page-state';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-clients',
  imports: [ReactiveFormsModule, PageState, TranslatePipe],
  templateUrl: './clients.html',
  styleUrl: './clients.scss'
})
export class Clients implements OnInit {
  private readonly router = inject(Router);
  private readonly location = inject(Location);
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
      const nameEn = client.clientNameEn?.toLowerCase() ?? '';
      const nameAr = client.clientNameAr?.toLowerCase() ?? '';
      const phone = client.phoneNumber?.toLowerCase() ?? '';
      return nameEn.includes(query) || nameAr.includes(query) || phone.includes(query);
    });
  });

  ngOnInit(): void {
    this.loadClients();
  }

  protected retry(): void {
    this.loadClients();
  }

  protected goBack(): void {
    const state = this.location.getState() as { navigationId?: number } | null;
    if (state && typeof state.navigationId === 'number' && state.navigationId > 1) {
      this.location.back();
      return;
    }

    void this.router.navigate(['/more']);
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
