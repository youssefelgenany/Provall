namespace Proval.API.Models;

public class Client
{
    public int ClientId { get; set; }
    public string ClientNameEn { get; set; } = null!;
    public string ClientNameAr { get; set; } = null!;
    public string ClientName { get; set; } = null!;
    public string? PhoneNumber { get; set; }
    public string? Address { get; set; }
    public decimal OpeningBalance { get; set; }
    public decimal YearlySales { get; set; }
    public decimal YearlyRefunds { get; set; }
    public decimal NetProfit { get; set; }
    public decimal TotalPaid { get; set; }
    public decimal CurrentDebt { get; set; }
    public decimal CurrentBalance { get; set; }
    public DateTime CreatedAt { get; set; }

    public ICollection<Order> Orders { get; set; } = [];
    public ICollection<Payment> Payments { get; set; } = [];
    public ICollection<Refund> Refunds { get; set; } = [];
}
