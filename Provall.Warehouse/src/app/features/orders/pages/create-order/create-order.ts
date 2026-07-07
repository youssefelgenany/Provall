import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { resolveLoadFailure } from '../../../../core/utils/network.util';
import { TranslationService } from '../../../../core/i18n/translation.service';
import { WarehouseClient, WarehouseProductBatch } from '../../../inventory/models/inventory.models';
import { InventoryService } from '../../../inventory/services/inventory-data.service';
import {
  buildInventoryListItems,
  formatClientLabel,
  formatProductName
} from '../../../inventory/utils/inventory-display.util';
import { PageState } from '../../../../shared/components/page-state/page-state';
import { ProvallCard } from '../../../../shared/components/provall-card/provall-card';
import { ProvallInput } from '../../../../shared/components/provall-input/provall-input';
import { LocalizeCurrencyPipe } from '../../../../shared/pipes/localize-currency.pipe';
import { LocalizeNumberPipe } from '../../../../shared/pipes/localize-number.pipe';
import { LocalizeUnitPipe } from '../../../../shared/pipes/localize-unit.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { WarehouseOrder } from '../../models/orders.models';
import { InvoicePrintService } from '../../services/invoice-print.service';
import { OrdersDataService } from '../../services/orders-data.service';
import { orderTotalQuantity, productLineLabel } from '../../utils/order-display.util';

type CreateStep = 'client' | 'items' | 'review' | 'success';

interface DraftLine {
  productInventoryId: number;
  productCode: string;
  productName: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  maxStock: number;
}

@Component({
  selector: 'app-create-order',
  imports: [
    ReactiveFormsModule,
    PageState,
    ProvallCard,
    ProvallInput,
    TranslatePipe,
    LocalizeNumberPipe,
    LocalizeCurrencyPipe,
    LocalizeUnitPipe
  ],
  templateUrl: './create-order.html',
  styleUrl: './create-order.scss'
})
export class CreateOrder implements OnInit {
  private readonly router = inject(Router);
  private readonly ordersService = inject(OrdersDataService);
  private readonly inventoryService = inject(InventoryService);
  private readonly invoicePrint = inject(InvoicePrintService);
  private readonly fb = inject(FormBuilder);
  private readonly i18n = inject(TranslationService);

  protected readonly loading = signal(true);
  protected readonly saving = signal(false);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly saveError = signal<string | null>(null);
  protected readonly step = signal<CreateStep>('client');
  protected readonly clients = signal<WarehouseClient[]>([]);
  protected readonly selectedClient = signal<WarehouseClient | null>(null);
  protected readonly lines = signal<DraftLine[]>([]);
  protected readonly createdOrder = signal<WarehouseOrder | null>(null);
  protected readonly showNewClient = signal(false);

  protected readonly clientSearch = new FormControl('', { nonNullable: true });
  protected readonly productSearch = new FormControl('', { nonNullable: true });
  protected readonly notesControl = new FormControl('', { nonNullable: true });

  protected readonly newClientForm = this.fb.group({
    clientNameEn: ['', Validators.required],
    clientNameAr: ['', Validators.required],
    phoneNumber: [''],
    address: ['']
  });

  protected readonly addLineForm = this.fb.group({
    productInventoryId: ['', Validators.required],
    quantity: ['1', [Validators.required, Validators.min(0.01)]],
    unitPrice: ['', [Validators.required, Validators.min(0.01)]]
  });

  protected readonly draftTotal = computed(() =>
    this.lines().reduce((sum, line) => sum + line.quantity * line.unitPrice, 0)
  );

  private productOptions = signal<
    Array<{
      productInventoryId: number;
      label: string;
      code: string;
      unit: string;
      stock: number;
      unitPrice: number;
    }>
  >([]);

  protected readonly filteredClients = computed(() => {
    const query = this.clientSearch.value.trim().toLowerCase();
    const list = this.clients();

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

  protected readonly availableProducts = computed(() => {
    const query = this.productSearch.value.trim().toLowerCase();
    const options = this.productOptions().filter((p) => p.stock > 0 && p.unitPrice > 0);

    if (!query) {
      return options;
    }

    return options.filter(
      (p) => p.label.toLowerCase().includes(query) || p.code.toLowerCase().includes(query)
    );
  });

  ngOnInit(): void {
    this.loadData();
  }

  protected retry(): void {
    this.loadData();
  }

  protected clientLabel(client: WarehouseClient): string {
    return formatClientLabel(client);
  }

  protected selectClient(client: WarehouseClient): void {
    this.selectedClient.set(client);
    this.showNewClient.set(false);
    this.step.set('items');
  }

  protected toggleNewClient(): void {
    this.showNewClient.update((value) => !value);
  }

  protected createClient(): void {
    this.saveError.set(null);

    if (this.newClientForm.invalid) {
      this.newClientForm.markAllAsTouched();
      return;
    }

    const raw = this.newClientForm.getRawValue();
    this.saving.set(true);

    this.ordersService
      .createClient({
        clientNameEn: raw.clientNameEn ?? '',
        clientNameAr: raw.clientNameAr ?? '',
        phoneNumber: raw.phoneNumber?.trim() || null,
        address: raw.address?.trim() || null
      })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: (client) => {
          this.clients.update((list) => [client, ...list]);
          this.newClientForm.reset();
          this.selectClient(client);
        },
        error: (error) =>
          this.saveError.set(error?.message ?? this.i18n.t('orders.create.error.createClientFailed'))
      });
  }

