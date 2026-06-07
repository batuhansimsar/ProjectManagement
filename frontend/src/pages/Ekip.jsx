import { useEffect, useState } from 'react';
import { ekipApi } from '../api/api';
import { Plus, Users, Trash2, Mail, Phone } from 'lucide-react';

const DEMO = [
  { id: 1, projeId: 1, ad: 'Ahmet', soyad: 'Yılmaz', email: 'ahmet.yilmaz@kafe.com', telefon: '0532 111 2233', rol: 'Proje Yöneticisi', departman: 'Yönetim', aktifMi: true },
  { id: 2, projeId: 1, ad: 'Fatma', soyad: 'Kaya', email: 'fatma.kaya@kafe.com', telefon: '0533 222 3344', rol: 'Ekip Üyesi', departman: 'İnsan Kaynakları', aktifMi: true },
  { id: 3, projeId: 1, ad: 'Mehmet', soyad: 'Demir', email: 'mehmet.demir@kafe.com', telefon: '0535 333 4455', rol: 'Ekip Üyesi', departman: 'Teknik Operasyon', aktifMi: true },
  { id: 4, projeId: 1, ad: 'Zeynep', soyad: 'Arslan', email: 'zeynep.arslan@kafe.com', telefon: '0536 444 5566', rol: 'Ekip Üyesi', departman: 'Pazarlama & Tasarım', aktifMi: true },
  { id: 5, projeId: 1, ad: 'Dr. Kemal', soyad: 'Şahin', email: 'kemal.sahin@hukuk.com', telefon: '0212 555 6677', rol: 'Danışman', departman: 'Hukuk', aktifMi: true },
];

const rolRenk = { 'Proje Yöneticisi': 'badge-purple', 'Ekip Üyesi': 'badge-blue', 'Danışman': 'badge-yellow' };
const avatarRenkler = ['linear-gradient(135deg,#6366f1,#a855f7)', 'linear-gradient(135deg,#10b981,#3b82f6)', 'linear-gradient(135deg,#f59e0b,#ef4444)', 'linear-gradient(135deg,#3b82f6,#6366f1)', 'linear-gradient(135deg,#a855f7,#ec4899)'];

export default function Ekip() {
  const [ekip, setEkip] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ projeId: 1, ad: '', soyad: '', email: '', telefon: '', rol: 'Ekip Üyesi', departman: '' });

  useEffect(() => {
    ekipApi.getByProje(1).then(r => setEkip(r.data)).catch(() => setEkip(DEMO));
  }, []);

  const handleCreate = async () => {
    try {
      const res = await ekipApi.create({ ...form, aktifMi: true });
      setEkip(prev => [...prev, res.data]);
    } catch {
      setEkip(prev => [...prev, { ...form, id: Date.now(), aktifMi: true }]);
    }
    setModal(false);
    setForm({ projeId: 1, ad: '', soyad: '', email: '', telefon: '', rol: 'Ekip Üyesi', departman: '' });
  };

  const handleDelete = async (id) => {
    try { await ekipApi.delete(id); } catch {}
    setEkip(prev => prev.filter(u => u.id !== id));
  };

  return (
    <div>
      <div className="topbar">
        <div className="topbar-title"><h1>👥 Ekip Yönetimi</h1><p>{ekip.length} aktif ekip üyesi</p></div>
        <button className="btn btn-primary" onClick={() => setModal(true)}><Plus size={14} /> Üye Ekle</button>
      </div>

      <div className="page-content">
        {/* Rol özeti */}
        <div className="stats-grid" style={{ marginBottom: 24 }}>
          {['Proje Yöneticisi', 'Ekip Üyesi', 'Danışman'].map(rol => (
            <div key={rol} className="stat-card">
              <div className="stat-icon purple">
                <Users size={20} color="#6366f1" />
              </div>
              <div>
                <div className="stat-value" style={{ color: '#6366f1' }}>{ekip.filter(u => u.rol === rol).length}</div>
                <div className="stat-label">{rol}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="team-grid">
          {ekip.map((u, i) => (
            <div key={u.id} className="team-card">
              <div className="avatar" style={{ background: avatarRenkler[i % avatarRenkler.length] }}>
                {(u.ad || '?')[0]}{(u.soyad || '')[0]}
              </div>
              <div className="team-name">{u.ad} {u.soyad}</div>
              <div className="team-dept">{u.departman}</div>
              <span className={`badge ${rolRenk[u.rol] || 'badge-gray'}`}>{u.rol}</span>
              <div className="team-contact">
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Mail size={11} /> {u.email}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Phone size={11} /> {u.telefon}</span>
              </div>
              <button
                className="btn btn-danger btn-sm"
                style={{ marginTop: 14, width: '100%', justifyContent: 'center' }}
                onClick={() => handleDelete(u.id)}
              >
                <Trash2 size={12} /> Çıkar
              </button>
            </div>
          ))}
        </div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal">
            <div className="modal-title"><Users size={20} color="#6366f1" /> Ekibe Üye Ekle</div>
            <div className="form-row">
              <div className="form-group">
                <label>Ad</label>
                <input placeholder="Ad" value={form.ad} onChange={e => setForm({ ...form, ad: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Soyad</label>
                <input placeholder="Soyad" value={form.soyad} onChange={e => setForm({ ...form, soyad: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label>E-posta</label>
              <input type="email" placeholder="ornek@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Telefon</label>
              <input placeholder="0532 123 4567" value={form.telefon} onChange={e => setForm({ ...form, telefon: e.target.value })} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Rol</label>
                <select value={form.rol} onChange={e => setForm({ ...form, rol: e.target.value })}>
                  <option>Proje Yöneticisi</option>
                  <option>Ekip Üyesi</option>
                  <option>Danışman</option>
                </select>
              </div>
              <div className="form-group">
                <label>Departman</label>
                <input placeholder="örn: Pazarlama" value={form.departman} onChange={e => setForm({ ...form, departman: e.target.value })} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setModal(false)}>İptal</button>
              <button className="btn btn-primary" onClick={handleCreate} disabled={!form.ad || !form.soyad}>Ekle</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
