namespace Proval.API.Repositories.Interfaces;

/// <summary>
/// Coordinates repository access and commits changes through a single DbContext instance.
/// </summary>
public interface IUnitOfWork : IDisposable
{
    IGenericRepository<T> Repository<T>() where T : class;
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
