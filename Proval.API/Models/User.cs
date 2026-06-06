namespace Proval.API.Models;

public class User
{
    public int UserId { get; set; }
    public string FirstNameEn { get; set; } = null!;
    public string FirstNameAr { get; set; } = null!;
    public string LastNameEn { get; set; } = null!;
    public string LastNameAr { get; set; } = null!;
    public string Email { get; set; } = null!;
    public string Password { get; set; } = null!;
    public string Role { get; set; } = null!;
    public DateTime CreatedAt { get; set; }

    public ICollection<StockTransaction> StockTransactions { get; set; } = [];
}
