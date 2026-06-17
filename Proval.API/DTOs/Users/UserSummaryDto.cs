namespace Proval.API.DTOs.Users;

public class UserSummaryDto
{
    public int TotalUsers { get; set; }
    public int ActiveUsers { get; set; }
    public int DisabledUsers { get; set; }
    public int AdminUsers { get; set; }
}
