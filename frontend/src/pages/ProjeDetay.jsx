import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { projeApi, gorevApi, ekipApi, milestoneApi, butceApi } from '../api/api';
import { ArrowLeft, CheckSquare, Users, Flag, Wallet } from 'lucide-react';

const durumRenk = { 'Yapıldı': 'badge-green', 'Yapılıyor': 'badge-blue', 'Yapılacak': 'badge-gray' };
const oncelikRenk = { 'Kritik': 'badge-red', 'Yüksek': 'badge-yellow', 'Orta': 'badge-blue', 'Düşük': 'badge-gray' };

export default function ProjeDetay() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [proje, setProje] = useState(null);
  const [gorevler, setGorevler] = useState([]);
  const [ekip, setEkip] = useState([]);
  const [milestones, setMilestones] = useState([]);
  const [butce, setButce] = useState([]);
  const [aktifTab, setAktifTab] = useState('gorevler');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      projeApi.getById(id),
      gorevApi.getByProje(id),
      ekipApi.getByProje(id),
      milestoneApi.getByProje(id),
      butceApi.getByProje(id),
    ]).then(([p, g, e, m, b]) => {
      setProje(p.data);
      setGorevler(g.data);
      setEkip(e.data);
      setMilestones(m.data);
      setButce(b.data);
    }).catch(() => {
      setProje({ id: 1, ad: 'İstanbul Kafe Açılışı - Beşiktaş', durum: 'Devam Ediyor', tamamlanmaYuzdesi: 65, planlananButce: 615000, gerceklesenButce: 399000 });
    }).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading"><div className="spinner" /><span>Yükleniyor...</span></div>;
  if (!proje) return <div className="page-content">Proje bulunamadı.</div>;

  const tabs = [
    { key: 'gorevler', label: 'Görevler', icon: <CheckSquare size={14} />, count: gorevler.length },
    { key: 'ekip', label: 'Ekip', icon: <Users size={14} />, count: ekip.length },
    { key: 'milestones', label: 'Kilometre Taşları', icon: <Flag size={14} />, count: milestones.length },
    { key: 'butce', label: 'Bütçe', icon: <Wallet size={14} />, count: butce.length },
  ];

  return (
    <div>
      <div className="topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn btn-ghost btn-icon" onClick={() => navigate('/projeler')}><ArrowLeft size={16} /></button>
          <div className="topbar-title">
            <h1>☕ {proje.ad}</h1>
            <p>{proje.aciklama || 'Proje Detayı'}</p>
          </div>
        </div>
        <span className={`badge ${durumRenk[proje.durum] || 'badge-gray'}`} style={{ fontSize: 13, padding: '6px 14px' }}>{proje.durum}</span>
      </div>

      <div className="page-content">
        {/* Özet */}
        <div className="stats-grid" style={{ marginBottom: 24 }}>
          <div className="stat-card">
            <div className="stat-icon purple"><CheckSquare size={20} color="#6366f1" /></div>
            <div><div className="stat-value" style={{ color: '#6366f1' }}>{gorevler.length}</div><div className="stat-label">Toplam Görev</div></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green"><CheckSquare size={20} color="#10b981" /></div>
            <div><div className="stat-value" style={{ color: '#10b981' }}>{gorevler.filter(g => g.durum === 'Yapıldı').length}</div><div className="stat-label">Tamamlandı</div></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon yellow"><Wallet size={20} color="#f59e0b" /></div>
            <div><div className="stat-value" style={{ color: '#f59e0b', fontSize: 20 }}>₺{(proje.planlananButce / 1000).toFixed(0)}K</div><div className="stat-label">Planlanan Bütçe</div></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon blue"><Users size={20} color="#3b82f6" /></div>
            <div><div className="stat-value" style={{ color: '#3b82f6' }}>{ekip.length}</div><div className="stat-label">Ekip Üyesi</div></div>
          </div>
        </div>

        {/* İlerleme */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontWeight: 600 }}>Genel İlerleme</span>
            <span style={{ fontWeight: 800, color: '#6366f1' }}>%{proje.tamamlanmaYuzdesi}</span>
          </div>
          <div className="progress-bar" style={{ height: 10 }}>
            <div className="progress-fill" style={{ width: `${proje.tamamlanmaYuzdesi}%` }} />
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 20, background: 'var(--bg-secondary)', borderRadius: 10, padding: 6, border: '1px solid var(--border)' }}>
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setAktifTab(t.key)}
              className={`btn ${aktifTab === t.key ? 'btn-primary' : 'btn-ghost'}`}
              style={{ flex: 1, justifyContent: 'center', borderRadius: 7, border: 'none' }}
            >
              {t.icon} {t.label}
              <span style={{ background: aktifTab === t.key ? 'rgba(255,255,255,0.2)' : 'var(--border)', borderRadius: 20, padding: '1px 7px', fontSize: 11 }}>{t.count}</span>
            </button>
          ))}
        </div>

        {/* Görevler Tab */}
        {aktifTab === 'gorevler' && (
          <div className="card">
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Görev</th>
                    <th>Kategori</th>
                    <th>Öncelik</th>
                    <th>Durum</th>
                    <th>Atanan</th>
                    <th>Bitiş</th>
                    <th>%</th>
                  </tr>
                </thead>
                <tbody>
                  {gorevler.map(g => (
                    <tr key={g.id}>
                      <td style={{ fontWeight: 600, maxWidth: 200 }}>{g.baslik}</td>
                      <td><span className="badge badge-purple">{g.kategori}</span></td>
                      <td><span className={`badge ${oncelikRenk[g.oncelik] || 'badge-gray'}`}>{g.oncelik}</span></td>
                      <td><span className={`badge ${durumRenk[g.durum] || 'badge-gray'}`}>{g.durum}</span></td>
                      <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{g.atananKisi || '—'}</td>
                      <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{g.bitisTarihi ? new Date(g.bitisTarihi).toLocaleDateString('tr-TR') : '—'}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div className="progress-bar" style={{ width: 50 }}>
                            <div className="progress-fill" style={{ width: `${g.tamamlanmaYuzdesi}%` }} />
                          </div>
                          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{g.tamamlanmaYuzdesi}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Ekip Tab */}
        {aktifTab === 'ekip' && (
          <div className="team-grid">
            {ekip.map(u => (
              <div key={u.id} className="team-card">
                <div className="avatar">{(u.ad || '?')[0]}{(u.soyad || '')[0]}</div>
                <div className="team-name">{u.ad} {u.soyad}</div>
                <div className="team-dept">{u.departman}</div>
                <span className={`badge ${u.rol === 'Proje Yöneticisi' ? 'badge-purple' : u.rol === 'Danışman' ? 'badge-yellow' : 'badge-blue'}`}>{u.rol}</span>
                <div className="team-contact">
                  <span>📧 {u.email}</span>
                  <span>📱 {u.telefon}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Milestones Tab */}
        {aktifTab === 'milestones' && (
          <div className="milestone-list">
            {milestones.map(m => (
              <div key={m.id} className={`milestone-item ${m.tamamlandi ? 'done' : ''}`}>
                <div className="milestone-dot" style={{ background: m.renk || '#6366f1' }} />
                <div className="milestone-info">
                  <div className="milestone-title">
                    {m.tamamlandi ? '✅ ' : '🔲 '}{m.baslik}
                  </div>
                  <div className="milestone-date">{m.aciklama}</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Hedef</div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{new Date(m.hedefTarih).toLocaleDateString('tr-TR')}</div>
                  {m.tamamlandi && <span className="badge badge-green" style={{ marginTop: 4 }}>Tamamlandı</span>}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bütçe Tab */}
        {aktifTab === 'butce' && (
          <div className="card">
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Kalem</th>
                    <th>Kategori</th>
                    <th>Tedarikçi</th>
                    <th>Planlanan</th>
                    <th>Gerçekleşen</th>
                    <th>Fark</th>
                    <th>Durum</th>
                  </tr>
                </thead>
                <tbody>
                  {butce.map(b => {
                    const fark = b.gerceklesenTutar - b.planlananTutar;
                    return (
                      <tr key={b.id}>
                        <td style={{ fontWeight: 600 }}>{b.ad}</td>
                        <td><span className="badge badge-purple">{b.kategori}</span></td>
                        <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{b.tedarikci || '—'}</td>
                        <td style={{ fontWeight: 600 }}>₺{b.planlananTutar.toLocaleString('tr-TR')}</td>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>₺{b.gerceklesenTutar.toLocaleString('tr-TR')}</td>
                        <td style={{ fontWeight: 700, color: fark > 0 ? '#ef4444' : '#10b981' }}>
                          {fark > 0 ? '+' : ''}{fark.toLocaleString('tr-TR')} ₺
                        </td>
                        <td>
                          <span className={`badge ${b.durum === 'Ödendi' ? 'badge-green' : b.durum === 'Onaylandı' ? 'badge-blue' : 'badge-gray'}`}>
                            {b.durum}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
