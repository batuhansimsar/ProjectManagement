using CafeProject.Core.Interfaces;
using CafeProject.DataAccess.Context;
using CafeProject.Entities.Concrete;
using Microsoft.EntityFrameworkCore;

namespace CafeProject.DataAccess.Repositories
{
    public class ProjeRepository : GenericRepository<Proje>, IProjeRepository
    {
        public ProjeRepository(CafeDbContext context) : base(context) { }

        public async Task<List<Proje>> GetWithDetailsAsync()
        {
            return await _dbSet
                .Include(p => p.Gorevler)
                .Include(p => p.EkipUyeleri)
                .Include(p => p.ButceKalemleri)
                .Include(p => p.Milestoneler)
                .ToListAsync();
        }

        public async Task<Proje?> GetWithDetailsByIdAsync(int id)
        {
            return await _dbSet
                .Include(p => p.Gorevler)
                .Include(p => p.EkipUyeleri)
                .Include(p => p.ButceKalemleri)
                .Include(p => p.Milestoneler)
                .FirstOrDefaultAsync(p => p.Id == id);
        }
    }

    public class GorevRepository : GenericRepository<Gorev>, IGorevRepository
    {
        public GorevRepository(CafeDbContext context) : base(context) { }

        public async Task<List<Gorev>> GetByProjeIdAsync(int projeId)
        {
            return await _dbSet
                .Where(g => g.ProjeId == projeId)
                .OrderByDescending(g => g.OlusturmaTarihi)
                .ToListAsync();
        }
    }

    public class EkipUyesiRepository : GenericRepository<EkipUyesi>, IEkipUyesiRepository
    {
        public EkipUyesiRepository(CafeDbContext context) : base(context) { }

        public async Task<List<EkipUyesi>> GetByProjeIdAsync(int projeId)
        {
            return await _dbSet
                .Where(e => e.ProjeId == projeId && e.AktifMi)
                .ToListAsync();
        }
    }

    public class ButceKalemiRepository : GenericRepository<ButceKalemi>, IButceKalemiRepository
    {
        public ButceKalemiRepository(CafeDbContext context) : base(context) { }

        public async Task<List<ButceKalemi>> GetByProjeIdAsync(int projeId)
        {
            return await _dbSet
                .Where(b => b.ProjeId == projeId)
                .ToListAsync();
        }
    }

    public class MilestoneRepository : GenericRepository<Milestone>, IMilestoneRepository
    {
        public MilestoneRepository(CafeDbContext context) : base(context) { }

        public async Task<List<Milestone>> GetByProjeIdAsync(int projeId)
        {
            return await _dbSet
                .Where(m => m.ProjeId == projeId)
                .OrderBy(m => m.HedefTarih)
                .ToListAsync();
        }
    }
}
