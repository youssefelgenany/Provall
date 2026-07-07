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

    path: 'orders/:orderId/invoice/:lang',

    canActivate: [authGuard, warehouseGuard],

    loadComponent: () =>

      import('./features/orders/pages/order-invoice-page/order-invoice-page').then(

        (m) => m.OrderInvoicePage

      )

  },

  {

    path: 'orders/:orderId/printable-invoice',

    canActivate: [authGuard, warehouseGuard],

    loadComponent: () =>

      import('./features/orders/pages/order-printable-invoice-page/order-printable-invoice-page').then(

        (m) => m.OrderPrintableInvoicePage

      )

  },

  {

    path: '',

    component: MainLayout,

    canActivate: [authGuard, warehouseGuard],

    children: [

      {

        path: 'dashboard',

        data: { headerTitleKey: 'header.title.dashboard', headerShowWelcome: true },

        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard)

      },

      {

        path: 'inventory',

        data: { headerTitleKey: 'header.title.inventory' },

        loadComponent: () =>

          import('./features/inventory/pages/inventory-list/inventory-list').then((m) => m.InventoryList)

      },

      {

        path: 'inventory/:id/batches/:batchId/edit',

        data: { headerTitleKey: 'header.title.editBatch' },

        loadComponent: () =>

          import('./features/inventory/pages/edit-batch/edit-batch').then((m) => m.EditBatch)

      },

      {

        path: 'inventory/:id',

        data: { headerTitleKey: 'header.title.product' },

        loadComponent: () =>

          import('./features/inventory/pages/product-detail/product-detail').then((m) => m.ProductDetail)

      },

      {

        path: 'orders',

        data: { headerTitleKey: 'header.title.orders' },

        loadComponent: () =>

          import('./features/orders/pages/orders-list/orders-list').then((m) => m.OrdersList)

      },

      {

        path: 'orders/create',

        data: { headerTitleKey: 'header.title.createOrder' },

        loadComponent: () =>

          import('./features/orders/pages/create-order/create-order').then((m) => m.CreateOrder)

      },

      {

        path: 'orders/:id/invoice',

        data: { headerTitleKey: 'header.title.invoiceActions' },

        loadComponent: () =>

          import('./features/orders/pages/invoice-actions/invoice-actions').then((m) => m.InvoiceActions)

      },

      {

        path: 'orders/:id',

        data: { headerTitleKey: 'header.title.order' },

        loadComponent: () =>

          import('./features/orders/pages/order-detail/order-detail').then((m) => m.OrderDetail)

      },

      {

        path: 'clients',

        data: { headerTitleKey: 'header.title.clients' },

        loadComponent: () => import('./features/clients/clients').then((m) => m.Clients)

      },

      {

        path: 'suppliers',

        data: { headerTitleKey: 'header.title.suppliers' },

        loadComponent: () => import('./features/suppliers/suppliers').then((m) => m.Suppliers)

      },

      {

        path: 'more',

        data: {

          headerTitleKey: 'header.title.more',

          headerSubtitleKey: 'header.subtitle.more'

        },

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


