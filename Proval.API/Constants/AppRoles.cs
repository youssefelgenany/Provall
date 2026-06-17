namespace Proval.API.Constants;

/// <summary>
/// Application role constants stored as strings on the User entity.
/// </summary>
public static class AppRoles
{
    public const string Admin = "Admin";
    public const string WarehouseManager = "WarehouseManager";

    public static readonly string[] All =
    [
        Admin,
        WarehouseManager
    ];

    public static readonly string[] Manageable =
    [
        Admin,
        WarehouseManager
    ];

    /// <summary>Comma-separated role list for endpoints accessible by both roles.</summary>
    public const string Both = $"{Admin},{WarehouseManager}";
}
