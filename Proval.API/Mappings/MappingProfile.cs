using AutoMapper;
using Proval.API.DTOs.Animals;
using Proval.API.DTOs.Auth;
using Proval.API.DTOs.Clients;
using Proval.API.DTOs.Orders;
using Proval.API.DTOs.Payments;
using Proval.API.DTOs.Refunds;
using Proval.API.DTOs.Suppliers;
using Proval.API.DTOs.Treasury;
using Proval.API.DTOs.ProductBatches;
using Proval.API.DTOs.ProductCatalogs;
using Proval.API.DTOs.ProductInventory;
using Proval.API.DTOs.ProductTypes;
using Proval.API.DTOs.Tags;
using Proval.API.DTOs.Users;
using Proval.API.DTOs.Notifications;
using Proval.API.Models;

namespace Proval.API.Mappings;

/// <summary>
/// Central AutoMapper profile. Register entity-to-DTO mappings here as features are built.
/// </summary>
public class MappingProfile : Profile
{
    public MappingProfile()
    {
        RegisterAuthMappings();
        RegisterUserMappings();
        RegisterProductTypeMappings();
        RegisterTagMappings();
        RegisterAnimalMappings();
        RegisterProductCatalogMappings();
        RegisterProductInventoryMappings();
        RegisterProductBatchMappings();
        RegisterClientMappings();
        RegisterSupplierMappings();
        RegisterOrderMappings();
        RegisterPaymentMappings();
        RegisterRefundMappings();
        RegisterTreasuryMappings();
        RegisterDashboardMappings();
        RegisterNotificationMappings();
    }

    private void RegisterAuthMappings()
    {
        CreateMap<User, LoginResponseDto>()
            .ForMember(dest => dest.Token, opt => opt.Ignore());

        CreateMap<RegisterUserDto, User>()
            .ForMember(dest => dest.UserId, opt => opt.Ignore())
            .ForMember(dest => dest.Username, opt => opt.Ignore())
            .ForMember(dest => dest.Password, opt => opt.Ignore())
            .ForMember(dest => dest.IsActive, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedByUserName, opt => opt.Ignore())
            .ForMember(dest => dest.LastLoginAt, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.StockTransactions, opt => opt.Ignore())
            .ForMember(dest => dest.Payments, opt => opt.Ignore())
            .ForMember(dest => dest.Orders, opt => opt.Ignore())
            .ForMember(dest => dest.Refunds, opt => opt.Ignore())
            .ForMember(dest => dest.SafePinHash, opt => opt.Ignore())
            .ForMember(dest => dest.TreasuryTransactions, opt => opt.Ignore());
    }

    private void RegisterUserMappings()
    {
        CreateMap<User, UserDto>();
    }

    private void RegisterProductTypeMappings()
    {
        CreateMap<ProductType, ProductTypeDto>();

        CreateMap<CreateProductTypeDto, ProductType>()
            .ForMember(dest => dest.ProductTypeId, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.ProductCatalogs, opt => opt.Ignore())
            .ForMember(dest => dest.ProductInventoryItems, opt => opt.Ignore());

        CreateMap<UpdateProductTypeDto, ProductType>()
            .ForMember(dest => dest.ProductTypeId, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.ProductCatalogs, opt => opt.Ignore())
            .ForMember(dest => dest.ProductInventoryItems, opt => opt.Ignore());
    }

    private void RegisterTagMappings()
    {
        CreateMap<Tag, TagDto>();

        CreateMap<CreateTagDto, Tag>()
            .ForMember(dest => dest.TagId, opt => opt.Ignore())
            .ForMember(dest => dest.ProductTags, opt => opt.Ignore());

        CreateMap<UpdateTagDto, Tag>()
            .ForMember(dest => dest.TagId, opt => opt.Ignore())
            .ForMember(dest => dest.ProductTags, opt => opt.Ignore());
    }

    private void RegisterAnimalMappings()
    {
        CreateMap<Animal, AnimalDto>();

        CreateMap<CreateAnimalDto, Animal>()
            .ForMember(dest => dest.AnimalId, opt => opt.Ignore())
            .ForMember(dest => dest.ProductAnimals, opt => opt.Ignore());

        CreateMap<UpdateAnimalDto, Animal>()
            .ForMember(dest => dest.AnimalId, opt => opt.Ignore())
            .ForMember(dest => dest.ProductAnimals, opt => opt.Ignore());
    }

