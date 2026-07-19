import { ProvallNumberPipe } from '../../../../shared/pipes/provall-number.pipe';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize, forkJoin } from 'rxjs';

import { AuthService } from '../../../../core/services/auth.service';
import { resolveLocalizedApiErrorMessage } from '../../../../core/utils/api-error.util';
import { FormDialogGrid } from '../../../../shared/components/form-dialog/form-dialog-grid';
import { FormDialogSection } from '../../../../shared/components/form-dialog/form-dialog-section';
import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { FormField } from '../../../../shared/components/form-dialog/form-field';
import {
  SearchableSelect,
  SearchableSelectOption
} from '../../../../shared/components/searchable-select/searchable-select';
import { ProductInventory } from '../../../inventory/models/inventory.models';
import {
  ClientCreateDialog,
  ClientCreateDialogResult
} from '../client-create-dialog/client-create-dialog';
import {
  ClientOption,
  CreateOrderRequest,
  OrderFormDialogData,
  OrderFormDialogResult,
  OrderItemRequest,
  OrderPaymentType,
  PaymentMethod,
  UpdateOrderRequest,
  WarehouseCreateOrderRequest
} from '../../models/orders.models';
import { OrdersService } from '../../services/orders.service';
import { formatClientLabel } from '../../utils/orders-api.util';
import { formatProductLabel } from '../../utils/order-status.util';
import { paymentMethodKey, paymentTypeKey, derivePaymentType } from '../../utils/payment-status.util';

function todayIsoDate(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function maxQuantityValidator(getMax: () => number) {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = Number(control.value ?? 0);
    const max = getMax();

    if (!max || value <= max) {
      return null;
    }

    return { maxQuantity: { max } };
  };
}

