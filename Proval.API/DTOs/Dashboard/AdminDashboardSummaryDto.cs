namespace Proval.API.DTOs.Dashboard;

public class AdminDashboardSummaryDto
{
    public int TotalClients { get; set; }
    public int TotalOrders { get; set; }
    public int TotalPayments { get; set; }
    public int TotalSuppliers { get; set; }
    public decimal TotalSupplierDebt { get; set; }
    public decimal TotalSupplierCredit { get; set; }
}
