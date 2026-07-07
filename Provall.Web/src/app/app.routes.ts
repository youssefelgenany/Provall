import { Routes } from '@angular/router';

import { systemPath } from './core/constants/app-paths';
import { adminGuard } from './core/guards/admin.guard';
import { authGuard } from './core/guards/auth.guard';
import { DashboardLayout } from './layouts/dashboard-layout/dashboard-layout';

const systemPrintRoutes: Routes = [
  {
    path: 'orders/:orderId/invoice/:lang',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/orders/pages/order-invoice-page/order-invoice-page').then(
        (m) => m.OrderInvoicePage
      )
  },
  {
    path: 'orders/:orderId/printable-invoice',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/orders/pages/order-printable-invoice-page/order-printable-invoice-page').then(
        (m) => m.OrderPrintableInvoicePage
      )
  },
  {
    path: 'orders/export/:lang',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/orders/pages/orders-list-print-page/orders-list-print-page').then(
        (m) => m.OrdersListPrintPage
      )
  },
  {
    path: 'orders/:orderId/report/:lang',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/orders/pages/order-report-print-page/order-report-print-page').then(
        (m) => m.OrderReportPrintPage
      )
  },
  {
    path: 'clients/:clientId/report/:lang',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/clients/pages/client-report-print-page/client-report-print-page').then(
        (m) => m.ClientReportPrintPage
      )
  },
  {
    path: 'clients/export/:lang',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/clients/pages/clients-list-print-page/clients-list-print-page').then(
        (m) => m.ClientsListPrintPage
      )
  },
  {
    path: 'inventory/:productInventoryId/report/:lang',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/inventory/pages/inventory-product-report-print-page/inventory-product-report-print-page').then(
        (m) => m.InventoryProductReportPrintPage
      )
  },
  {
    path: 'inventory/export/:lang',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/inventory/pages/inventory-list-print-page/inventory-list-print-page').then(
        (m) => m.InventoryListPrintPage
      )
  },
  {
    path: 'payments/export/:lang',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/payments/pages/payments-list-print-page/payments-list-print-page').then(
        (m) => m.PaymentsListPrintPage
      )
  },
  {
    path: 'payments/:paymentId/report/:lang',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/payments/pages/payment-report-print-page/payment-report-print-page').then(
        (m) => m.PaymentReportPrintPage
      )
  },
  {
    path: 'suppliers/export/:lang',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/suppliers/pages/suppliers-list-print-page/suppliers-list-print-page').then(
        (m) => m.SuppliersListPrintPage
      )
  },
  {
    path: 'suppliers/:supplierId/report/:lang',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/suppliers/pages/supplier-report-print-page/supplier-report-print-page').then(
        (m) => m.SupplierReportPrintPage
      )
  },
  {
    path: 'treasury/export/:lang',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/treasury/pages/treasury-statement-print-page/treasury-statement-print-page').then(
        (m) => m.TreasuryStatementPrintPage
      )
  }
];

const systemAppRoutes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard)
  },
  {
    path: 'inventory',
    loadComponent: () => import('./features/inventory/inventory').then((m) => m.Inventory)
  },
  {
    path: 'catalog',
    loadComponent: () => import('./features/catalog/catalog').then((m) => m.Catalog)
  },
  {
    path: 'orders',
    loadComponent: () => import('./features/orders/orders').then((m) => m.Orders)
  },
  {
    path: 'clients',
    loadComponent: () => import('./features/clients/clients').then((m) => m.Clients)
  },
  {
    path: 'suppliers',
    loadComponent: () => import('./features/suppliers/suppliers').then((m) => m.Suppliers)
  },
  {
    path: 'payments',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/payments/payments').then((m) => m.Payments)
  },
  {
    path: 'treasury',
    loadComponent: () => import('./features/treasury/treasury').then((m) => m.Treasury)
  },
  {
    path: 'activity-log',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/activity-log/activity-log').then((m) => m.ActivityLog)
  },
  {
    path: 'users',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/users/users').then((m) => m.Users)
  },
  {
    path: 'settings',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/settings/settings').then((m) => m.Settings)
  },
  {
    path: 'debug/arabic-pdf',
    loadComponent: () => import('./debug/arabic-pdf-debug').then((m) => m.ArabicPdfDebug)
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard'
  }
];

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon)
  },
  {
    path: 'system',
    redirectTo: 'mhmsys',
    pathMatch: 'prefix'
  },
  {
    path: 'mhmsys',
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./features/login/login').then((m) => m.Login)
      },
      ...systemPrintRoutes,
      {
        path: '',
        component: DashboardLayout,
        canActivate: [authGuard],
        children: systemAppRoutes
      }
    ]
  },
  {
    path: 'login',
    pathMatch: 'full',
    redirectTo: systemPath()
  },
  {
    path: 'dashboard',
    pathMatch: 'full',
    redirectTo: systemPath('/dashboard')
  },
  {
    path: '**',
    redirectTo: ''
  }
];
