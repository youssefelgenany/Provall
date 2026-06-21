import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { MobileHeaderService } from '../../../../core/services/mobile-header.service';
import { resolveLoadFailure } from '../../../../core/utils/network.util';
import { WarehouseSupplier } from '../../../inventory/models/inventory.models';
import { InventoryService } from '../../../inventory/services/inventory-data.service';
import { formatDateTime, formatSupplierLabel } from '../../../inventory/utils/inventory-display.util';
import { PageState } from '../../../../shared/components/page-state/page-state';
import { ProvallCard } from '../../../../shared/components/provall-card/provall-card';

@Component({
  selector: 'app-supplier-detail',
  imports: [PageState, ProvallCard],
  templateUrl: './supplier-detail.html',
  styleUrl: './supplier-detail.scss'
})
export class SupplierDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly inventoryService = inject(InventoryService);
  private readonly mobileHeader = inject(MobileHeaderService);

  protected readonly loading = signal(true);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly supplier = signal<WarehouseSupplier | null>(null);

  ngOnInit(): void {
    const supplierId = Number(this.route.snapshot.paramMap.get('id'));
    if (!supplierId) {
      this.loading.set(false);
      return;
    }

    this.inventoryService
      .getSupplier(supplierId)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (supplier) => {
          this.supplier.set(supplier);
          this.mobileHeader.setPageHeader({ title: formatSupplierLabel(supplier) });
        },
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.supplier.set(null);
        }
      });
  }

  protected retry(): void {
    this.ngOnInit();
  }

  protected supplierLabel(): string {
    const supplier = this.supplier();
    return supplier ? formatSupplierLabel(supplier) : '—';
  }

  protected createdAt(): string {
    const supplier = this.supplier();
    return supplier ? formatDateTime(supplier.createdAt) : '—';
  }

  protected goBack(): void {
    void this.router.navigate(['/suppliers']);
  }
}
