namespace Proval.API.DTOs.Clients;

public class ClientDto
{
    public int ClientId { get; set; }
    public string ClientNameEn { get; set; } = string.Empty;
    public string ClientNameAr { get; set; } = string.Empty;
    public string ClientName { get; set; } = string.Empty;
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
}
