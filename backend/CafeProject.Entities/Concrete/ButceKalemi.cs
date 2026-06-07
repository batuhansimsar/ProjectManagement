namespace CafeProject.Entities.Concrete
{
    public class ButceKalemi
    {
        public int Id { get; set; }
        public int ProjeId { get; set; }
        public string Kategori { get; set; } = string.Empty;
        public string Ad { get; set; } = string.Empty;
        public string Aciklama { get; set; } = string.Empty;
        public decimal PlanlananTutar { get; set; }
        public decimal GerceklesenTutar { get; set; }
        public DateTime? HarcamaTarihi { get; set; }
        public string? Tedarikci { get; set; }
        public string Durum { get; set; } = "Planlandı"; // Planlandı, Onaylandı, Ödendi

        public Proje? Proje { get; set; }
    }
}
