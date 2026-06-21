# Phase 4 — Warehouse Module Wiring

## APIs Used

| Module | Endpoints |
|--------|-----------|
| Orders | `GET api/orders`, `GET api/orders/{id}`, `POST api/orders/warehouse` |
| Clients | `GET api/clients`, `GET api/clients/{id}`, `POST api/clients/warehouse` |
| Suppliers | `GET api/suppliers`, `GET api/suppliers/{id}` |
| Profile | `GET api/auth/me` (new) |
| Inventory | (Phase 3 — unchanged) |
| Dashboard | (Phase 3 — unchanged) |

## Warehouse DTOs

- `WarehouseOrderDto` — list/detail/create response; financial totals omitted from UI but included on printable invoice grand total
- `WarehouseClientDto` — list/detail/create
- `WarehouseSupplierDto` — list/detail
- `WarehouseUserProfileDto` — profile with `displayName`, `lastLoginAt`

## Invoice Printing

- Route: `/orders/:orderId/invoice/:lang?print=1`
- Warehouse printable invoice mirrors admin layout (customer + line items + grand total)
- Payment/refund sections omitted (warehouse has no access to payment/refund APIs)

## Known Gaps

- `WarehouseClientDto` / `WarehouseSupplierDto` have no `createdByUserName` — models lack created-by fields; detail screens show `—`
- Order list/detail UI hides monetary totals; invoice still shows line prices and grand total for customer receipt
- Refunds, treasury, payments, admin users remain admin-only

## Test User

`warehouse@provall.local` / `Provall123!`
