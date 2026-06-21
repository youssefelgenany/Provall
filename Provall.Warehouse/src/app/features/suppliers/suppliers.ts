import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { resolveLoadFailure } from '../../core/utils/network.util';
import { WarehouseSupplier } from '../inventory/models/inventory.models';
import { InventoryService } from '../inventory/services/inventory-data.service';
import { formatDateTime, formatSupplierLabel } from '../inventory/utils/inventory-display.util';
import { PageState } from '../../shared/components/page-state/page-state';
import { ProvallCard } from '../../shared/components/provall-card/provall-card';
import { ProvallInput } from '../../shared/components/provall-input/provall-input';

@Component({
  selector: 'app-suppliers',
  imports: [ReactiveFormsModule, PageState, ProvallCard, ProvallInput],
  templateUrl: './suppliers.html',
  styleUrl: './suppliers.scss'
})
export class Suppliers implements OnInit {
  private readonly router = inject(Router);
  private readonly inventoryService = inject(InventoryService);

  protected readonly loading = signal(true);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly suppliers = signal<WarehouseSupplier[]>([]);
  protected readonly searchControl = new FormControl('', { nonNullable: true });

  protected readonly filteredSuppliers = computed(() => {
    const query = this.searchControl.value.trim().toLowerCase();
    const list = [...this.suppliers()].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    if (!query) {
      return list;
    }

    return list.filter((supplier) => {
      const label = formatSupplierLabel(supplier).toLowerCase();
      const phone = supplier.phoneNumber?.toLowerCase() ?? '';
      const address = supplier.address?.toLowerCase() ?? '';
      return label.includes(query) || phone.includes(query) || address.includes(query);
    });
  });

  ngOnInit(): void {
    this.loadSuppliers();
  }

  protected retry(): void {
    this.loadSuppliers();
  }

  protected supplierLabel(supplier: WarehouseSupplier): string {
    return formatSupplierLabel(supplier);
  }

  protected openSupplier(supplierId: number): void {
    void this.router.navigate(['/suppliers', supplierId]);
  }

  private loadSuppliers(): void {
    this.loading.set(true);
    this.failureKind.set(null);

    this.inventoryService
      .getSuppliers()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (suppliers) => this.suppliers.set(suppliers),
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.suppliers.set([]);
        }
      });
  }
}
