using CafeProject.Entities.Concrete;

namespace CafeProject.Core.Interfaces
{
    public interface IProjeRepository : IRepository<Proje>
    {
        Task<List<Proje>> GetWithDetailsAsync();
        Task<Proje?> GetWithDetailsByIdAsync(int id);
    }

    public interface IGorevRepository : IRepository<Gorev>
    {
        Task<List<Gorev>> GetByProjeIdAsync(int projeId);
    }

    public interface IEkipUyesiRepository : IRepository<EkipUyesi>
    {
        Task<List<EkipUyesi>> GetByProjeIdAsync(int projeId);
    }

    public interface IButceKalemiRepository : IRepository<ButceKalemi>
    {
        Task<List<ButceKalemi>> GetByProjeIdAsync(int projeId);
    }

    public interface IMilestoneRepository : IRepository<Milestone>
    {
        Task<List<Milestone>> GetByProjeIdAsync(int projeId);
    }
}
