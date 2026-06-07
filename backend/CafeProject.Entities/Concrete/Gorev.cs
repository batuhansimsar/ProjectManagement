namespace CafeProject.Entities.Concrete
{
    public class Gorev
    {
        public int Id { get; set; }
        public int ProjeId { get; set; }
        public string Baslik { get; set; } = string.Empty;
        public string Aciklama { get; set; } = string.Empty;
        public string Durum { get; set; } = "Yapılacak"; // Yapılacak, Yapılıyor, Yapıldı
        public string Oncelik { get; set; } = "Orta"; // Düşük, Orta, Yüksek, Kritik
        public string Kategori { get; set; } = string.Empty; // Ruhsat, Mekan, Ekipman, Personel, Menü, Pazarlama
        public DateTime? BaslangicTarihi { get; set; }
        public DateTime? BitisTarihi { get; set; }
        public int TamamlanmaYuzdesi { get; set; }
        public string? AtananKisi { get; set; }
        public DateTime OlusturmaTarihi { get; set; } = DateTime.Now;

        public Proje? Proje { get; set; }
    }
}
