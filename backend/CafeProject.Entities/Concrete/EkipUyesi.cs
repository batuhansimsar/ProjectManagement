namespace CafeProject.Entities.Concrete
{
    public class EkipUyesi
    {
        public int Id { get; set; }
        public int ProjeId { get; set; }
        public string Ad { get; set; } = string.Empty;
        public string Soyad { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Telefon { get; set; } = string.Empty;
        public string Rol { get; set; } = "Ekip Üyesi"; // Proje Yöneticisi, Ekip Üyesi, Danışman
        public string Departman { get; set; } = string.Empty;
        public DateTime KatilimTarihi { get; set; } = DateTime.Now;
        public bool AktifMi { get; set; } = true;

        public Proje? Proje { get; set; }
    }
}
