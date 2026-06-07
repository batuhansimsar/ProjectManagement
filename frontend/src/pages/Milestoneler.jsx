import { useEffect, useState } from 'react';
import { milestoneApi } from '../api/api';
import { Plus, Flag, CheckCircle2, Circle, Trash2 } from 'lucide-react';

const DEMO = [
  { id: 1, projeId: 1, baslik: 'Ruhsat & Lisans Tamamlandı', aciklama: 'Tüm yasal izin ve sertifikaların alınması', hedefTarih: '2024-02-28', tamamlanmaTarihi: '2024-02-25', tamamlandi: true, renk: '#10b981' },
  { id: 2, projeId: 1, baslik: 'Mekan Hazır', aciklama: 'Tadilat, dekorasyon ve tabela tamamlandı', hedefTarih: '2024-04-30', tamamlanmaTarihi: '2024-04-28', tamamlandi: true, renk: '#10b981' },
  { id: 3, projeId: 1, baslik: 'Ekipman Kurulumu Bitti', aciklama: 'Tüm ekipmanlar kuruldu ve test edildi', hedefTarih: '2024-05-15', tamamlanmaTarihi: '2024-05-10', tamamlandi: true, renk: '#10b981' },
  { id: 4, projeId: 1, baslik: 'Personel Eğitimi Tamamlandı', aciklama: 'Tüm personel işe alındı ve eğitildi', hedefTarih: '2024-05-31', tamamlanmaTarihi: null, tamamlandi: false, renk: '#f59e0b' },
  { id: 5, projeId: 1, baslik: 'Deneme İşletmesi', aciklama: 'Davetli misafirlerle 1 haftalık deneme işletmesi', hedefTarih: '2024-06-15', tamamlanmaTarihi: null, tamamlandi: false, renk: '#6366f1' },
  { id: 6, projeId: 1, baslik: '🎉 GRAND OPENING', aciklama: 'Resmi açılış töreni ve genel hizmet başlangıcı', hedefTarih: '2024-06-30', tamamlanmaTarihi: null, tamamlandi: false, renk: '#ef4444' },
];

