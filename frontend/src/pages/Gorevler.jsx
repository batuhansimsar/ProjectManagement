import { useEffect, useState } from 'react';
import { gorevApi, projeApi } from '../api/api';
import { Plus, CheckSquare, Trash2, Edit2, MoreVertical } from 'lucide-react';

const DEMO_GOREVLER = [
  { id: 1, projeId: 1, baslik: 'İşyeri Açma Ruhsatı Alımı', kategori: 'Ruhsat & Yasal', oncelik: 'Kritik', durum: 'Yapıldı', atananKisi: 'Ahmet Yılmaz', bitisTarihi: '2024-02-15', tamamlanmaYuzdesi: 100 },
  { id: 2, projeId: 1, baslik: 'Gıda Güvenliği Sertifikası', kategori: 'Ruhsat & Yasal', oncelik: 'Kritik', durum: 'Yapıldı', atananKisi: 'Ahmet Yılmaz', bitisTarihi: '2024-02-28', tamamlanmaYuzdesi: 100 },
  { id: 3, projeId: 1, baslik: 'İç Mekan Tadilat ve Dekorasyon', kategori: 'Mekan', oncelik: 'Yüksek', durum: 'Yapıldı', atananKisi: 'Mehmet Demir', bitisTarihi: '2024-04-15', tamamlanmaYuzdesi: 100 },
  { id: 4, projeId: 1, baslik: 'Espresso Makinesi Alımı', kategori: 'Ekipman', oncelik: 'Kritik', durum: 'Yapıldı', atananKisi: 'Mehmet Demir', bitisTarihi: '2024-04-10', tamamlanmaYuzdesi: 100 },
  { id: 5, projeId: 1, baslik: 'Barista İşe Alım ve Eğitim', kategori: 'Personel', oncelik: 'Yüksek', durum: 'Yapıldı', atananKisi: 'Fatma Kaya', bitisTarihi: '2024-05-15', tamamlanmaYuzdesi: 100 },
  { id: 6, projeId: 1, baslik: 'Menü Tasarımı ve Fiyatlandırma', kategori: 'Menü', oncelik: 'Yüksek', durum: 'Yapılıyor', atananKisi: 'Zeynep Arslan', bitisTarihi: '2024-05-31', tamamlanmaYuzdesi: 70 },
  { id: 7, projeId: 1, baslik: 'Tedarikçi Sözleşmeleri', kategori: 'Menü', oncelik: 'Yüksek', durum: 'Yapılıyor', atananKisi: 'Ahmet Yılmaz', bitisTarihi: '2024-05-25', tamamlanmaYuzdesi: 60 },
  { id: 8, projeId: 1, baslik: 'Instagram ve Sosyal Medya', kategori: 'Pazarlama', oncelik: 'Orta', durum: 'Yapılıyor', atananKisi: 'Zeynep Arslan', bitisTarihi: '2024-05-30', tamamlanmaYuzdesi: 80 },
  { id: 9, projeId: 1, baslik: 'Açılış Lansman Etkinliği', kategori: 'Pazarlama', oncelik: 'Yüksek', durum: 'Yapılacak', atananKisi: 'Zeynep Arslan', bitisTarihi: '2024-06-30', tamamlanmaYuzdesi: 0 },
  { id: 10, projeId: 1, baslik: 'Yazarkasa ve POS Sistemi', kategori: 'Ruhsat & Yasal', oncelik: 'Kritik', durum: 'Yapılacak', atananKisi: 'Ahmet Yılmaz', bitisTarihi: '2024-06-15', tamamlanmaYuzdesi: 0 },
];

const DEMO_PROJELER = [{ id: 1, ad: 'Beşiktaş Kafe' }, { id: 2, ad: 'Kadıköy Şube' }];
const oncelikRenk = { 'Kritik': 'badge-red', 'Yüksek': 'badge-yellow', 'Orta': 'badge-blue', 'Düşük': 'badge-gray' };
const durumRenk = { 'Yapıldı': 'badge-green', 'Yapılıyor': 'badge-blue', 'Yapılacak': 'badge-gray' };
const KATEGORILER = ['Ruhsat & Yasal', 'Mekan', 'Ekipman', 'Personel', 'Menü', 'Pazarlama', 'Diğer'];

