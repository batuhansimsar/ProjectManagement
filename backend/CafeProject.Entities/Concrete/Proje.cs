namespace CafeProject.Entities.Concrete
{
    public class Proje
    {
        public int Id { get; set; }
        public string Ad { get; set; } = string.Empty;
        public string Aciklama { get; set; } = string.Empty;
        public DateTime BaslangicTarihi { get; set; }
        public DateTime BitisTarihi { get; set; }
        public string Durum { get; set; } = "Planlandı"; // Planlandı, Devam Ediyor, Tamamlandı, Gecikmiş
        public int TamamlanmaYuzdesi { get; set; }
        public decimal PlanlananButce { get; set; }
        public decimal GerceklesenButce { get; set; }
        public DateTime OlusturmaTarihi { get; set; } = DateTime.Now;

        public List<Gorev> Gorevler { get; set; } = new();
        public List<EkipUyesi> EkipUyeleri { get; set; } = new();
        public List<ButceKalemi> ButceKalemleri { get; set; } = new();
        public List<Milestone> Milestoneler { get; set; } = new();
    }
}
