using CafeProject.Entities.Concrete;
using Microsoft.EntityFrameworkCore;

namespace CafeProject.DataAccess.Context
{
    public class CafeDbContext : DbContext
    {
        public CafeDbContext(DbContextOptions<CafeDbContext> options) : base(options) { }

        public DbSet<Proje> Projeler { get; set; }
        public DbSet<Gorev> Gorevler { get; set; }
        public DbSet<EkipUyesi> EkipUyeleri { get; set; }
        public DbSet<ButceKalemi> ButceKalemleri { get; set; }
        public DbSet<Milestone> Milestoneler { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Seed Data - Kafe Açma Projesi
            var proje1 = new Proje
            {
                Id = 1,
                Ad = "İstanbul Kafe Açılışı - Beşiktaş",
                Aciklama = "Beşiktaş merkezdeki yeni kafe şubemizin açılış projesi. Tam kapsamlı kurulum, ruhsat ve pazarlama süreci.",
                BaslangicTarihi = new DateTime(2024, 1, 1),
                BitisTarihi = new DateTime(2024, 6, 30),
                Durum = "Devam Ediyor",
                TamamlanmaYuzdesi = 65,
                PlanlananButce = 615000,
                GerceklesenButce = 399000,
                OlusturmaTarihi = new DateTime(2024, 1, 1)
            };

            var proje2 = new Proje
            {
                Id = 2,
                Ad = "Kadıköy Şube - Genişleme Projesi",
                Aciklama = "Kadıköy'deki ikinci şubemizin açılış ve genişleme planlaması.",
                BaslangicTarihi = new DateTime(2024, 4, 1),
                BitisTarihi = new DateTime(2024, 10, 31),
                Durum = "Planlandı",
                TamamlanmaYuzdesi = 10,
                PlanlananButce = 480000,
                GerceklesenButce = 45000,
                OlusturmaTarihi = new DateTime(2024, 3, 15)
            };

            modelBuilder.Entity<Proje>().HasData(proje1, proje2);

            // Gorevler Seed Data
            modelBuilder.Entity<Gorev>().HasData(
                new Gorev { Id = 1, ProjeId = 1, Baslik = "İşyeri Açma Ruhsatı Alımı", Aciklama = "Belediyeden işyeri açma ve çalışma ruhsatı alınması", Durum = "Yapıldı", Oncelik = "Kritik", Kategori = "Ruhsat & Yasal", BaslangicTarihi = new DateTime(2024, 1, 5), BitisTarihi = new DateTime(2024, 2, 15), TamamlanmaYuzdesi = 100, AtananKisi = "Ahmet Yılmaz", OlusturmaTarihi = new DateTime(2024, 1, 5) },
                new Gorev { Id = 2, ProjeId = 1, Baslik = "Gıda Güvenliği Sertifikası", Aciklama = "Tarım ve Orman Bakanlığı gıda güvenliği belgesi", Durum = "Yapıldı", Oncelik = "Kritik", Kategori = "Ruhsat & Yasal", BaslangicTarihi = new DateTime(2024, 1, 10), BitisTarihi = new DateTime(2024, 2, 28), TamamlanmaYuzdesi = 100, AtananKisi = "Ahmet Yılmaz", OlusturmaTarihi = new DateTime(2024, 1, 5) },
                new Gorev { Id = 3, ProjeId = 1, Baslik = "SGK İşyeri Tescili", Aciklama = "Sosyal Güvenlik Kurumu'na işyeri kaydı ve tescil işlemleri", Durum = "Yapıldı", Oncelik = "Yüksek", Kategori = "Ruhsat & Yasal", BaslangicTarihi = new DateTime(2024, 2, 1), BitisTarihi = new DateTime(2024, 2, 20), TamamlanmaYuzdesi = 100, AtananKisi = "Ahmet Yılmaz", OlusturmaTarihi = new DateTime(2024, 1, 5) },
                new Gorev { Id = 4, ProjeId = 1, Baslik = "Kira Sözleşmesi İmzalama", Aciklama = "Beşiktaş mekan kira sözleşmesinin hukuki incelemesi ve imzalanması", Durum = "Yapıldı", Oncelik = "Kritik", Kategori = "Mekan", BaslangicTarihi = new DateTime(2024, 1, 3), BitisTarihi = new DateTime(2024, 1, 15), TamamlanmaYuzdesi = 100, AtananKisi = "Fatma Kaya", OlusturmaTarihi = new DateTime(2024, 1, 1) },
                new Gorev { Id = 5, ProjeId = 1, Baslik = "İç Mekan Tadilat ve Dekorasyon", Aciklama = "Kafe iç mekanının tefriş, boya ve dekorasyon çalışmaları", Durum = "Yapıldı", Oncelik = "Yüksek", Kategori = "Mekan", BaslangicTarihi = new DateTime(2024, 2, 1), BitisTarihi = new DateTime(2024, 4, 15), TamamlanmaYuzdesi = 100, AtananKisi = "Mehmet Demir", OlusturmaTarihi = new DateTime(2024, 1, 10) },
                new Gorev { Id = 6, ProjeId = 1, Baslik = "Tabela ve Dış Cephe Tasarımı", Aciklama = "Marka kimliğine uygun tabela ve dış cephe tasarımı", Durum = "Yapıldı", Oncelik = "Orta", Kategori = "Mekan", BaslangicTarihi = new DateTime(2024, 3, 15), BitisTarihi = new DateTime(2024, 4, 30), TamamlanmaYuzdesi = 100, AtananKisi = "Zeynep Arslan", OlusturmaTarihi = new DateTime(2024, 3, 1) },
                new Gorev { Id = 7, ProjeId = 1, Baslik = "Espresso Makinesi Alımı", Aciklama = "La Marzocco GB5 espresso makinesi satın alımı ve montajı", Durum = "Yapıldı", Oncelik = "Kritik", Kategori = "Ekipman", BaslangicTarihi = new DateTime(2024, 3, 1), BitisTarihi = new DateTime(2024, 4, 10), TamamlanmaYuzdesi = 100, AtananKisi = "Mehmet Demir", OlusturmaTarihi = new DateTime(2024, 2, 15) },
                new Gorev { Id = 8, ProjeId = 1, Baslik = "Mutfak Ekipmanları Temini", Aciklama = "Buzdolabı, fırın, mixer ve diğer mutfak ekipmanları alımı", Durum = "Yapıldı", Oncelik = "Yüksek", Kategori = "Ekipman", BaslangicTarihi = new DateTime(2024, 3, 5), BitisTarihi = new DateTime(2024, 4, 20), TamamlanmaYuzdesi = 100, AtananKisi = "Mehmet Demir", OlusturmaTarihi = new DateTime(2024, 2, 20) },
                new Gorev { Id = 9, ProjeId = 1, Baslik = "Barista İşe Alım ve Eğitim", Aciklama = "Deneyimli 2 barista işe alımı ve ürün eğitimi", Durum = "Yapıldı", Oncelik = "Yüksek", Kategori = "Personel", BaslangicTarihi = new DateTime(2024, 4, 1), BitisTarihi = new DateTime(2024, 5, 15), TamamlanmaYuzdesi = 100, AtananKisi = "Fatma Kaya", OlusturmaTarihi = new DateTime(2024, 3, 20) },
                new Gorev { Id = 10, ProjeId = 1, Baslik = "Garson ve Kasiyer İşe Alımı", Aciklama = "3 garson ve 1 kasiyer işe alımı", Durum = "Yapıldı", Oncelik = "Yüksek", Kategori = "Personel", BaslangicTarihi = new DateTime(2024, 4, 15), BitisTarihi = new DateTime(2024, 5, 20), TamamlanmaYuzdesi = 100, AtananKisi = "Fatma Kaya", OlusturmaTarihi = new DateTime(2024, 4, 1) },
                new Gorev { Id = 11, ProjeId = 1, Baslik = "Menü Tasarımı ve Fiyatlandırma", Aciklama = "Kafe menüsünün oluşturulması, fiyat analizi ve baskısı", Durum = "Yapılıyor", Oncelik = "Yüksek", Kategori = "Menü", BaslangicTarihi = new DateTime(2024, 4, 20), BitisTarihi = new DateTime(2024, 5, 31), TamamlanmaYuzdesi = 70, AtananKisi = "Zeynep Arslan", OlusturmaTarihi = new DateTime(2024, 4, 10) },
                new Gorev { Id = 12, ProjeId = 1, Baslik = "Tedarikçi Sözleşmeleri", Aciklama = "Kahve çekirdeği, süt ve diğer hammadde tedarikçileri ile sözleşme", Durum = "Yapılıyor", Oncelik = "Yüksek", Kategori = "Menü", BaslangicTarihi = new DateTime(2024, 5, 1), BitisTarihi = new DateTime(2024, 5, 25), TamamlanmaYuzdesi = 60, AtananKisi = "Ahmet Yılmaz", OlusturmaTarihi = new DateTime(2024, 4, 25) },
                new Gorev { Id = 13, ProjeId = 1, Baslik = "Instagram ve Sosyal Medya Hesapları", Aciklama = "Marka sosyal medya hesaplarının oluşturulması ve içerik planı", Durum = "Yapılıyor", Oncelik = "Orta", Kategori = "Pazarlama", BaslangicTarihi = new DateTime(2024, 5, 1), BitisTarihi = new DateTime(2024, 5, 30), TamamlanmaYuzdesi = 80, AtananKisi = "Zeynep Arslan", OlusturmaTarihi = new DateTime(2024, 4, 28) },
                new Gorev { Id = 14, ProjeId = 1, Baslik = "Açılış Lansman Etkinliği", Aciklama = "Davetli açılış günü organizasyonu ve medya duyurusu", Durum = "Yapılacak", Oncelik = "Yüksek", Kategori = "Pazarlama", BaslangicTarihi = new DateTime(2024, 6, 20), BitisTarihi = new DateTime(2024, 6, 30), TamamlanmaYuzdesi = 0, AtananKisi = "Zeynep Arslan", OlusturmaTarihi = new DateTime(2024, 5, 1) },
                new Gorev { Id = 15, ProjeId = 1, Baslik = "Yazarkasa ve POS Sistemi", Aciklama = "Mali mühür ve POS cihazı kurulumu", Durum = "Yapılacak", Oncelik = "Kritik", Kategori = "Ruhsat & Yasal", BaslangicTarihi = new DateTime(2024, 6, 1), BitisTarihi = new DateTime(2024, 6, 15), TamamlanmaYuzdesi = 0, AtananKisi = "Ahmet Yılmaz", OlusturmaTarihi = new DateTime(2024, 5, 15) }
            );

            // EkipUyeleri Seed Data
            modelBuilder.Entity<EkipUyesi>().HasData(
                new EkipUyesi { Id = 1, ProjeId = 1, Ad = "Ahmet", Soyad = "Yılmaz", Email = "ahmet.yilmaz@kafe.com", Telefon = "0532 111 2233", Rol = "Proje Yöneticisi", Departman = "Yönetim", KatilimTarihi = new DateTime(2024, 1, 1), AktifMi = true },
                new EkipUyesi { Id = 2, ProjeId = 1, Ad = "Fatma", Soyad = "Kaya", Email = "fatma.kaya@kafe.com", Telefon = "0533 222 3344", Rol = "Ekip Üyesi", Departman = "İnsan Kaynakları", KatilimTarihi = new DateTime(2024, 1, 5), AktifMi = true },
                new EkipUyesi { Id = 3, ProjeId = 1, Ad = "Mehmet", Soyad = "Demir", Email = "mehmet.demir@kafe.com", Telefon = "0535 333 4455", Rol = "Ekip Üyesi", Departman = "Teknik Operasyon", KatilimTarihi = new DateTime(2024, 1, 10), AktifMi = true },
                new EkipUyesi { Id = 4, ProjeId = 1, Ad = "Zeynep", Soyad = "Arslan", Email = "zeynep.arslan@kafe.com", Telefon = "0536 444 5566", Rol = "Ekip Üyesi", Departman = "Pazarlama & Tasarım", KatilimTarihi = new DateTime(2024, 1, 15), AktifMi = true },
                new EkipUyesi { Id = 5, ProjeId = 1, Ad = "Dr. Kemal", Soyad = "Şahin", Email = "kemal.sahin@hukuk.com", Telefon = "0212 555 6677", Rol = "Danışman", Departman = "Hukuk", KatilimTarihi = new DateTime(2024, 1, 3), AktifMi = true }
            );

            // ButceKalemleri Seed Data
            modelBuilder.Entity<ButceKalemi>().HasData(
                new ButceKalemi { Id = 1, ProjeId = 1, Kategori = "Kira", Ad = "Beşiktaş Mekan Kira Bedeli (6 Ay)", Aciklama = "Aylık 30.000 ₺ x 6 ay = 180.000 ₺", PlanlananTutar = 180000, GerceklesenTutar = 180000, HarcamaTarihi = new DateTime(2024, 1, 15), Tedarikci = "Bircan Emlak", Durum = "Ödendi" },
                new ButceKalemi { Id = 2, ProjeId = 1, Kategori = "Tadilat & Dekorasyon", Ad = "İç Mekan Tadilat ve Dizayn", Aciklama = "Boya, kaplama, aydınlatma ve mobilya dahil", PlanlananTutar = 150000, GerceklesenTutar = 165000, HarcamaTarihi = new DateTime(2024, 4, 15), Tedarikci = "Dekor İç Mimarlık A.Ş.", Durum = "Ödendi" },
                new ButceKalemi { Id = 3, ProjeId = 1, Kategori = "Ekipman", Ad = "Espresso Makinesi - La Marzocco GB5", Aciklama = "Profesyonel 2 gruplu espresso makinesi + öğütücü", PlanlananTutar = 75000, GerceklesenTutar = 72000, HarcamaTarihi = new DateTime(2024, 4, 10), Tedarikci = "Kahve Dünyası Ekipman", Durum = "Ödendi" },
                new ButceKalemi { Id = 4, ProjeId = 1, Kategori = "Ekipman", Ad = "Mutfak Ekipmanları", Aciklama = "Endüstriyel buzdolabı, fırın, mikser seti", PlanlananTutar = 45000, GerceklesenTutar = 26000, HarcamaTarihi = new DateTime(2024, 4, 20), Tedarikci = "Endüstriyel Mutfak A.Ş.", Durum = "Ödendi" },
                new ButceKalemi { Id = 5, ProjeId = 1, Kategori = "Personel", Ad = "Personel Maaşları (3 Ay)", Aciklama = "2 barista + 3 garson + 1 kasiyer maaş ödemeleri", PlanlananTutar = 90000, GerceklesenTutar = 85000, HarcamaTarihi = null, Tedarikci = null, Durum = "Onaylandı" },
                new ButceKalemi { Id = 6, ProjeId = 1, Kategori = "Hammadde & Stok", Ad = "İlk Stok Alımı", Aciklama = "Kahve çekirdeği, süt, şeker, bardak ve ambalaj malzemeleri", PlanlananTutar = 40000, GerceklesenTutar = 38000, HarcamaTarihi = new DateTime(2024, 5, 20), Tedarikci = "Kolombiya Kahve İthalat", Durum = "Ödendi" },
                new ButceKalemi { Id = 7, ProjeId = 1, Kategori = "Pazarlama", Ad = "Sosyal Medya ve Açılış Kampanyası", Aciklama = "Instagram reklamları, açılış broşürleri ve hediye çekilişi", PlanlananTutar = 20000, GerceklesenTutar = 15000, HarcamaTarihi = null, Tedarikci = "Dijital Ajans Pro", Durum = "Onaylandı" },
                new ButceKalemi { Id = 8, ProjeId = 1, Kategori = "Lisans & Ruhsat", Ad = "Yasal Ruhsat ve Sertifikalar", Aciklama = "İşyeri açma ruhsatı, gıda sertifikası, yazarkasa, noter masrafları", PlanlananTutar = 15000, GerceklesenTutar = 18000, HarcamaTarihi = new DateTime(2024, 3, 1), Tedarikci = null, Durum = "Ödendi" }
            );

            // Milestone Seed Data
            modelBuilder.Entity<Milestone>().HasData(
                new Milestone { Id = 1, ProjeId = 1, Baslik = "Ruhsat & Lisans Tamamlandı", Aciklama = "Tüm yasal izin ve sertifikaların alınması", HedefTarih = new DateTime(2024, 2, 28), TamamlanmaTarihi = new DateTime(2024, 2, 25), Tamamlandi = true, Renk = "#10b981" },
                new Milestone { Id = 2, ProjeId = 1, Baslik = "Mekan Hazır", Aciklama = "Tadilat, dekorasyon ve tabela tamamlandı", HedefTarih = new DateTime(2024, 4, 30), TamamlanmaTarihi = new DateTime(2024, 4, 28), Tamamlandi = true, Renk = "#10b981" },
                new Milestone { Id = 3, ProjeId = 1, Baslik = "Ekipman Kurulumu Bitti", Aciklama = "Tüm ekipmanlar kuruldu ve test edildi", HedefTarih = new DateTime(2024, 5, 15), TamamlanmaTarihi = new DateTime(2024, 5, 10), Tamamlandi = true, Renk = "#10b981" },
                new Milestone { Id = 4, ProjeId = 1, Baslik = "Personel Eğitimi Tamamlandı", Aciklama = "Tüm personel işe alındı ve eğitildi", HedefTarih = new DateTime(2024, 5, 31), TamamlanmaTarihi = null, Tamamlandi = false, Renk = "#f59e0b" },
                new Milestone { Id = 5, ProjeId = 1, Baslik = "Deneme İşletmesi", Aciklama = "Davetli misafirlerle 1 haftalık deneme işletmesi", HedefTarih = new DateTime(2024, 6, 15), TamamlanmaTarihi = null, Tamamlandi = false, Renk = "#6366f1" },
                new Milestone { Id = 6, ProjeId = 1, Baslik = "GRAND OPENING 🎉", Aciklama = "Resmi açılış töreni ve genel hizmet başlangıcı", HedefTarih = new DateTime(2024, 6, 30), TamamlanmaTarihi = null, Tamamlandi = false, Renk = "#ef4444" }
            );
        }
    }
}
