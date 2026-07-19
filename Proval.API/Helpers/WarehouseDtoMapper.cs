using Proval.API.DTOs.Clients;
using Proval.API.DTOs.Dashboard;
using Proval.API.DTOs.Orders;
using Proval.API.DTOs.ProductBatches;
using Proval.API.DTOs.ProductInventory;
using Proval.API.DTOs.Suppliers;
using Proval.API.DTOs.Warehouse;

namespace Proval.API.Helpers;

public static class WarehouseDtoMapper
{
    public static WarehouseClientDto ToWarehouseClient(ClientDto source) => new()
    {
        ClientId = source.ClientId,
        ClientNameEn = source.ClientNameEn,
        ClientNameAr = source.ClientNameAr,
        ClientName = source.ClientName,
        PhoneNumber = source.PhoneNumber,
        Address = source.Address,
        CreatedAt = source.CreatedAt
    };

    public static IReadOnlyList<WarehouseClientDto> ToWarehouseClients(IEnumerable<ClientDto> sources) =>
        sources.Select(ToWarehouseClient).ToList();

    public static WarehouseSupplierDto ToWarehouseSupplier(SupplierDto source) => new()
    {
        SupplierId = source.SupplierId,
        SupplierNameAr = source.SupplierNameAr,
        SupplierNameEn = source.SupplierNameEn,
        PhoneNumber = source.PhoneNumber,
        Address = source.Address,
        CreatedAt = source.CreatedAt
    };

    public static IReadOnlyList<WarehouseSupplierDto> ToWarehouseSuppliers(IEnumerable<SupplierDto> sources) =>
        sources.Select(ToWarehouseSupplier).ToList();

    public static WarehouseProductBatchDto ToWarehouseProductBatch(
        ProductBatchDto source,
        string? unit = null) => new()
    {
        ProductBatchId = source.ProductBatchId,
        ProductInventoryId = source.ProductInventoryId,
        SupplierId = source.SupplierId,
        BatchNumber = source.BatchNumber,
        Quantity = source.Quantity,
        SellingPrice = source.SellingPrice,
        Unit = unit,
        SupplierNameEn = source.SupplierNameEn,
        SupplierNameAr = source.SupplierNameAr,
        ExpiryMonthNumber = source.ExpiryMonthNumber,
        ExpiryYear = source.ExpiryYear,
        ProductionMonthNumber = source.ProductionMonthNumber,
        ProductionYear = source.ProductionYear,
        CreatedAt = source.CreatedAt,
        IsArchived = source.IsArchived,
        CreatedByUserId = source.CreatedByUserId,
        CreatedByUserName = source.CreatedByUserName
    };

    public static WarehouseOrderDto ToWarehouseOrder(OrderDto source) => new()
    {
        OrderId = source.OrderId,
        OrderNumber = source.OrderNumber,
        ClientId = source.ClientId,
        ClientName = source.ClientName,
        ClientNameEn = source.ClientNameEn,
        ClientNameAr = source.ClientNameAr,
        ClientPhone = source.ClientPhone,
        ClientAddress = source.ClientAddress,
        TotalAmount = source.TotalAmount,
        Status = source.Status,
        Notes = source.Notes,
        CreatedByUserId = source.CreatedByUserId,
        CreatedByUserName = source.CreatedByUserName,
        CreatedAt = source.CreatedAt,
        Details = source.Details
    };

    public static IReadOnlyList<WarehouseOrderDto> ToWarehouseOrders(IEnumerable<OrderDto> sources) =>
        sources.Select(ToWarehouseOrder).ToList();

    public static WarehouseDashboardRecentOrderDto ToWarehouseRecentOrder(DashboardRecentOrderDto source) => new()
    {
        OrderNumber = source.OrderNumber,
        ClientName = source.ClientName,
        CreatedAt = source.CreatedAt
    };

    public static IReadOnlyList<WarehouseDashboardRecentOrderDto> ToWarehouseRecentOrders(
        IEnumerable<DashboardRecentOrderDto> sources) =>
        sources.Select(ToWarehouseRecentOrder).ToList();

    public static CreateClientDto ToCreateClientDto(WarehouseCreateClientDto source) => new()
    {
        ClientNameEn = source.ClientNameEn,
        ClientNameAr = source.ClientNameAr,
        PhoneNumber = source.PhoneNumber,
        Address = source.Address,
        OpeningBalance = 0
    };

    public static CreateSupplierDto ToCreateSupplierDto(WarehouseCreateSupplierDto source) => new()
    {
        SupplierNameAr = source.SupplierNameAr,
        SupplierNameEn = source.SupplierNameEn,
        PhoneNumber = source.PhoneNumber,
        Address = source.Address,
        OpeningBalance = 0
    };

    public static CreateOrderDto ToCreateOrderDto(WarehouseCreateOrderDto source) => new()
    {
        ClientId = source.ClientId,
        OrderDate = source.OrderDate,
        Notes = source.Notes,
        Items = source.Items,
        PaymentType = Constants.OrderPaymentType.PayLater,
        AmountPaidAtPurchase = 0
    };

    public static CreateProductInventoryDto ToCreateProductInventoryDto(
        WarehouseCreateProductInventoryDto source) => new()
    {
        ProductNameAr = source.ProductNameAr,
        ProductNameEn = source.ProductNameEn,
        ProductionCompanyAr = source.ProductionCompanyAr,
        ProductionCompanyEn = source.ProductionCompanyEn,
        Unit = source.Unit,
        ProductTypeId = source.ProductTypeId
    };

    public static CreateProductBatchDto ToCreateProductBatchDto(WarehouseCreateProductBatchDto source) => new()
    {
        ProductInventoryId = source.ProductInventoryId,
        SupplierId = source.SupplierId,
        BatchNumber = source.BatchNumber,
        Quantity = source.Quantity,
        PurchasePrice = source.PurchasePrice,
        SellingPrice = source.SellingPrice,
        ProductionMonthNumber = source.ProductionMonthNumber,
        ProductionYear = source.ProductionYear,
        ExpiryMonthNumber = source.ExpiryMonthNumber,
        ExpiryYear = source.ExpiryYear
    };

    public static UpdateProductBatchDto ToUpdateProductBatchDto(
        WarehouseUpdateProductBatchDto source,
        decimal preservedPurchasePrice) => new()
    {
        BatchNumber = source.BatchNumber,
        Quantity = source.Quantity,
        SupplierId = source.SupplierId,
        PurchasePrice = preservedPurchasePrice,
        SellingPrice = source.SellingPrice,
        ProductionMonthNumber = source.ProductionMonthNumber,
        ProductionYear = source.ProductionYear,
        ExpiryMonthNumber = source.ExpiryMonthNumber,
        ExpiryYear = source.ExpiryYear
    };

    public static IReadOnlyDictionary<int, string> BuildInventoryUnitMap(
        IEnumerable<ProductInventoryDto> inventories) =>
        inventories.ToDictionary(i => i.ProductInventoryId, i => i.Unit);
}