export default function Gorevler() {
  const [gorevler, setGorevler] = useState([]);
  const [projeler, setProjeler] = useState([]);
  const [modal, setModal] = useState(false);
  const [filtre, setFiltre] = useState('Tümü');
  const [form, setForm] = useState({ projeId: 1, baslik: '', aciklama: '', durum: 'Yapılacak', oncelik: 'Orta', kategori: 'Mekan', atananKisi: '', bitisTarihi: '', tamamlanmaYuzdesi: 0 });
  const [openMenuId, setOpenMenuId] = useState(null);

  useEffect(() => {
    Promise.all([gorevApi.getByProje(1), projeApi.getAll()])
      .then(([g, p]) => { setGorevler(g.data); setProjeler(p.data); })
      .catch(() => { setGorevler(DEMO_GOREVLER); setProjeler(DEMO_PROJELER); });
  }, []);

  useEffect(() => {
    const handleGlobalClick = () => setOpenMenuId(null);
    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  const handleStatusChange = async (task, newStatus) => {
    setOpenMenuId(null);
    const updatedTask = { ...task, durum: newStatus };
    if (newStatus === 'Yapıldı') {
      updatedTask.tamamlanmaYuzdesi = 100;
    } else if (newStatus === 'Yapılıyor' && updatedTask.tamamlanmaYuzdesi === 0) {
      updatedTask.tamamlanmaYuzdesi = 20;
    }
    
    setGorevler(prev => prev.map(g => g.id === task.id ? updatedTask : g));

    try {
      await gorevApi.update(task.id, updatedTask);
    } catch (err) {
      console.error("Status update failed", err);
      setGorevler(prev => prev.map(g => g.id === task.id ? task : g));
    }
  };

  const handleCreate = async () => {
    try {
      const res = await gorevApi.create({ ...form, projeId: Number(form.projeId), tamamlanmaYuzdesi: Number(form.tamamlanmaYuzdesi) });
      setGorevler(prev => [res.data, ...prev]);
    } catch {
      setGorevler(prev => [{ ...form, id: Date.now() }, ...prev]);
    }
    setModal(false);
  };

  const handleDelete = async (id) => {
    try { await gorevApi.delete(id); } catch {}
    setGorevler(prev => prev.filter(g => g.id !== id));
  };

  const filtrelenmis = filtre === 'Tümü' ? gorevler : gorevler.filter(g => g.durum === filtre);
  const kanbanKolonlar = filtre === 'Tümü' ? ['Yapılacak', 'Yapılıyor', 'Yapıldı'] : [filtre];

  return (
    <div>
      <div className="topbar">
        <div className="topbar-title"><h1>✅ Görevler</h1><p>Tüm proje görevleri</p></div>
        <div style={{ display: 'flex', gap: 10 }}>
          {['Tümü', 'Yapılacak', 'Yapılıyor', 'Yapıldı'].map(f => (
            <button key={f} className={`btn ${filtre === f ? 'btn-primary' : 'btn-ghost'} btn-sm`} onClick={() => setFiltre(f)}>{f}</button>
          ))}
          <button className="btn btn-primary" onClick={() => setModal(true)}><Plus size={14} /> Yeni Görev</button>
        </div>
      </div>

      <div className="page-content">
        <div className="kanban-board" style={{ gridTemplateColumns: filtre === 'Tümü' ? 'repeat(3, 1fr)' : '1fr' }}>
          {kanbanKolonlar.map(kolon => {
            const kolonGorevler = filtrelenmis.filter(g => g.durum === kolon);
            const kolonRenk = { 'Yapılacak': '#64748b', 'Yapılıyor': '#6366f1', 'Yapıldı': '#10b981' }[kolon];
            return (
              <div key={kolon} className="kanban-col">
                <div className="kanban-col-header">
                  <div className="kanban-col-title">
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: kolonRenk }} />
                    {kolon}
                  </div>
                  <span className="kanban-col-count">{kolonGorevler.length}</span>
                </div>
                {kolonGorevler.map(g => (
                  <div key={g.id} className="task-card" onClick={(e) => e.stopPropagation()}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', marginBottom: 6 }}>
                      <div className="task-category" style={{ margin: 0 }}>{g.kategori}</div>
                      {(g.durum === 'Yapılacak' || g.durum === 'Yapılıyor') && (
                        <div style={{ position: 'relative' }}>
                          <button 
                            className="btn btn-ghost btn-sm btn-icon" 
                            style={{ padding: '2px 4px', border: 'none', background: 'transparent' }}
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenMenuId(openMenuId === g.id ? null : g.id);
                            }}
                          >
                            <MoreVertical size={14} />
                          </button>
                          {openMenuId === g.id && (
                            <div className="dropdown-menu">
                              {g.durum === 'Yapılacak' && (
                                <button 
                                  className="dropdown-item" 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleStatusChange(g, 'Yapılıyor');
                                  }}
                                >
                                  🚀 Yapılıyor Yap
                                </button>
                              )}
                              {g.durum === 'Yapılıyor' && (
                                <button 
                                  className="dropdown-item" 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleStatusChange(g, 'Yapıldı');
                                  }}
                                >
                                  ✅ Yapıldı Yap
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="task-title">{g.baslik}</div>
                    <div className="task-meta">
                      <span className={`badge ${oncelikRenk[g.oncelik]}`}>{g.oncelik}</span>
                      {g.atananKisi && <span>👤 {g.atananKisi}</span>}
                      {g.bitisTarihi && <span>📅 {new Date(g.bitisTarihi).toLocaleDateString('tr-TR')}</span>}
                    </div>
                    {g.durum === 'Yapılıyor' && (
                      <div className="progress-bar" style={{ marginTop: 10 }}>
                        <div className="progress-fill" style={{ width: `${g.tamamlanmaYuzdesi}%` }} />
                      </div>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
                      <button className="btn btn-danger btn-icon btn-sm" onClick={() => handleDelete(g.id)}><Trash2 size={12} /></button>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal">
            <div className="modal-title"><CheckSquare size={20} color="#6366f1" /> Yeni Görev Ekle</div>
            <div className="form-group">
              <label>Proje</label>
              <select value={form.projeId} onChange={e => setForm({ ...form, projeId: e.target.value })}>
                {projeler.map(p => <option key={p.id} value={p.id}>{p.ad}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Görev Başlığı</label>
              <input placeholder="örn: Espresso Makinesi Montajı" value={form.baslik} onChange={e => setForm({ ...form, baslik: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Açıklama</label>
              <textarea value={form.aciklama} onChange={e => setForm({ ...form, aciklama: e.target.value })} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Kategori</label>
                <select value={form.kategori} onChange={e => setForm({ ...form, kategori: e.target.value })}>
                  {KATEGORILER.map(k => <option key={k}>{k}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Öncelik</label>
                <select value={form.oncelik} onChange={e => setForm({ ...form, oncelik: e.target.value })}>
                  <option>Düşük</option><option>Orta</option><option>Yüksek</option><option>Kritik</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Durum</label>
                <select value={form.durum} onChange={e => setForm({ ...form, durum: e.target.value })}>
                  <option>Yapılacak</option><option>Yapılıyor</option><option>Yapıldı</option>
                </select>
              </div>
              <div className="form-group">
                <label>Atanan Kişi</label>
                <input placeholder="Ad Soyad" value={form.atananKisi} onChange={e => setForm({ ...form, atananKisi: e.target.value })} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Bitiş Tarihi</label>
                <input type="date" value={form.bitisTarihi} onChange={e => setForm({ ...form, bitisTarihi: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Tamamlanma %</label>
                <input type="number" min="0" max="100" value={form.tamamlanmaYuzdesi} onChange={e => setForm({ ...form, tamamlanmaYuzdesi: e.target.value })} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setModal(false)}>İptal</button>
              <button className="btn btn-primary" onClick={handleCreate} disabled={!form.baslik}>Ekle</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
