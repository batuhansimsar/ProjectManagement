using CafeProject.Core.Interfaces;
using CafeProject.Entities.Concrete;

namespace CafeProject.Business.Services
{
    public class ProjeService : IProjeService
    {
        private readonly IProjeRepository _projeRepo;

        public ProjeService(IProjeRepository projeRepo)
        {
            _projeRepo = projeRepo;
        }

        public async Task<List<Proje>> GetAllAsync() => await _projeRepo.GetWithDetailsAsync();

        public async Task<Proje?> GetByIdAsync(int id) => await _projeRepo.GetByIdAsync(id);

        public async Task<Proje?> GetWithDetailsAsync(int id) => await _projeRepo.GetWithDetailsByIdAsync(id);

        public async Task<Proje> CreateAsync(Proje proje)
        {
            proje.OlusturmaTarihi = DateTime.Now;
            await _projeRepo.AddAsync(proje);
            return proje;
        }

        public async Task<Proje?> UpdateAsync(int id, Proje proje)
        {
            var mevcut = await _projeRepo.GetByIdAsync(id);
            if (mevcut == null) return null;

            mevcut.Ad = proje.Ad;
            mevcut.Aciklama = proje.Aciklama;
            mevcut.BaslangicTarihi = proje.BaslangicTarihi;
            mevcut.BitisTarihi = proje.BitisTarihi;
            mevcut.Durum = proje.Durum;
            mevcut.TamamlanmaYuzdesi = proje.TamamlanmaYuzdesi;
            mevcut.PlanlananButce = proje.PlanlananButce;
            mevcut.GerceklesenButce = proje.GerceklesenButce;

            await _projeRepo.UpdateAsync(mevcut);
            return mevcut;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var mevcut = await _projeRepo.GetByIdAsync(id);
            if (mevcut == null) return false;
            await _projeRepo.DeleteAsync(id);
            return true;
        }

        public async Task<object> GetDashboardStatsAsync()
        {
            var projeler = await _projeRepo.GetWithDetailsAsync();
            return new
            {
                ToplamProje = projeler.Count,
                DevamEden = projeler.Count(p => p.Durum == "Devam Ediyor"),
                Tamamlanan = projeler.Count(p => p.Durum == "Tamamlandı"),
                Planlanan = projeler.Count(p => p.Durum == "Planlandı"),
                Gecikmus = projeler.Count(p => p.Durum == "Gecikmiş"),
                ToplamGorev = projeler.Sum(p => p.Gorevler.Count),
                TamamlananGorev = projeler.Sum(p => p.Gorevler.Count(g => g.Durum == "Yapıldı")),
                ToplamButce = projeler.Sum(p => p.PlanlananButce),
                GerceklesenButce = projeler.Sum(p => p.GerceklesenButce),
                OrtalamaTamamlanma = projeler.Any() ? (int)projeler.Average(p => p.TamamlanmaYuzdesi) : 0
            };
        }
    }

    public class GorevService : IGorevService
    {
        private readonly IGorevRepository _gorevRepo;

        public GorevService(IGorevRepository gorevRepo)
        {
            _gorevRepo = gorevRepo;
        }

        public async Task<List<Gorev>> GetByProjeIdAsync(int projeId) => await _gorevRepo.GetByProjeIdAsync(projeId);
        public async Task<Gorev?> GetByIdAsync(int id) => await _gorevRepo.GetByIdAsync(id);

        public async Task<Gorev> CreateAsync(Gorev gorev)
        {
            gorev.OlusturmaTarihi = DateTime.Now;
            await _gorevRepo.AddAsync(gorev);
            return gorev;
        }

        public async Task<Gorev?> UpdateAsync(int id, Gorev gorev)
        {
            var mevcut = await _gorevRepo.GetByIdAsync(id);
            if (mevcut == null) return null;

            mevcut.Baslik = gorev.Baslik;
            mevcut.Aciklama = gorev.Aciklama;
            mevcut.Durum = gorev.Durum;
            mevcut.Oncelik = gorev.Oncelik;
            mevcut.Kategori = gorev.Kategori;
            mevcut.BaslangicTarihi = gorev.BaslangicTarihi;
            mevcut.BitisTarihi = gorev.BitisTarihi;
            mevcut.TamamlanmaYuzdesi = gorev.TamamlanmaYuzdesi;
            mevcut.AtananKisi = gorev.AtananKisi;

            await _gorevRepo.UpdateAsync(mevcut);
            return mevcut;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var mevcut = await _gorevRepo.GetByIdAsync(id);
            if (mevcut == null) return false;
            await _gorevRepo.DeleteAsync(id);
            return true;
        }
    }

    public class EkipUyesiService : IEkipUyesiService
    {
        private readonly IEkipUyesiRepository _ekipRepo;

