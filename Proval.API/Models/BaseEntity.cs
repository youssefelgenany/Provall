namespace Proval.API.Models;

/// <summary>
/// Base entity for all domain models. Extend with shared audit fields as the domain grows.
/// </summary>
public abstract class BaseEntity
{
    public int Id { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }
}
