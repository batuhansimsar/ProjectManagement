import { useEffect, useState } from 'react';
import { butceApi } from '../api/api';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { Plus, Wallet, TrendingUp, TrendingDown, Trash2 } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend);

const DEMO = [
  { id: 1, projeId: 1, kategori: 'Kira', ad: 'Beşiktaş Mekan Kira Bedeli (6 Ay)', planlananTutar: 180000, gerceklesenTutar: 180000, durum: 'Ödendi', tedarikci: 'Bircan Emlak' },
  { id: 2, projeId: 1, kategori: 'Tadilat & Dekorasyon', ad: 'İç Mekan Tadilat ve Dizayn', planlananTutar: 150000, gerceklesenTutar: 165000, durum: 'Ödendi', tedarikci: 'Dekor İç Mimarlık' },
  { id: 3, projeId: 1, kategori: 'Ekipman', ad: 'Espresso Makinesi - La Marzocco GB5', planlananTutar: 75000, gerceklesenTutar: 72000, durum: 'Ödendi', tedarikci: 'Kahve Dünyası Ekipman' },
  { id: 4, projeId: 1, kategori: 'Ekipman', ad: 'Mutfak Ekipmanları', planlananTutar: 45000, gerceklesenTutar: 26000, durum: 'Ödendi', tedarikci: 'Endüstriyel Mutfak A.Ş.' },
  { id: 5, projeId: 1, kategori: 'Personel', ad: 'Personel Maaşları (3 Ay)', planlananTutar: 90000, gerceklesenTutar: 85000, durum: 'Onaylandı', tedarikci: null },
  { id: 6, projeId: 1, kategori: 'Hammadde & Stok', ad: 'İlk Stok Alımı', planlananTutar: 40000, gerceklesenTutar: 38000, durum: 'Ödendi', tedarikci: 'Kolombiya Kahve' },
  { id: 7, projeId: 1, kategori: 'Pazarlama', ad: 'Sosyal Medya Kampanyası', planlananTutar: 20000, gerceklesenTutar: 15000, durum: 'Onaylandı', tedarikci: 'Dijital Ajans Pro' },
  { id: 8, projeId: 1, kategori: 'Lisans & Ruhsat', ad: 'Yasal Ruhsat ve Sertifikalar', planlananTutar: 15000, gerceklesenTutar: 18000, durum: 'Ödendi', tedarikci: null },
];

const KATEGORILER = ['Kira', 'Tadilat & Dekorasyon', 'Ekipman', 'Personel', 'Hammadde & Stok', 'Pazarlama', 'Lisans & Ruhsat', 'Diğer'];