export default function Milestoneler() {
  const [milestones, setMilestones] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ projeId: 1, baslik: '', aciklama: '', hedefTarih: '', renk: '#6366f1', tamamlandi: false });

  useEffect(() => {
    milestoneApi.getByProje(1).then(r => setMilestones(r.data)).catch(() => setMilestones(DEMO));
  }, []);

  const handleToggle = async (m) => {
    const updated = { ...m, tamamlandi: !m.tamamlandi, tamamlanmaTarihi: !m.tamamlandi ? new Date().toISOString() : null };
    try { await milestoneApi.update(m.id, updated); } catch {}
    setMilestones(prev => prev.map(x => x.id === m.id ? updated : x));
  };

  const handleCreate = async () => {
    try {
      const res = await milestoneApi.create(form);
      setMilestones(prev => [...prev, res.data]);
    } catch {
      setMilestones(prev => [...prev, { ...form, id: Date.now() }]);
    }
    setModal(false);
    setForm({ projeId: 1, baslik: '', aciklama: '', hedefTarih: '', renk: '#6366f1', tamamlandi: false });
  };

  const handleDelete = async (id) => {
    try { await milestoneApi.delete(id); } catch {}
    setMilestones(prev => prev.filter(m => m.id !== id));
  };

  const tamamlanan = milestones.filter(m => m.tamamlandi).length;
  const bekleyen = milestones.filter(m => !m.tamamlandi).length;
  const yuzde = milestones.length > 0 ? Math.round((tamamlanan / milestones.length) * 100) : 0;

  return (
    <div>
      <div className="topbar">
        <div className="topbar-title"><h1>🏁 Kilometre Taşları</h1><p>Beşiktaş Kafe Açılışı — Ana hedefler</p></div>
        <button className="btn btn-primary" onClick={() => setModal(true)}><Plus size={14} /> Milestone Ekle</button>
      </div>

      <div className="page-content">
        {/* Özet */}
        <div className="stats-grid" style={{ marginBottom: 24 }}>
          <div className="stat-card">
            <div className="stat-icon green"><CheckCircle2 size={20} color="#10b981" /></div>
            <div><div className="stat-value" style={{ color: '#10b981' }}>{tamamlanan}</div><div className="stat-label">Tamamlandı</div></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon yellow"><Circle size={20} color="#f59e0b" /></div>
            <div><div className="stat-value" style={{ color: '#f59e0b' }}>{bekleyen}</div><div className="stat-label">Bekliyor</div></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon purple"><Flag size={20} color="#6366f1" /></div>
            <div><div className="stat-value" style={{ color: '#6366f1' }}>%{yuzde}</div><div className="stat-label">Tamamlanma Oranı</div></div>
          </div>
        </div>

        {/* Genel İlerleme */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontWeight: 600 }}>Milestone İlerlemesi</span>
            <span style={{ fontWeight: 800, color: '#6366f1' }}>{tamamlanan} / {milestones.length}</span>
          </div>
          <div className="progress-bar" style={{ height: 10 }}>
            <div className="progress-fill" style={{ width: `${yuzde}%` }} />
          </div>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Dikey çizgi */}
          <div style={{ position: 'absolute', left: 20, top: 0, bottom: 0, width: 2, background: 'var(--border)', borderRadius: 2 }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingLeft: 8 }}>
            {milestones.map((m, i) => (
              <div key={m.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                {/* Dot */}
                <div
                  onClick={() => handleToggle(m)}
                  style={{
                    width: 26, height: 26, borderRadius: '50%', flexShrink: 0,
                    background: m.tamamlandi ? m.renk : 'var(--bg-card)',
                    border: `3px solid ${m.renk}`,
                    cursor: 'pointer', zIndex: 1,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s',
                    boxShadow: m.tamamlandi ? `0 0 12px ${m.renk}66` : 'none',
                  }}
                  title="Tamamlandı olarak işaretle"
                >
                  {m.tamamlandi && <CheckCircle2 size={14} color="white" />}
                </div>

                {/* Card */}
                <div
                  className="card"
                  style={{
                    flex: 1,
                    opacity: m.tamamlandi ? 0.75 : 1,
                    borderLeft: `3px solid ${m.renk}`,
                    padding: '14px 18px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4, textDecoration: m.tamamlandi ? 'line-through' : 'none', color: m.tamamlandi ? 'var(--text-muted)' : 'var(--text-primary)' }}>
                        {m.baslik}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>{m.aciklama}</div>
                      <div style={{ display: 'flex', gap: 16, fontSize: 12 }}>
                        <span style={{ color: 'var(--text-muted)' }}>🎯 Hedef: <strong style={{ color: 'var(--text-secondary)' }}>{new Date(m.hedefTarih).toLocaleDateString('tr-TR')}</strong></span>
                        {m.tamamlandi && m.tamamlanmaTarihi && (
                          <span style={{ color: '#10b981' }}>✅ Tamamlandı: <strong>{new Date(m.tamamlanmaTarihi).toLocaleDateString('tr-TR')}</strong></span>
                        )}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      {m.tamamlandi
                        ? <span className="badge badge-green">Tamamlandı</span>
                        : <span className="badge badge-yellow">Bekliyor</span>
                      }
                      <button className="btn btn-danger btn-icon btn-sm" onClick={() => handleDelete(m.id)}><Trash2 size={12} /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal">
            <div className="modal-title"><Flag size={20} color="#6366f1" /> Milestone Ekle</div>
            <div className="form-group">
              <label>Başlık</label>
              <input placeholder="örn: Grand Opening 🎉" value={form.baslik} onChange={e => setForm({ ...form, baslik: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Açıklama</label>
              <textarea value={form.aciklama} onChange={e => setForm({ ...form, aciklama: e.target.value })} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Hedef Tarih</label>
                <input type="date" value={form.hedefTarih} onChange={e => setForm({ ...form, hedefTarih: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Renk</label>
                <input type="color" value={form.renk} onChange={e => setForm({ ...form, renk: e.target.value })} style={{ height: 42, cursor: 'pointer' }} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setModal(false)}>İptal</button>
              <button className="btn btn-primary" onClick={handleCreate} disabled={!form.baslik || !form.hedefTarih}>Ekle</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
