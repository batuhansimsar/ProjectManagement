using CafeProject.Entities.Concrete;

namespace CafeProject.Core.Interfaces
{
    public interface IProjeService
    {
        Task<List<Proje>> GetAllAsync();
        Task<Proje?> GetByIdAsync(int id);
        Task<Proje?> GetWithDetailsAsync(int id);
        Task<Proje> CreateAsync(Proje proje);
        Task<Proje?> UpdateAsync(int id, Proje proje);
        Task<bool> DeleteAsync(int id);
        Task<object> GetDashboardStatsAsync();
    }

    public interface IGorevService
    {
        Task<List<Gorev>> GetByProjeIdAsync(int projeId);
        Task<Gorev?> GetByIdAsync(int id);
        Task<Gorev> CreateAsync(Gorev gorev);
        Task<Gorev?> UpdateAsync(int id, Gorev gorev);
        Task<bool> DeleteAsync(int id);
    }

    public interface IEkipUyesiService
    {
        Task<List<EkipUyesi>> GetByProjeIdAsync(int projeId);
        Task<EkipUyesi?> GetByIdAsync(int id);
        Task<EkipUyesi> CreateAsync(EkipUyesi ekipUyesi);
        Task<EkipUyesi?> UpdateAsync(int id, EkipUyesi ekipUyesi);
        Task<bool> DeleteAsync(int id);
    }

    public interface IButceKalemiService
    {
        Task<List<ButceKalemi>> GetByProjeIdAsync(int projeId);
        Task<ButceKalemi?> GetByIdAsync(int id);
        Task<ButceKalemi> CreateAsync(ButceKalemi butceKalemi);
        Task<ButceKalemi?> UpdateAsync(int id, ButceKalemi butceKalemi);
        Task<bool> DeleteAsync(int id);
    }

    public interface IMilestoneService
    {
        Task<List<Milestone>> GetByProjeIdAsync(int projeId);
        Task<Milestone?> GetByIdAsync(int id);
        Task<Milestone> CreateAsync(Milestone milestone);
        Task<Milestone?> UpdateAsync(int id, Milestone milestone);
        Task<bool> DeleteAsync(int id);
    }
}
