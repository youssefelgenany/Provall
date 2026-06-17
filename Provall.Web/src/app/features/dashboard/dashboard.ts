import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { TranslatePipe } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { AuthService } from '../../core/services/auth.service';
import { AppLanguage, LanguageService } from '../../core/services/language.service';
import { getLocalizedProductName } from '../../core/utils/localized-name.util';
import {
  AdminDashboardSummary,
  DashboardExpiringProduct,
  DashboardLowStock,
  DashboardOutOfStock,
  DashboardRecentOrder,
  DashboardRecentStockTransaction,
  DashboardSummary
} from './models/dashboard.models';
import { DashboardService } from './services/dashboard.service';

interface SummaryCard {
  key: string;
  labelKey: string;
  icon: string;
  value: string;
}

@Component({
  selector: 'app-dashboard',
  imports: [
    DatePipe,
    DecimalPipe,
    MatIconModule,
    MatProgressBarModule,
    MatTableModule,
    TranslatePipe
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  private readonly dashboardService = inject(DashboardService);
  private readonly authService = inject(AuthService);
  private readonly languageService = inject(LanguageService);

  protected readonly isAdmin = computed(() => this.authService.isAdmin());
  protected readonly currentLanguage = this.languageService.currentLanguage;

  protected readonly loadingSummary = signal(true);
  protected readonly loadingAdminSummary = signal(false);
  protected readonly loadingRecentOrders = signal(true);
  protected readonly loadingTransactions = signal(true);
  protected readonly loadingExpiring = signal(true);
  protected readonly loadingLowStock = signal(true);
  protected readonly loadingOutOfStock = signal(true);

  protected readonly summary = signal<DashboardSummary | null>(null);
  protected readonly adminSummary = signal<AdminDashboardSummary | null>(null);
  protected readonly recentOrders = signal<DashboardRecentOrder[]>([]);
  protected readonly recentTransactions = signal<DashboardRecentStockTransaction[]>([]);
  protected readonly expiringProducts = signal<DashboardExpiringProduct[]>([]);
  protected readonly lowStockProducts = signal<DashboardLowStock[]>([]);
  protected readonly outOfStockProducts = signal<DashboardOutOfStock[]>([]);

  protected readonly summaryCards = computed<SummaryCard[]>(() => {
    const data = this.summary();
    if (!data) {
      return [];
    }

    return [
      {
        key: 'inventory',
        labelKey: 'DASHBOARD.SUMMARY.INVENTORY_PRODUCTS',
        icon: 'inventory_2',
        value: data.totalInventoryProducts.toLocaleString()
      },
      {
        key: 'catalog',
        labelKey: 'DASHBOARD.SUMMARY.CATALOG_PRODUCTS',
        icon: 'category',
        value: data.totalCatalogProducts.toLocaleString()
      },
      {
        key: 'batches',
        labelKey: 'DASHBOARD.SUMMARY.PRODUCT_BATCHES',
        icon: 'layers',
        value: data.totalProductBatches.toLocaleString()
      },
      {
        key: 'stock',
        labelKey: 'DASHBOARD.SUMMARY.STOCK_UNITS',
        icon: 'package_2',
        value: data.totalStockUnits.toLocaleString(undefined, { maximumFractionDigits: 2 })
      }
    ];
  });

  protected readonly adminCards = computed<SummaryCard[]>(() => {
    const data = this.adminSummary();
    if (!data) {
      return [];
    }

    return [
      {
        key: 'clients',
        labelKey: 'DASHBOARD.ADMIN_SUMMARY.CLIENTS',
        icon: 'groups',
        value: data.totalClients.toLocaleString()
      },
      {
        key: 'orders',
        labelKey: 'DASHBOARD.ADMIN_SUMMARY.ORDERS',
        icon: 'receipt_long',
        value: data.totalOrders.toLocaleString()
      },
      {
        key: 'payments',
        labelKey: 'DASHBOARD.ADMIN_SUMMARY.PAYMENTS',
        icon: 'payments',
        value: data.totalPayments.toLocaleString()
      },
      {
        key: 'suppliers',
        labelKey: 'DASHBOARD.ADMIN_SUMMARY.SUPPLIERS',
        icon: 'local_shipping',
        value: data.totalSuppliers.toLocaleString()
      },
      {
        key: 'supplier-debt',
        labelKey: 'DASHBOARD.ADMIN_SUMMARY.SUPPLIER_DEBT',
        icon: 'trending_down',
        value: data.totalSupplierDebt.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      },
      {
        key: 'supplier-credit',
        labelKey: 'DASHBOARD.ADMIN_SUMMARY.SUPPLIER_CREDIT',
        icon: 'savings',
        value: data.totalSupplierCredit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      }
    ];
  });

  protected readonly orderColumns = ['orderNumber', 'clientName', 'createdAt', 'totalAmount'];
  protected readonly transactionColumns = ['productName', 'transactionType', 'quantity', 'createdAt'];

  ngOnInit(): void {
    this.loadSummary();
    this.loadRecentOrders();
    this.loadRecentTransactions();
    this.loadExpiringProducts();
    this.loadLowStock();
    this.loadOutOfStock();

    if (this.isAdmin()) {
      this.loadAdminSummary();
    }
  }

  productName(
    item: { productNameAr: string; productNameEn?: string | null }
  ): string {
    return getLocalizedProductName(item, this.currentLanguage());
  }

  transactionProductName(transaction: DashboardRecentStockTransaction): string {
    return transaction.productNameAr;
  }

  transactionTypeKey(type: string): string {
    return `DASHBOARD.TRANSACTION_TYPES.${type.toUpperCase()}`;
  }

  formatExpiry(month: number, year: number): string {
    const paddedMonth = month.toString().padStart(2, '0');
    return `${paddedMonth}/${year}`;
  }

  private loadSummary(): void {
    this.loadingSummary.set(true);
    this.dashboardService
      .getSummary()
      .pipe(finalize(() => this.loadingSummary.set(false)))
      .subscribe({
        next: (data) => this.summary.set(data),
        error: () => this.summary.set(null)
      });
  }

  private loadAdminSummary(): void {
    this.loadingAdminSummary.set(true);
    this.dashboardService
      .getAdminSummary()
      .pipe(finalize(() => this.loadingAdminSummary.set(false)))
      .subscribe({
        next: (data) => this.adminSummary.set(data),
        error: () => this.adminSummary.set(null)
      });
  }

  private loadRecentOrders(): void {
    this.loadingRecentOrders.set(true);
    this.dashboardService
      .getRecentOrders()
      .pipe(finalize(() => this.loadingRecentOrders.set(false)))
      .subscribe({
        next: (data) => this.recentOrders.set(data),
        error: () => this.recentOrders.set([])
      });
  }

  private loadRecentTransactions(): void {
    this.loadingTransactions.set(true);
    this.dashboardService
      .getRecentStockTransactions()
      .pipe(finalize(() => this.loadingTransactions.set(false)))
      .subscribe({
        next: (data) => this.recentTransactions.set(data),
        error: () => this.recentTransactions.set([])
      });
  }

  private loadExpiringProducts(): void {
    this.loadingExpiring.set(true);
    this.dashboardService
      .getExpiringProducts()
      .pipe(finalize(() => this.loadingExpiring.set(false)))
      .subscribe({
        next: (data) => this.expiringProducts.set(data),
        error: () => this.expiringProducts.set([])
      });
  }

  private loadLowStock(): void {
    this.loadingLowStock.set(true);
    this.dashboardService
      .getLowStock()
      .pipe(finalize(() => this.loadingLowStock.set(false)))
      .subscribe({
        next: (data) => this.lowStockProducts.set(data),
        error: () => this.lowStockProducts.set([])
      });
  }

  private loadOutOfStock(): void {
    this.loadingOutOfStock.set(true);
    this.dashboardService
      .getOutOfStock()
      .pipe(finalize(() => this.loadingOutOfStock.set(false)))
      .subscribe({
        next: (data) => this.outOfStockProducts.set(data),
        error: () => this.outOfStockProducts.set([])
      });
  }
}
