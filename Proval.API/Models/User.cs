namespace Proval.API.Models;

public class User
{
    public int UserId { get; set; }
    public string Username { get; set; } = null!;
    public string FirstNameEn { get; set; } = null!;
    public string FirstNameAr { get; set; } = null!;
    public string LastNameEn { get; set; } = null!;
    public string LastNameAr { get; set; } = null!;
    public string Email { get; set; } = null!;
    public string Password { get; set; } = null!;
    public string Role { get; set; } = null!;
    public bool IsActive { get; set; } = true;
    public string? CreatedByUserName { get; set; }
    public string? SafePinHash { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime? LastLoginAt { get; set; }

    public ICollection<StockTransaction> StockTransactions { get; set; } = [];
    public ICollection<Payment> Payments { get; set; } = [];
    public ICollection<Order> Orders { get; set; } = [];
    public ICollection<Refund> Refunds { get; set; } = [];
    public ICollection<TreasuryTransaction> TreasuryTransactions { get; set; } = [];
}