        public EkipUyesiService(IEkipUyesiRepository ekipRepo)
        {
            _ekipRepo = ekipRepo;
        }

        public async Task<List<EkipUyesi>> GetByProjeIdAsync(int projeId) => await _ekipRepo.GetByProjeIdAsync(projeId);
        public async Task<EkipUyesi?> GetByIdAsync(int id) => await _ekipRepo.GetByIdAsync(id);

        public async Task<EkipUyesi> CreateAsync(EkipUyesi ekipUyesi)
        {
            ekipUyesi.KatilimTarihi = DateTime.Now;
            await _ekipRepo.AddAsync(ekipUyesi);
            return ekipUyesi;
        }

        public async Task<EkipUyesi?> UpdateAsync(int id, EkipUyesi ekipUyesi)
        {
            var mevcut = await _ekipRepo.GetByIdAsync(id);
            if (mevcut == null) return null;

            mevcut.Ad = ekipUyesi.Ad;
            mevcut.Soyad = ekipUyesi.Soyad;
            mevcut.Email = ekipUyesi.Email;
            mevcut.Telefon = ekipUyesi.Telefon;
            mevcut.Rol = ekipUyesi.Rol;
            mevcut.Departman = ekipUyesi.Departman;
            mevcut.AktifMi = ekipUyesi.AktifMi;

            await _ekipRepo.UpdateAsync(mevcut);
            return mevcut;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var mevcut = await _ekipRepo.GetByIdAsync(id);
            if (mevcut == null) return false;
            await _ekipRepo.DeleteAsync(id);
            return true;
        }
    }

    public class ButceKalemiService : IButceKalemiService
    {
        private readonly IButceKalemiRepository _butceRepo;

        public ButceKalemiService(IButceKalemiRepository butceRepo)
        {
            _butceRepo = butceRepo;
        }

        public async Task<List<ButceKalemi>> GetByProjeIdAsync(int projeId) => await _butceRepo.GetByProjeIdAsync(projeId);
        public async Task<ButceKalemi?> GetByIdAsync(int id) => await _butceRepo.GetByIdAsync(id);

        public async Task<ButceKalemi> CreateAsync(ButceKalemi butceKalemi)
        {
            await _butceRepo.AddAsync(butceKalemi);
            return butceKalemi;
        }

        public async Task<ButceKalemi?> UpdateAsync(int id, ButceKalemi butceKalemi)
        {
            var mevcut = await _butceRepo.GetByIdAsync(id);
            if (mevcut == null) return null;

            mevcut.Kategori = butceKalemi.Kategori;
            mevcut.Ad = butceKalemi.Ad;
            mevcut.Aciklama = butceKalemi.Aciklama;
            mevcut.PlanlananTutar = butceKalemi.PlanlananTutar;
            mevcut.GerceklesenTutar = butceKalemi.GerceklesenTutar;
            mevcut.HarcamaTarihi = butceKalemi.HarcamaTarihi;
            mevcut.Tedarikci = butceKalemi.Tedarikci;
            mevcut.Durum = butceKalemi.Durum;

            await _butceRepo.UpdateAsync(mevcut);
            return mevcut;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var mevcut = await _butceRepo.GetByIdAsync(id);
            if (mevcut == null) return false;
            await _butceRepo.DeleteAsync(id);
            return true;
        }
    }

    public class MilestoneService : IMilestoneService
    {
        private readonly IMilestoneRepository _milestoneRepo;

        public MilestoneService(IMilestoneRepository milestoneRepo)
        {
            _milestoneRepo = milestoneRepo;
        }

        public async Task<List<Milestone>> GetByProjeIdAsync(int projeId) => await _milestoneRepo.GetByProjeIdAsync(projeId);
        public async Task<Milestone?> GetByIdAsync(int id) => await _milestoneRepo.GetByIdAsync(id);

        public async Task<Milestone> CreateAsync(Milestone milestone)
        {
            await _milestoneRepo.AddAsync(milestone);
            return milestone;
        }

        public async Task<Milestone?> UpdateAsync(int id, Milestone milestone)
        {
            var mevcut = await _milestoneRepo.GetByIdAsync(id);
            if (mevcut == null) return null;

            mevcut.Baslik = milestone.Baslik;
            mevcut.Aciklama = milestone.Aciklama;
            mevcut.HedefTarih = milestone.HedefTarih;
            mevcut.TamamlanmaTarihi = milestone.TamamlanmaTarihi;
            mevcut.Tamamlandi = milestone.Tamamlandi;
            mevcut.Renk = milestone.Renk;

            await _milestoneRepo.UpdateAsync(mevcut);
            return mevcut;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var mevcut = await _milestoneRepo.GetByIdAsync(id);
            if (mevcut == null) return false;
            await _milestoneRepo.DeleteAsync(id);
            return true;
        }
    }
}
