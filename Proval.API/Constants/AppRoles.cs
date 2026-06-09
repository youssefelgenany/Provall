namespace Proval.API.Constants;

/// <summary>
/// Supported application roles for role-based authorization.
/// </summary>
public static class AppRoles
{
    public const string Admin = "Admin";
    public const string WarehouseManager = "WarehouseManager";

    public static readonly string[] All = [Admin, WarehouseManager];
}
