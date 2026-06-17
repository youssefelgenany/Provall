namespace Proval.API.Constants;

public static class AuditActionTypes
{
    public const string Create = "CREATE";
    public const string Update = "UPDATE";
    public const string Delete = "DELETE";
    public const string Payment = "PAYMENT";
    public const string Refund = "REFUND";
    public const string Purchase = "PURCHASE";
    public const string Order = "ORDER";
    public const string Login = "LOGIN";
    public const string Logout = "LOGOUT";

    public static readonly string[] All =
    [
        Create, Update, Delete, Payment, Refund, Purchase, Order, Login, Logout
    ];
}