  protected addLine(): void {
    this.saveError.set(null);

    if (this.addLineForm.invalid) {
      this.addLineForm.markAllAsTouched();
      return;
    }

    const productId = Number(this.addLineForm.controls.productInventoryId.value);
    const quantity = Number(this.addLineForm.controls.quantity.value);
    const unitPrice = Number(this.addLineForm.controls.unitPrice.value);
    const product = this.productOptions().find((p) => p.productInventoryId === productId);

    if (!product) {
      this.saveError.set(this.i18n.t('orders.create.error.selectProduct'));
      return;
    }

    if (quantity > product.stock) {
      this.saveError.set(
        this.i18n.t('orders.create.error.stockLimit', {
          count: product.stock,
          product: product.label
        })
      );
      return;
    }

    if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
      this.saveError.set(this.i18n.t('orders.create.error.invalidPrice'));
      return;
    }

    const existing = this.lines().find((line) => line.productInventoryId === productId);
    if (existing) {
      const nextQty = existing.quantity + quantity;
      if (nextQty > product.stock) {
        this.saveError.set(
        this.i18n.t('orders.create.error.stockLimit', {
          count: product.stock,
          product: product.label
        })
      );
        return;
      }

      this.lines.update((list) =>
        list.map((line) =>
          line.productInventoryId === productId
            ? { ...line, quantity: nextQty, unitPrice }
            : line
        )
      );
    } else {
      this.lines.update((list) => [
        ...list,
        {
          productInventoryId: productId,
          productCode: product.code,
          productName: product.label,
          unit: product.unit,
          quantity,
          unitPrice,
          maxStock: product.stock
        }
      ]);
    }

    this.addLineForm.patchValue({ productInventoryId: '', quantity: '1', unitPrice: '' });
    this.productSearch.setValue('');
  }

  protected onProductSelected(): void {
    const productId = Number(this.addLineForm.controls.productInventoryId.value);
    const product = this.productOptions().find((p) => p.productInventoryId === productId);
    if (product && product.unitPrice > 0) {
      this.addLineForm.patchValue({ unitPrice: String(product.unitPrice) });
    }
  }

  protected updateLinePrice(productInventoryId: number, event: Event): void {
    const input = event.target as HTMLInputElement;
    const unitPrice = Number(input.value);

    if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
      return;
    }

    this.lines.update((list) =>
      list.map((line) =>
        line.productInventoryId === productInventoryId ? { ...line, unitPrice } : line
      )
    );
  }

  protected removeLine(productInventoryId: number): void {
    this.lines.update((list) => list.filter((line) => line.productInventoryId !== productInventoryId));
  }

  protected goToReview(): void {
    if (!this.selectedClient()) {
      this.saveError.set(this.i18n.t('orders.create.error.selectClientFirst'));
      this.step.set('client');
      return;
    }

    if (this.lines().length === 0) {
      this.saveError.set(this.i18n.t('orders.create.error.addProduct'));
      return;
    }

    this.saveError.set(null);
    this.step.set('review');
  }

  protected submitOrder(): void {
    const client = this.selectedClient();
    const items = this.lines();

    if (!client || items.length === 0) {
      return;
    }

    this.saveError.set(null);
    this.saving.set(true);

    this.ordersService
      .createOrder({
        clientId: client.clientId,
        notes: this.notesControl.value.trim() || null,
        items: items.map((line) => ({
          productInventoryId: line.productInventoryId,
          quantity: line.quantity,
          unitPrice: line.unitPrice
        }))
      })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: (order) => {
          this.createdOrder.set(order);
          this.step.set('success');
        },
        error: (error) =>
          this.saveError.set(error?.message ?? this.i18n.t('orders.create.error.createOrderFailed'))
      });
  }

  protected printArabic(): void {
    const order = this.createdOrder();
    if (order) {
      this.invoicePrint.printArabic(order.orderId);
    }
  }

  protected printPrintableInvoice(): void {
    const order = this.createdOrder();
    if (order) {
      this.invoicePrint.printPrintableInvoice(order.orderId);
    }
  }

  protected printGoodsReceipt(): void {
    const order = this.createdOrder();
    if (order) {
      this.invoicePrint.printGoodsReceipt(order.orderId);
    }
  }

  protected openOrder(): void {
    const order = this.createdOrder();
    if (order) {
      void this.router.navigate(['/orders', order.orderId]);
    }
  }

  protected goBack(): void {
    const current = this.step();
    if (current === 'items') {
      this.step.set('client');
      return;
    }

    if (current === 'review') {
      this.step.set('items');
      return;
    }

    void this.router.navigate(['/orders']);
  }

  protected successQuantity(): number {
    const order = this.createdOrder();
    return order ? orderTotalQuantity(order) : 0;
  }

  protected successProductLabel(line: WarehouseOrder['details'][number]): string {
    return productLineLabel(line);
  }

  private loadData(): void {
    this.loading.set(true);
    this.failureKind.set(null);

    forkJoin({
      clients: this.ordersService.getClients(),
      products: this.inventoryService.getProducts(),
      batches: this.inventoryService.getBatches()
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ clients, products, batches }) => {
          this.clients.set(clients);
          const items = buildInventoryListItems(products, batches);
          this.productOptions.set(
            items.map((product) => ({
              productInventoryId: product.productInventoryId,
              label: formatProductName(product),
              code: product.productCode,
              unit: product.unit,
              stock: product.totalStock,
              unitPrice: product.sellingPrice ?? 0
            }))
          );
        },
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.clients.set([]);
          this.productOptions.set([]);
        }
      });
  }
}
