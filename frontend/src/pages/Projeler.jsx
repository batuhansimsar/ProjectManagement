import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { projeApi } from '../api/api';
import { Plus, FolderKanban, Calendar, Users, CheckSquare, Trash2, Eye } from 'lucide-react';

const DEMO = [{
  id: 1, ad: 'İstanbul Kafe Açılışı - Beşiktaş',
  aciklama: 'Beşiktaş merkezdeki yeni kafe şubemizin açılış projesi. Tam kapsamlı kurulum, ruhsat ve pazarlama süreci.',
  durum: 'Devam Ediyor', tamamlanmaYuzdesi: 65,
  planlananButce: 615000, gerceklesenButce: 399000,
  baslangicTarihi: '2024-01-01', bitisTarihi: '2024-06-30',
  gorevler: Array(15).fill({}), ekipUyeleri: Array(5).fill({})
}, {
  id: 2, ad: 'Kadıköy Şube - Genişleme Projesi',
  aciklama: 'Kadıköy\'deki ikinci şubemizin açılış ve genişleme planlaması.',
  durum: 'Planlandı', tamamlanmaYuzdesi: 10,
  planlananButce: 480000, gerceklesenButce: 45000,
  baslangicTarihi: '2024-04-01', bitisTarihi: '2024-10-31',
  gorevler: Array(3).fill({}), ekipUyeleri: Array(2).fill({})
}];

const durumRenk = { 'Devam Ediyor': 'badge-blue', 'Tamamlandı': 'badge-green', 'Planlandı': 'badge-gray', 'Gecikmiş': 'badge-red' };

export default function Projeler() {
  const [projeler, setProjeler] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ ad: '', aciklama: '', baslangicTarihi: '', bitisTarihi: '', planlananButce: '', durum: 'Planlandı' });
  const navigate = useNavigate();

  useEffect(() => {
    projeApi.getAll().then(r => setProjeler(r.data)).catch(() => setProjeler(DEMO));
  }, []);

  const handleCreate = async () => {
    try {
      const res = await projeApi.create({ ...form, planlananButce: Number(form.planlananButce), gerceklesenButce: 0, tamamlanmaYuzdesi: 0 });
      setProjeler(prev => [...prev, res.data]);
    } catch {
      setProjeler(prev => [...prev, { ...form, id: Date.now(), tamamlanmaYuzdesi: 0, gorevler: [], ekipUyeleri: [] }]);
    }
    setModal(false);
    setForm({ ad: '', aciklama: '', baslangicTarihi: '', bitisTarihi: '', planlananButce: '', durum: 'Planlandı' });
  };

  const handleDelete = async (id) => {
    if (!confirm('Bu projeyi silmek istediğinize emin misiniz?')) return;
    try { await projeApi.delete(id); } catch {}
    setProjeler(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div>
      <div className="topbar">
        <div className="topbar-title"><h1>📁 Projeler</h1><p>{projeler.length} proje listeleniyor</p></div>
        <button className="btn btn-primary" onClick={() => setModal(true)}>
          <Plus size={15} /> Yeni Proje
        </button>
      </div>

      <div className="page-content">
        <div className="project-cards">
          {projeler.map(p => (
            <div key={p.id} className="project-card">
              <div className="project-card-header">
                <div>
                  <div className="project-name">{p.ad}</div>
                  <span className={`badge ${durumRenk[p.durum] || 'badge-gray'}`}>{p.durum}</span>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-ghost btn-icon btn-sm" onClick={() => navigate(`/projeler/${p.id}`)} title="Detay">
                    <Eye size={14} />
                  </button>
                  <button className="btn btn-danger btn-icon btn-sm" onClick={() => handleDelete(p.id)} title="Sil">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <p className="project-desc">{p.aciklama}</p>

              <div style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>
                  <span>Tamamlanma</span>
                  <span style={{ fontWeight: 700, color: '#6366f1' }}>%{p.tamamlanmaYuzdesi}</span>
                </div>
                <div className="progress-bar" style={{ height: 8 }}>
                  <div className="progress-fill" style={{ width: `${p.tamamlanmaYuzdesi}%` }} />
                </div>
              </div>

              <div className="project-meta">
                <span><CheckSquare size={12} /> {p.gorevler?.length || 0} görev</span>
                <span><Users size={12} /> {p.ekipUyeleri?.length || 0} üye</span>
                <span><Calendar size={12} /> {p.bitisTarihi ? new Date(p.bitisTarihi).toLocaleDateString('tr-TR') : '—'}</span>
              </div>

              <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 11, marginBottom: 2 }}>Planlanan Bütçe</div>
                  <div style={{ fontWeight: 700 }}>₺{(p.planlananButce || 0).toLocaleString('tr-TR')}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: 'var(--text-muted)', fontSize: 11, marginBottom: 2 }}>Harcanan</div>
                  <div style={{ fontWeight: 700, color: '#10b981' }}>₺{(p.gerceklesenButce || 0).toLocaleString('tr-TR')}</div>
                </div>
              </div>

              <button className="btn btn-primary" style={{ width: '100%', marginTop: 14, justifyContent: 'center' }} onClick={() => navigate(`/projeler/${p.id}`)}>
                Projeyi Aç →
              </button>
            </div>
          ))}
        </div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal">
            <div className="modal-title"><FolderKanban size={20} color="#6366f1" /> Yeni Proje Oluştur</div>
            <div className="form-group">
              <label>Proje Adı</label>
              <input placeholder="örn: Beşiktaş Kafe Açılışı" value={form.ad} onChange={e => setForm({ ...form, ad: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Açıklama</label>
              <textarea placeholder="Proje hakkında kısa açıklama..." value={form.aciklama} onChange={e => setForm({ ...form, aciklama: e.target.value })} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Başlangıç Tarihi</label>
                <input type="date" value={form.baslangicTarihi} onChange={e => setForm({ ...form, baslangicTarihi: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Bitiş Tarihi</label>
                <input type="date" value={form.bitisTarihi} onChange={e => setForm({ ...form, bitisTarihi: e.target.value })} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Planlanan Bütçe (₺)</label>
                <input type="number" placeholder="615000" value={form.planlananButce} onChange={e => setForm({ ...form, planlananButce: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Durum</label>
                <select value={form.durum} onChange={e => setForm({ ...form, durum: e.target.value })}>
                  <option>Planlandı</option>
                  <option>Devam Ediyor</option>
                  <option>Tamamlandı</option>
                  <option>Gecikmiş</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setModal(false)}>İptal</button>
              <button className="btn btn-primary" onClick={handleCreate} disabled={!form.ad}>Oluştur</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
