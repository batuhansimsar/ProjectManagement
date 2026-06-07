import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Projeler from './pages/Projeler';
import ProjeDetay from './pages/ProjeDetay';
import Gorevler from './pages/Gorevler';
import Butce from './pages/Butce';
import Ekip from './pages/Ekip';
import Milestoneler from './pages/Milestoneler';
import {
  LayoutDashboard, FolderKanban, CheckSquare,
  Wallet, Users, Flag, Coffee
} from 'lucide-react';
import './index.css';

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">☕</div>
        <div className="logo-text">
          <h2>KafePM</h2>
          <p>Proje Yönetim Sistemi</p>
        </div>
      </div>
      <nav className="sidebar-nav">
        <div className="nav-section-title">Genel</div>
        <NavLink to="/" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={18} /> Dashboard
        </NavLink>
        <NavLink to="/projeler" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <FolderKanban size={18} /> Projeler
        </NavLink>

        <div className="nav-section-title" style={{ marginTop: 16 }}>Proje Araçları</div>
        <NavLink to="/gorevler" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <CheckSquare size={18} /> Görevler
        </NavLink>
        <NavLink to="/butce" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Wallet size={18} /> Bütçe
        </NavLink>
        <NavLink to="/ekip" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Users size={18} /> Ekip
        </NavLink>
        <NavLink to="/milestoneler" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Flag size={18} /> Kilometre Taşları
        </NavLink>
      </nav>

      <div style={{ padding: '16px', borderTop: '1px solid var(--border)' }}>
        <div style={{ background: 'var(--accent-light)', borderRadius: 10, padding: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)', marginBottom: 4 }}>☕ Kafe Açma Projesi</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Beşiktaş Şube - %65 tamamlandı</div>
          <div className="progress-bar" style={{ marginTop: 8 }}>
            <div className="progress-fill" style={{ width: '65%' }} />
          </div>
        </div>
      </div>
    </aside>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/projeler" element={<Projeler />} />
            <Route path="/projeler/:id" element={<ProjeDetay />} />
            <Route path="/gorevler" element={<Gorevler />} />
            <Route path="/butce" element={<Butce />} />
            <Route path="/ekip" element={<Ekip />} />
            <Route path="/milestoneler" element={<Milestoneler />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
