namespace CafeProject.Entities.Concrete
{
    public class Milestone
    {
        public int Id { get; set; }
        public int ProjeId { get; set; }
        public string Baslik { get; set; } = string.Empty;
        public string Aciklama { get; set; } = string.Empty;
        public DateTime HedefTarih { get; set; }
        public DateTime? TamamlanmaTarihi { get; set; }
        public bool Tamamlandi { get; set; } = false;
        public string Renk { get; set; } = "#6366f1"; // UI renk kodu

        public Proje? Proje { get; set; }
    }
}