export default function Butce() {
  const [butce, setButce] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ projeId: 1, kategori: 'Ekipman', ad: '', aciklama: '', planlananTutar: '', gerceklesenTutar: 0, durum: 'Planlandı', tedarikci: '' });

  useEffect(() => {
    butceApi.getByProje(1).then(r => setButce(r.data)).catch(() => setButce(DEMO));
  }, []);

  const toplamPlan = butce.reduce((s, b) => s + (b.planlananTutar || 0), 0);
  const toplamGercek = butce.reduce((s, b) => s + (b.gerceklesenTutar || 0), 0);
  const fark = toplamGercek - toplamPlan;

  const handleCreate = async () => {
    try {
      const res = await butceApi.create({ ...form, planlananTutar: Number(form.planlananTutar), gerceklesenTutar: Number(form.gerceklesenTutar) });
      setButce(prev => [...prev, res.data]);
    } catch {
      setButce(prev => [...prev, { ...form, id: Date.now(), planlananTutar: Number(form.planlananTutar), gerceklesenTutar: Number(form.gerceklesenTutar) }]);
    }
    setModal(false);
  };

  const handleDelete = async (id) => {
    try { await butceApi.delete(id); } catch {}
    setButce(prev => prev.filter(b => b.id !== id));
  };

  const chartData = {
    labels: [...new Set(butce.map(b => b.kategori))],
    datasets: [{
      data: [...new Set(butce.map(b => b.kategori))].map(k =>
        butce.filter(b => b.kategori === k).reduce((s, b) => s + b.gerceklesenTutar, 0)
      ),
      backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#a855f7', '#f97316', '#64748b'],
      borderWidth: 0,
      hoverOffset: 8,
    }],
  };

  return (
    <div>
      <div className="topbar">
        <div className="topbar-title"><h1>💰 Bütçe Yönetimi</h1><p>Beşiktaş Kafe Açılışı</p></div>
        <button className="btn btn-primary" onClick={() => setModal(true)}><Plus size={14} /> Harcama Ekle</button>
      </div>

      <div className="page-content">
        {/* Özet */}
        <div className="budget-summary">
          <div className="budget-stat">
            <div className="budget-amount" style={{ color: '#6366f1' }}>₺{toplamPlan.toLocaleString('tr-TR')}</div>
            <div className="budget-label">📋 Planlanan Toplam</div>
          </div>
          <div className="budget-stat">
            <div className="budget-amount" style={{ color: '#10b981' }}>₺{toplamGercek.toLocaleString('tr-TR')}</div>
            <div className="budget-label">✅ Gerçekleşen Toplam</div>
          </div>
          <div className="budget-stat">
            <div className="budget-amount" style={{ color: fark > 0 ? '#ef4444' : '#10b981' }}>
              {fark > 0 ? '+' : ''}₺{Math.abs(fark).toLocaleString('tr-TR')}
            </div>
            <div className="budget-label">{fark > 0 ? '⚠️ Bütçe Aşımı' : '💚 Bütçe Tasarrufu'}</div>
          </div>
        </div>

        {fark > 0 && (
          <div className="alert alert-warning">
            <TrendingUp size={16} /> Dikkat: Toplam bütçe ₺{Math.abs(fark).toLocaleString('tr-TR')} aşılmış durumda!
          </div>
        )}

        <div className="grid-2" style={{ marginBottom: 24 }}>
          <div className="card">
            <div className="card-header">
              <div className="card-title"><Wallet size={16} color="#6366f1" /> Kategoriye Göre Harcama</div>
            </div>
            <div style={{ maxHeight: 280, display: 'flex', justifyContent: 'center' }}>
              <Doughnut data={chartData} options={{
                responsive: true,
                plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', font: { family: 'Inter', size: 11 }, padding: 10 } } },
                cutout: '65%',
              }} />
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title">📊 Kategori Özeti</div>
            </div>
            {[...new Set(butce.map(b => b.kategori))].map(k => {
              const plan = butce.filter(b => b.kategori === k).reduce((s, b) => s + b.planlananTutar, 0);
              const gercek = butce.filter(b => b.kategori === k).reduce((s, b) => s + b.gerceklesenTutar, 0);
              const yuzde = plan > 0 ? Math.round((gercek / plan) * 100) : 0;
              return (
                <div key={k} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                    <span style={{ fontWeight: 600 }}>{k}</span>
                    <span style={{ color: 'var(--text-muted)' }}>₺{gercek.toLocaleString('tr-TR')} / ₺{plan.toLocaleString('tr-TR')}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${Math.min(yuzde, 100)}%`, background: yuzde > 100 ? 'linear-gradient(90deg,#ef4444,#f97316)' : undefined }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tablo */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">📋 Harcama Kalemleri</div>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Kalem Adı</th>
                  <th>Kategori</th>
                  <th>Tedarikçi</th>
                  <th>Planlanan</th>
                  <th>Gerçekleşen</th>
                  <th>Fark</th>
                  <th>Durum</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {butce.map(b => {
                  const f = b.gerceklesenTutar - b.planlananTutar;
                  return (
                    <tr key={b.id}>
                      <td style={{ fontWeight: 600 }}>{b.ad}</td>
                      <td><span className="badge badge-purple">{b.kategori}</span></td>
                      <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{b.tedarikci || '—'}</td>
                      <td style={{ fontWeight: 600 }}>₺{b.planlananTutar.toLocaleString('tr-TR')}</td>
                      <td style={{ fontWeight: 600, color: '#10b981' }}>₺{b.gerceklesenTutar.toLocaleString('tr-TR')}</td>
                      <td>
                        <span style={{ color: f > 0 ? '#ef4444' : '#10b981', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                          {f > 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                          {f > 0 ? '+' : ''}{f.toLocaleString('tr-TR')} ₺
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${b.durum === 'Ödendi' ? 'badge-green' : b.durum === 'Onaylandı' ? 'badge-blue' : 'badge-gray'}`}>
                          {b.durum}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-danger btn-icon btn-sm" onClick={() => handleDelete(b.id)}><Trash2 size={12} /></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal">
            <div className="modal-title"><Wallet size={20} color="#10b981" /> Yeni Harcama Kalemi</div>
            <div className="form-group">
              <label>Kalem Adı</label>
              <input placeholder="örn: Espresso Makinesi Alımı" value={form.ad} onChange={e => setForm({ ...form, ad: e.target.value })} />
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
                <label>Durum</label>
                <select value={form.durum} onChange={e => setForm({ ...form, durum: e.target.value })}>
                  <option>Planlandı</option><option>Onaylandı</option><option>Ödendi</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Planlanan Tutar (₺)</label>
                <input type="number" value={form.planlananTutar} onChange={e => setForm({ ...form, planlananTutar: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Gerçekleşen (₺)</label>
                <input type="number" value={form.gerceklesenTutar} onChange={e => setForm({ ...form, gerceklesenTutar: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label>Tedarikçi</label>
              <input placeholder="Firma adı" value={form.tedarikci} onChange={e => setForm({ ...form, tedarikci: e.target.value })} />
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setModal(false)}>İptal</button>
              <button className="btn btn-primary" onClick={handleCreate} disabled={!form.ad}>Kaydet</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
