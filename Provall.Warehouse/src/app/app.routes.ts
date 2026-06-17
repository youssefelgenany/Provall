import { Routes } from '@angular/router';

import { authGuard, guestGuard } from './core/guards/auth.guard';
import { warehouseGuard } from './core/guards/warehouse.guard';
import { MainLayout } from './layouts/main-layout/main-layout';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login)
  },
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard, warehouseGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard)
      },
      {
        path: 'inventory',
        loadComponent: () =>
          import('./features/inventory/pages/inventory-list/inventory-list').then((m) => m.InventoryList)
      },
      {
        path: 'inventory/:id/batches/:batchId/edit',
        loadComponent: () =>
          import('./features/inventory/pages/edit-batch/edit-batch').then((m) => m.EditBatch)
      },
      {
        path: 'inventory/:id/add-batch',
        loadComponent: () =>
          import('./features/inventory/pages/add-batch/add-batch').then((m) => m.AddBatch)
      },
      {
        path: 'inventory/:id',
        loadComponent: () =>
          import('./features/inventory/pages/product-detail/product-detail').then((m) => m.ProductDetail)
      },
      {
        path: 'orders',
        loadComponent: () =>
          import('./features/orders/pages/orders-list/orders-list').then((m) => m.OrdersList)
      },
      {
        path: 'orders/create',
        loadComponent: () =>
          import('./features/orders/pages/create-order/create-order').then((m) => m.CreateOrder)
      },
      {
        path: 'orders/:id/invoice',
        loadComponent: () =>
          import('./features/orders/pages/invoice-actions/invoice-actions').then((m) => m.InvoiceActions)
      },
      {
        path: 'orders/:id',
        loadComponent: () =>
          import('./features/orders/pages/order-detail/order-detail').then((m) => m.OrderDetail)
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
        path: 'profile',
        loadComponent: () => import('./features/profile/profile').then((m) => m.Profile)
      },
      {
        path: 'more',
        loadComponent: () => import('./features/more/more').then((m) => m.More)
      },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard'
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