    private void RegisterProductCatalogMappings()
    {
        CreateMap<ProductCatalog, ProductCatalogDto>()
            .ForMember(dest => dest.ProductTypeNameEn, opt => opt.Ignore())
            .ForMember(dest => dest.ProductTypeNameAr, opt => opt.Ignore())
            .ForMember(dest => dest.Tags, opt => opt.Ignore())
            .ForMember(dest => dest.Animals, opt => opt.Ignore())
            .ForMember(dest => dest.Images, opt => opt.Ignore());

        CreateMap<ProductImage, ProductImageDto>();

        CreateMap<CreateProductCatalogDto, ProductCatalog>()
            .ForMember(dest => dest.ProductCatalogId, opt => opt.Ignore())
            .ForMember(dest => dest.IsPublished, opt => opt.Ignore())
            .ForMember(dest => dest.IsArchived, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.ProductType, opt => opt.Ignore())
            .ForMember(dest => dest.ProductTags, opt => opt.Ignore())
            .ForMember(dest => dest.ProductAnimals, opt => opt.Ignore())
            .ForMember(dest => dest.ProductImages, opt => opt.Ignore());

        CreateMap<UpdateProductCatalogDto, ProductCatalog>()
            .ForMember(dest => dest.ProductCatalogId, opt => opt.Ignore())
            .ForMember(dest => dest.IsPublished, opt => opt.Ignore())
            .ForMember(dest => dest.IsArchived, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.ProductType, opt => opt.Ignore())
            .ForMember(dest => dest.ProductTags, opt => opt.Ignore())
            .ForMember(dest => dest.ProductAnimals, opt => opt.Ignore())
            .ForMember(dest => dest.ProductImages, opt => opt.Ignore());
    }

    private void RegisterProductInventoryMappings()
    {
        CreateMap<ProductInventory, ProductInventoryDto>()
            .ForMember(dest => dest.ProductTypeNameEn, opt => opt.Ignore())
            .ForMember(dest => dest.ProductTypeNameAr, opt => opt.Ignore())
            .ForMember(dest => dest.TotalStock, opt => opt.Ignore());

        CreateMap<CreateProductInventoryDto, ProductInventory>()
            .ForMember(dest => dest.ProductInventoryId, opt => opt.Ignore())
            .ForMember(dest => dest.ProductCode, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.IsArchived, opt => opt.Ignore())
            .ForMember(dest => dest.ProductType, opt => opt.Ignore())
            .ForMember(dest => dest.ProductBatches, opt => opt.Ignore())
            .ForMember(dest => dest.OrderDetails, opt => opt.Ignore());

        CreateMap<UpdateProductInventoryDto, ProductInventory>()
            .ForMember(dest => dest.ProductInventoryId, opt => opt.Ignore())
            .ForMember(dest => dest.ProductCode, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.IsArchived, opt => opt.Ignore())
            .ForMember(dest => dest.ProductType, opt => opt.Ignore())
            .ForMember(dest => dest.ProductBatches, opt => opt.Ignore())
            .ForMember(dest => dest.OrderDetails, opt => opt.Ignore());
    }

    private void RegisterProductBatchMappings()
    {
        CreateMap<ProductBatch, ProductBatchDto>()
            .ForMember(dest => dest.SupplierNameEn, opt => opt.Ignore())
            .ForMember(dest => dest.SupplierNameAr, opt => opt.Ignore());

        CreateMap<CreateProductBatchDto, ProductBatch>()
            .ForMember(dest => dest.ProductBatchId, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.IsArchived, opt => opt.Ignore())
            .ForMember(dest => dest.ProductInventory, opt => opt.Ignore())
            .ForMember(dest => dest.StockTransactions, opt => opt.Ignore());

        CreateMap<UpdateProductBatchDto, ProductBatch>()
            .ForMember(dest => dest.ProductBatchId, opt => opt.Ignore())
            .ForMember(dest => dest.ProductInventoryId, opt => opt.Ignore())
            .ForMember(dest => dest.Quantity, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.IsArchived, opt => opt.Ignore())
            .ForMember(dest => dest.ProductInventory, opt => opt.Ignore())
            .ForMember(dest => dest.StockTransactions, opt => opt.Ignore());
    }

    private void RegisterClientMappings()
    {
        CreateMap<Client, ClientDto>();

        CreateMap<CreateClientDto, Client>()
            .ForMember(dest => dest.ClientId, opt => opt.Ignore())
            .ForMember(dest => dest.YearlySales, opt => opt.Ignore())
            .ForMember(dest => dest.YearlyRefunds, opt => opt.Ignore())
            .ForMember(dest => dest.NetProfit, opt => opt.Ignore())
            .ForMember(dest => dest.TotalPaid, opt => opt.Ignore())
            .ForMember(dest => dest.CurrentDebt, opt => opt.Ignore())
            .ForMember(dest => dest.CurrentBalance, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.Orders, opt => opt.Ignore())
            .ForMember(dest => dest.Payments, opt => opt.Ignore());

        CreateMap<UpdateClientDto, Client>()
            .ForMember(dest => dest.ClientId, opt => opt.Ignore())
            .ForMember(dest => dest.OpeningBalance, opt => opt.Ignore())
            .ForMember(dest => dest.YearlySales, opt => opt.Ignore())
            .ForMember(dest => dest.YearlyRefunds, opt => opt.Ignore())
            .ForMember(dest => dest.NetProfit, opt => opt.Ignore())
            .ForMember(dest => dest.TotalPaid, opt => opt.Ignore())
            .ForMember(dest => dest.CurrentDebt, opt => opt.Ignore())
            .ForMember(dest => dest.CurrentBalance, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.Orders, opt => opt.Ignore())
            .ForMember(dest => dest.Payments, opt => opt.Ignore());
    }