@Component({
  selector: 'app-order-form-dialog',
  imports: [
    ProvallNumberPipe,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatOptionModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    TranslatePipe,
    FormDialogShell,
    FormDialogSection,
    FormDialogGrid,
    FormField,
    SearchableSelect
  ],
  templateUrl: './order-form-dialog.html',
  styleUrl: './order-form-dialog.scss'
})
export class OrderFormDialog implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<OrderFormDialog, OrderFormDialogResult>);
  private readonly nestedDialog = inject(MatDialog);
  private readonly ordersService = inject(OrdersService);
  private readonly translate = inject(TranslateService);
  private readonly authService = inject(AuthService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly data = inject<OrderFormDialogData>(MAT_DIALOG_DATA);

  protected readonly isSimplifiedView = computed(() => this.authService.isWarehouseManager());

  protected readonly saving = signal(false);
  protected readonly loadingReferenceData = signal(true);
  protected readonly apiError = signal<string | null>(null);
  protected readonly clientSearch = signal('');
  protected readonly clients = signal<ClientOption[]>([...this.data.clients]);
  protected readonly products = signal<ProductInventory[]>([...this.data.products]);
  protected readonly summaryTick = signal(0);
  protected readonly isEditMode = this.data.mode === 'edit';

  protected readonly activeProducts = computed(() =>
    this.products().filter((product) => !product.isArchived && product.totalStock > 0)
  );

  protected readonly filteredClients = computed(() => {
    const query = this.clientSearch().trim().toLowerCase();
    const list = this.clients();

    if (!query) {
      return list;
    }

    return list.filter((client) => {
      const label = formatClientLabel(client).toLowerCase();
      return label.includes(query) || (client.phoneNumber ?? '').toLowerCase().includes(query);
    });
  });

  protected readonly selectedClient = computed(() => {
    const clientId = Number(this.form.get('clientId')?.value ?? 0);
    return this.clients().find((client) => client.clientId === clientId) ?? null;
  });

  protected readonly paymentTypes = [
    OrderPaymentType.PayNow,
    OrderPaymentType.PartialPayment,
    OrderPaymentType.PayLater
  ];

  protected readonly paymentMethods = [PaymentMethod.Cash, PaymentMethod.BankTransfer];

  protected readonly form = this.fb.group({
    clientId: [0, [Validators.required, Validators.min(1)]],
    orderDate: [todayIsoDate(), Validators.required],
    notes: [''],
    paymentType: [OrderPaymentType.PayLater, Validators.required],
    paymentMethod: [null as string | null],
    amountPaid: [{ value: null as number | null, disabled: true }],
    items: this.fb.array([this.createLineGroup()])
  });

  protected readonly subtotal = computed(() => {
    this.summaryTick();
    return this.items.controls.reduce((sum, group) => {
      const quantity = Number(group.get('quantity')?.value ?? 0);
      const unitPrice = Number(group.get('unitPrice')?.value ?? 0);
      return sum + quantity * unitPrice;
    }, 0);
  });

  protected readonly totalQuantity = computed(() => {
    this.summaryTick();
    return this.items.controls.reduce(
      (sum, group) => sum + Number(group.get('quantity')?.value ?? 0),
      0
    );
  });

  protected readonly grandTotal = computed(() => this.subtotal());

  protected readonly remainingBalance = computed(() => {
    this.summaryTick();
    const total = this.grandTotal();
    const paymentType = this.form.get('paymentType')?.value as OrderPaymentType;

    if (paymentType === OrderPaymentType.PayNow) {
      return 0;
    }

    if (paymentType === OrderPaymentType.PayLater) {
      return total;
    }

    const paid = Number(this.form.get('amountPaid')?.value ?? 0);
    return Math.max(total - paid, 0);
  });

  protected readonly showPaymentMethod = computed(() => {
    this.summaryTick();
    return this.form.get('paymentType')?.value !== OrderPaymentType.PayLater;
  });

  protected readonly showAmountPaid = computed(() => {
    this.summaryTick();
    return this.form.get('paymentType')?.value === OrderPaymentType.PartialPayment;
  });

  constructor() {
    if (this.isEditMode && this.data.order) {
      const order = this.data.order;
      const paymentType = derivePaymentType(order);

      this.form.patchValue({
        clientId: order.clientId,
        orderDate: order.createdAt.slice(0, 10),
        notes: order.notes ?? '',
        paymentType,
        paymentMethod: order.paymentMethod ?? null,
        amountPaid:
          paymentType === OrderPaymentType.PartialPayment ? order.amountPaidAtPurchase : null
      });

      this.items.clear();
      for (const line of order.details) {
        const group = this.createLineGroup({
          productInventoryId: line.productInventoryId,
          quantity: line.quantity,
          unitPrice: line.unitPrice,
          originalQuantity: line.quantity
        });
        this.items.push(group);
      }

      this.items.controls.forEach((group, index) => this.attachQuantityValidator(group, index));
    }
  }

  ngOnInit(): void {
    forkJoin({
      clients: this.ordersService.getClients(),
      products: this.ordersService.getProducts()
    })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loadingReferenceData.set(false))
      )
      .subscribe({
        next: ({ clients, products }) => {
          this.clients.set(clients);
          this.products.set(products);
        },
        error: (error: unknown) => {
          console.error('[OrderForm] Failed to load reference data:', error);
          if (this.clients().length === 0 && this.data.clients.length > 0) {
            this.clients.set([...this.data.clients]);
          }
          if (this.products().length === 0 && this.data.products.length > 0) {
            this.products.set([...this.data.products]);
          }
        }
      });

    if (!this.isEditMode) {
      this.attachQuantityValidator(this.items.at(0), 0);
    } else {
      this.onPaymentTypeChange(this.form.get('paymentType')!.value as OrderPaymentType);
    }

    this.form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      if (this.form.get('paymentType')?.value === OrderPaymentType.PayNow) {
        this.form.get('amountPaid')?.setValue(this.grandTotal(), { emitEvent: false });
      }

      if (this.form.get('paymentType')?.value === OrderPaymentType.PartialPayment) {
        const amountPaidControl = this.form.get('amountPaid');
        amountPaidControl?.setValidators([
          Validators.required,
          Validators.min(0.01),
          Validators.max(Math.max(this.grandTotal() - 0.01, 0.01))
        ]);
        amountPaidControl?.updateValueAndValidity({ emitEvent: false });
      }

      this.summaryTick.update((value) => value + 1);
    });

    this.onPaymentTypeChange(this.form.get('paymentType')!.value as OrderPaymentType);
    this.form.get('paymentType')!.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => this.onPaymentTypeChange(value as OrderPaymentType));
  }

  get items(): FormArray<FormGroup> {
    return this.form.get('items') as FormArray<FormGroup>;
  }

  productOptionsFor(index: number): SearchableSelectOption<number>[] {
    const selectedId = Number(this.items.at(index).get('productInventoryId')?.value ?? 0);
    let products = this.activeProducts();

    if (selectedId > 0 && !products.some((product) => product.productInventoryId === selectedId)) {
      const selected = this.products().find((product) => product.productInventoryId === selectedId);
      if (selected) {
        products = [selected, ...products];
      }
    }

    return products.map((product) => ({
      value: product.productInventoryId,
      label: this.productLabel(product)
    }));
  }

  availableQuantity(index: number): number {
    const group = this.items.at(index);
    const productId = Number(group.get('productInventoryId')?.value ?? 0);
    if (!productId) {
      return 0;
    }

    const product = this.products().find((item) => item.productInventoryId === productId);
    const baseStock = product?.totalStock ?? 0;

    if (!this.isEditMode) {
      return baseStock;
    }

    const originalQty = Number(group.get('originalQuantity')?.value ?? 0);
    return baseStock + originalQty;
  }

  lineTotal(index: number): number {
    const group = this.items.at(index);
    const quantity = Number(group.get('quantity')?.value ?? 0);
    const unitPrice = Number(group.get('unitPrice')?.value ?? 0);
    return quantity * unitPrice;
  }

  productLabel(product: ProductInventory): string {
    return formatProductLabel(product.productNameEn, product.productNameAr);
  }

  clientLabel(client: ClientOption): string {
    return formatClientLabel(client);
  }

  paymentTypeLabel(type: OrderPaymentType): string {
    return paymentTypeKey(type);
  }

  paymentMethodLabel(method: PaymentMethod): string {
    return paymentMethodKey(method);
  }

  onClientSelected(clientId: number): void {
    this.form.patchValue({ clientId });
    this.form.get('clientId')?.markAsTouched();
  }

  openCreateClient(): void {
    const dialogRef = this.nestedDialog.open<ClientCreateDialog, void, ClientCreateDialogResult>(
      ClientCreateDialog,
      {
        width: '560px',
        maxWidth: '95vw',
        autoFocus: false,
        panelClass: 'provall-form-dialog-panel'
      }
    );

    dialogRef.afterClosed().subscribe((result) => {
      if (!result?.saved || !result.client) {
        return;
      }

      this.clients.update((list) => [...list, result.client!]);
      this.form.patchValue({ clientId: result.client.clientId });
      this.clientSearch.set('');
    });
  }

  onProductChange(index: number): void {
    this.refreshQuantityValidator(index);
  }

  addLine(): void {
    const group = this.createLineGroup();
    this.items.push(group);
    this.attachQuantityValidator(group, this.items.length - 1);
  }

  removeLine(index: number): void {
    if (this.items.length <= 1) {
      return;
    }

    this.items.removeAt(index);
  }

  hasError(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  lineHasError(index: number, controlName: string): boolean {
    const control = this.items.at(index).get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  quantityError(index: number): string | null {
    const control = this.items.at(index).get('quantity');
    if (!control || !control.invalid || !(control.dirty || control.touched)) {
      return null;
    }

    if (control.hasError('required') || control.hasError('min')) {
      return this.translate.instant('ORDERS.MODAL.ERRORS.QUANTITY_REQUIRED');
    }

    if (control.hasError('maxQuantity')) {
      const max = control.getError('maxQuantity')?.max ?? 0;
      return this.translate.instant('ORDERS.MODAL.ERRORS.QUANTITY_EXCEEDS_STOCK', { max });
    }

    return null;
  }

  cancel(): void {
    this.dialogRef.close();
  }

  save(): void {
    this.apiError.set(null);
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      return;
    }

    const items: OrderItemRequest[] = this.items.controls.map((group) => ({
      productInventoryId: Number(group.get('productInventoryId')!.value),
      quantity: Number(group.get('quantity')!.value),
      unitPrice: Number(group.get('unitPrice')!.value)
    }));

    this.saving.set(true);

    if (this.isSimplifiedView() && !this.isEditMode) {
      const warehousePayload: WarehouseCreateOrderRequest = {
        clientId: Number(this.form.get('clientId')!.value),
        orderDate: this.form.get('orderDate')!.value,
        notes: this.form.get('notes')!.value?.trim() || null,
        items
      };

      this.ordersService
        .createWarehouseOrder(warehousePayload)
        .pipe(finalize(() => this.saving.set(false)))
        .subscribe({
          next: (order) => this.dialogRef.close({ saved: true, order }),
          error: (error: unknown) => this.handleSaveError(error)
        });

      return;
    }

    const paymentType = this.isSimplifiedView()
      ? OrderPaymentType.PayLater
      : (this.form.get('paymentType')!.value as OrderPaymentType);
    const amountPaid = this.isSimplifiedView()
      ? 0
      : paymentType === OrderPaymentType.PayNow
        ? this.grandTotal()
        : paymentType === OrderPaymentType.PartialPayment
          ? Number(this.form.get('amountPaid')!.value)
          : 0;

    const payload: CreateOrderRequest | UpdateOrderRequest = {
      clientId: Number(this.form.get('clientId')!.value),
      orderDate: this.form.get('orderDate')!.value,
      paymentType,
      paymentMethod:
        paymentType === OrderPaymentType.PayLater
          ? null
          : (this.form.get('paymentMethod')!.value as string),
      amountPaidAtPurchase: amountPaid,
      notes: this.form.get('notes')!.value?.trim() || null,
      items
    };

    const request$ =
      this.isEditMode && this.data.order
        ? this.ordersService.updateOrder(this.data.order.orderId, payload as UpdateOrderRequest)
        : this.ordersService.createOrder(payload as CreateOrderRequest);

    request$
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: (order) => this.dialogRef.close({ saved: true, order }),
        error: (error: unknown) => this.handleSaveError(error)
      });
  }

  private handleSaveError(error: unknown): void {
    this.apiError.set(
      resolveLocalizedApiErrorMessage(error, this.translate, 'ORDERS.MODAL.ERRORS.REQUEST_FAILED')
    );
  }

  private createLineGroup(initial?: {
    productInventoryId?: number;
    quantity?: number;
    unitPrice?: number;
    originalQuantity?: number;
  }): FormGroup {
    return this.fb.group({
      productInventoryId: [initial?.productInventoryId ?? 0, [Validators.required, Validators.min(1)]],
      quantity: [initial?.quantity ?? null, [Validators.required, Validators.min(0.01)]],
      unitPrice: [initial?.unitPrice ?? null, [Validators.required, Validators.min(0.01)]],
      originalQuantity: [initial?.originalQuantity ?? 0]
    });
  }

  private attachQuantityValidator(group: FormGroup, index: number): void {
    const quantityControl = group.get('quantity');
    if (!quantityControl) {
      return;
    }

    quantityControl.setValidators([
      Validators.required,
      Validators.min(0.01),
      maxQuantityValidator(() => this.availableQuantity(index))
    ]);
  }

  private refreshQuantityValidator(index: number): void {
    const group = this.items.at(index);
    const quantityControl = group.get('quantity');
    if (!quantityControl) {
      return;
    }

    quantityControl.setValidators([
      Validators.required,
      Validators.min(0.01),
      maxQuantityValidator(() => this.availableQuantity(index))
    ]);
    quantityControl.updateValueAndValidity();
  }

  protected onPaymentTypeChange(paymentType: OrderPaymentType): void {
    const amountPaidControl = this.form.get('amountPaid');
    const paymentMethodControl = this.form.get('paymentMethod');

    if (!amountPaidControl || !paymentMethodControl) {
      return;
    }

    if (paymentType === OrderPaymentType.PayNow) {
      amountPaidControl.setValue(this.grandTotal());
      amountPaidControl.disable({ emitEvent: false });
      paymentMethodControl.setValidators([Validators.required]);
    } else if (paymentType === OrderPaymentType.PartialPayment) {
      amountPaidControl.enable({ emitEvent: false });
      amountPaidControl.setValidators([
        Validators.required,
        Validators.min(0.01),
        Validators.max(Math.max(this.grandTotal() - 0.01, 0.01))
      ]);
      paymentMethodControl.setValidators([Validators.required]);
    } else {
      amountPaidControl.setValue(null);
      amountPaidControl.disable({ emitEvent: false });
      amountPaidControl.clearValidators();
      paymentMethodControl.clearValidators();
      paymentMethodControl.setValue(null);
    }

    amountPaidControl.updateValueAndValidity({ emitEvent: false });
    paymentMethodControl.updateValueAndValidity({ emitEvent: false });
    this.summaryTick.update((value) => value + 1);
  }

  protected clearZeroOnFocus(controlName: string, index?: number): void {
    const control =
      index === undefined ? this.form.get(controlName) : this.items.at(index).get(controlName);

    if (!control || control.disabled) {
      return;
    }

    const value = control.value;
    if (value === 0 || value === '0') {
      control.setValue(null);
    }
  }
}
