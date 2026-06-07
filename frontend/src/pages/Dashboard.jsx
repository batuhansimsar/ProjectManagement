import { useEffect, useState } from 'react';
import { projeApi } from '../api/api';
import { useNavigate } from 'react-router-dom';
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement, Title
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import {
  FolderKanban, CheckSquare, Wallet, TrendingUp,
  Clock, CheckCircle2, AlertCircle, Coffee
} from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [projeler, setProjeler] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([projeApi.getDashboard(), projeApi.getAll()])
      .then(([statsRes, projelerRes]) => {
        setStats(statsRes.data);
        setProjeler(projelerRes.data);
      })
      .catch(() => {
        // API çalışmıyorsa demo veri
        setStats({
          toplamProje: 2, devamEden: 1, tamamlanan: 0,
          planlanan: 1, gecikmus: 0,
          toplamGorev: 15, tamamlananGorev: 10,
          toplamButce: 1095000, gerceklesenButce: 444000,
          ortalamaTamamlanma: 37
        });
        setProjeler([
          {
            id: 1, ad: 'İstanbul Kafe Açılışı - Beşiktaş',
            aciklama: 'Beşiktaş merkezdeki yeni kafe şubemizin açılış projesi.',
            durum: 'Devam Ediyor', tamamlanmaYuzdesi: 65,
            planlananButce: 615000, gerceklesenButce: 399000,
            baslangicTarihi: '2024-01-01', bitisTarihi: '2024-06-30',
            gorevler: Array(15).fill({}), ekipUyeleri: Array(5).fill({})
          }
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div>
      <div className="topbar">
        <div className="topbar-title"><h1>Dashboard</h1><p>Projeye genel bakış</p></div>
      </div>
      <div className="page-content"><div className="loading"><div className="spinner" /><span>Yükleniyor...</span></div></div>
    </div>
  );

  const gorevDoughnut = {
    labels: ['Tamamlandı', 'Devam Ediyor', 'Bekliyor'],
    datasets: [{
      data: [
        stats?.tamamlananGorev || 10,
        Math.round((stats?.toplamGorev - stats?.tamamlananGorev) * 0.4) || 3,
        Math.round((stats?.toplamGorev - stats?.tamamlananGorev) * 0.6) || 2,
      ],
      backgroundColor: ['#10b981', '#6366f1', '#f59e0b'],
      borderWidth: 0,
      hoverOffset: 6,
    }],
  };

  const butceBar = {
    labels: ['Kira', 'Tadilat', 'Ekipman', 'Personel', 'Hammadde', 'Pazarlama', 'Ruhsat'],
    datasets: [
      {
        label: 'Planlanan (₺)',
        data: [180000, 150000, 120000, 90000, 40000, 20000, 15000],
        backgroundColor: 'rgba(99,102,241,0.7)',
        borderRadius: 6,
      },
      {
        label: 'Gerçekleşen (₺)',
        data: [180000, 165000, 98000, 85000, 38000, 15000, 18000],
        backgroundColor: 'rgba(16,185,129,0.7)',
        borderRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: '#94a3b8', font: { family: 'Inter' } } },
    },
    scales: {
      x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(42,53,80,0.8)' } },
      y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(42,53,80,0.8)' } },
    },
  };

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom', labels: { color: '#94a3b8', font: { family: 'Inter' }, padding: 16 } },
    },
    cutout: '70%',
  };

  const durumBadge = (durum) => {
    const map = {
      'Devam Ediyor': 'badge-blue',
      'Tamamlandı': 'badge-green',
      'Planlandı': 'badge-gray',
      'Gecikmiş': 'badge-red',
    };
    return map[durum] || 'badge-gray';
  };

  return (
    <div>
      <div className="topbar">
        <div className="topbar-title">
          <h1>☕ Dashboard</h1>
          <p>Kafe Açma Projesine Genel Bakış</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/projeler')}>
          <FolderKanban size={15} /> Projelerim
        </button>
      </div>

      <div className="page-content">
        {/* Stat Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple"><FolderKanban size={22} color="#6366f1" /></div>
            <div>
              <div className="stat-value" style={{ color: '#6366f1' }}>{stats?.toplamProje}</div>
              <div className="stat-label">Toplam Proje</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon blue"><Clock size={22} color="#3b82f6" /></div>
            <div>
              <div className="stat-value" style={{ color: '#3b82f6' }}>{stats?.devamEden}</div>
              <div className="stat-label">Devam Eden</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green"><CheckCircle2 size={22} color="#10b981" /></div>
            <div>
              <div className="stat-value" style={{ color: '#10b981' }}>{stats?.tamamlananGorev}</div>
              <div className="stat-label">Tamamlanan Görev</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon yellow"><CheckSquare size={22} color="#f59e0b" /></div>
            <div>
              <div className="stat-value" style={{ color: '#f59e0b' }}>{stats?.toplamGorev}</div>
              <div className="stat-label">Toplam Görev</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green"><Wallet size={22} color="#10b981" /></div>
            <div>
              <div className="stat-value" style={{ color: '#10b981', fontSize: 20 }}>
                ₺{((stats?.gerceklesenButce || 0) / 1000).toFixed(0)}K
              </div>
              <div className="stat-label">Harcanan Bütçe</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon purple"><TrendingUp size={22} color="#a855f7" /></div>
            <div>
              <div className="stat-value" style={{ color: '#a855f7' }}>%{stats?.ortalamaTamamlanma}</div>
              <div className="stat-label">Ort. Tamamlanma</div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid-2" style={{ marginBottom: 24 }}>
          <div className="card">
            <div className="card-header">
              <div className="card-title"><CheckSquare size={16} color="#6366f1" /> Görev Durumu</div>
            </div>
            <div style={{ maxHeight: 250, display: 'flex', justifyContent: 'center' }}>
              <Doughnut data={gorevDoughnut} options={doughnutOptions} />
            </div>
          </div>
          <div className="card">
            <div className="card-header">
              <div className="card-title"><Wallet size={16} color="#10b981" /> Bütçe Karşılaştırması</div>
            </div>
            <Bar data={butceBar} options={chartOptions} />
          </div>
        </div>

        {/* Proje Listesi */}
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Coffee size={16} color="#f59e0b" /> Aktif Projeler</div>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/projeler')}>Tümünü Gör</button>
          </div>
          {projeler.map(p => (
            <div
              key={p.id}
              onClick={() => navigate(`/projeler/${p.id}`)}
              style={{
                display: 'flex', alignItems: 'center', gap: 16,
                padding: '14px 0', borderBottom: '1px solid var(--border)',
                cursor: 'pointer', transition: 'all 0.2s'
              }}
            >
              <div style={{
                width: 42, height: 42, borderRadius: 10,
                background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, flexShrink: 0
              }}>☕</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{p.ad}</div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span className={`badge ${durumBadge(p.durum)}`}>{p.durum}</span>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    {p.gorevler?.length || 0} görev • {p.ekipUyeleri?.length || 0} üye
                  </span>
                </div>
              </div>
              <div style={{ textAlign: 'right', minWidth: 80 }}>
                <div style={{ fontWeight: 700, color: '#6366f1' }}>%{p.tamamlanmaYuzdesi}</div>
                <div className="progress-bar" style={{ width: 80, marginTop: 6 }}>
                  <div className="progress-fill" style={{ width: `${p.tamamlanmaYuzdesi}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