    private void RegisterSupplierMappings()
    {
        CreateMap<Supplier, SupplierDto>();

        CreateMap<CreateSupplierDto, Supplier>()
            .ForMember(dest => dest.SupplierId, opt => opt.Ignore())
            .ForMember(dest => dest.TotalPurchases, opt => opt.Ignore())
            .ForMember(dest => dest.TotalPaid, opt => opt.Ignore())
            .ForMember(dest => dest.CurrentDebt, opt => opt.Ignore())
            .ForMember(dest => dest.CurrentCredit, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.UpdatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.ProductBatches, opt => opt.Ignore())
            .ForMember(dest => dest.SupplierPayments, opt => opt.Ignore())
            .ForMember(dest => dest.SupplierLedgers, opt => opt.Ignore());

        CreateMap<UpdateSupplierDto, Supplier>()
            .ForMember(dest => dest.SupplierId, opt => opt.Ignore())
            .ForMember(dest => dest.OpeningBalance, opt => opt.Ignore())
            .ForMember(dest => dest.TotalPurchases, opt => opt.Ignore())
            .ForMember(dest => dest.TotalPaid, opt => opt.Ignore())
            .ForMember(dest => dest.CurrentDebt, opt => opt.Ignore())
            .ForMember(dest => dest.CurrentCredit, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.UpdatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.ProductBatches, opt => opt.Ignore())
            .ForMember(dest => dest.SupplierPayments, opt => opt.Ignore())
            .ForMember(dest => dest.SupplierLedgers, opt => opt.Ignore());

        CreateMap<SupplierPayment, SupplierPaymentDto>()
            .ForMember(dest => dest.CreatedByUserName, opt => opt.Ignore());
    }

    private void RegisterOrderMappings()
    {
        CreateMap<Models.Order, OrderDto>()
            .ForMember(dest => dest.ClientName, opt => opt.Ignore())
            .ForMember(dest => dest.ClientNameEn, opt => opt.Ignore())
            .ForMember(dest => dest.ClientNameAr, opt => opt.Ignore())
            .ForMember(dest => dest.ClientPhone, opt => opt.Ignore())
            .ForMember(dest => dest.ClientAddress, opt => opt.Ignore())
            .ForMember(dest => dest.Details, opt => opt.Ignore());

        CreateMap<OrderDetail, OrderDetailDto>()
            .ForMember(dest => dest.ProductNameEn, opt => opt.Ignore())
            .ForMember(dest => dest.ProductNameAr, opt => opt.Ignore())
            .ForMember(dest => dest.BatchNumber, opt => opt.Ignore())
            .ForMember(dest => dest.ExpiryMonthNumber, opt => opt.Ignore())
            .ForMember(dest => dest.ExpiryYear, opt => opt.Ignore());

        CreateMap<OrderItemDto, OrderDetail>()
            .ForMember(dest => dest.OrderDetailId, opt => opt.Ignore())
            .ForMember(dest => dest.OrderId, opt => opt.Ignore())
            .ForMember(dest => dest.LineTotal, opt => opt.Ignore())
            .ForMember(dest => dest.Order, opt => opt.Ignore())
            .ForMember(dest => dest.ProductInventory, opt => opt.Ignore());
    }

    private void RegisterRefundMappings()
    {
        CreateMap<Refund, RefundDto>()
            .ForMember(dest => dest.RefundMethod, opt => opt.MapFrom(src => src.RefundMethod.ToString()))
            .ForMember(dest => dest.CreatedByUserName, opt => opt.Ignore())
            .ForMember(dest => dest.ClientCurrentDebt, opt => opt.Ignore())
            .ForMember(dest => dest.ClientCurrentCredit, opt => opt.Ignore())
            .ForMember(dest => dest.Details, opt => opt.Ignore());
    }

    private void RegisterTreasuryMappings()
    {
        CreateMap<TreasuryTransaction, TreasuryTransactionDto>()
            .ForMember(dest => dest.TransactionType, opt => opt.MapFrom(src => src.TransactionType.ToString()))
            .ForMember(dest => dest.CreatedByUserName, opt => opt.Ignore());
    }

    private void RegisterPaymentMappings()
    {
        CreateMap<Payment, PaymentDto>()
            .ForMember(dest => dest.ClientName, opt => opt.Ignore());

        CreateMap<CreatePaymentDto, Payment>()
            .ForMember(dest => dest.PaymentId, opt => opt.Ignore())
            .ForMember(dest => dest.PaymentStatus, opt => opt.Ignore())
            .ForMember(dest => dest.RemainingBalance, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedByUserId, opt => opt.Ignore())
            .ForMember(dest => dest.Client, opt => opt.Ignore())
            .ForMember(dest => dest.Order, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedByUser, opt => opt.Ignore());
    }

    private void RegisterDashboardMappings()
    {
        // Dashboard DTOs are built manually in DashboardService.
    }

    private void RegisterNotificationMappings()
    {
        CreateMap<AdminNotification, AdminNotificationDto>();
    }
}
