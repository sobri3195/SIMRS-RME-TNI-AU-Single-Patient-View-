import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navigation = [
    { name: 'Dashboard', path: '/dashboard', roles: ['all'] },
    { name: 'Pendaftaran', path: '/pendaftaran', roles: ['pendaftaran', 'admin'] },
    { name: 'Rawat Jalan', path: '/rawat-jalan', roles: ['dokter', 'perawat', 'admin'] },
    { name: 'IGD', path: '/igd', roles: ['dokter', 'perawat', 'admin'] },
    { name: 'Rawat Inap', path: '/rawat-inap', roles: ['dokter', 'perawat', 'admin'] },
    { name: 'Farmasi', path: '/farmasi', roles: ['apoteker', 'admin'] },
    { name: 'Lab', path: '/lab', roles: ['laboran', 'admin'] },
    { name: 'Radiologi', path: '/radiologi', roles: ['radiologi', 'admin'] },
    { name: 'Billing', path: '/billing', roles: ['kasir', 'admin'] },
    { name: 'Klaim', path: '/klaim', roles: ['kasir', 'admin'] },
    { name: 'Rujukan', path: '/rujukan', roles: ['dokter', 'admin'] },
    { name: 'Mutu', path: '/mutu', roles: ['manajer-mutu', 'admin'] },
    { name: 'Admin', path: '/admin', roles: ['admin'] },
  ];

  const filteredNavigation = navigation.filter((item) => {
    if (item.roles.includes('all')) return true;
    if (!user) return false;
    return item.roles.includes(user.role);
  });

  return (
    <div className="layout">
      <header className="layout-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="header-title">SIMRS+RME TNI AU</h1>
            <span className="header-subtitle">Single Patient View</span>
          </div>
          <div className="header-right">
            {user && (
              <>
                <div className="user-info">
                  <span className="user-name">{user.name}</span>
                  <span className="user-role">{user.role}</span>
                </div>
                <button onClick={handleLogout} className="btn btn-sm btn-secondary">
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="layout-container">
        <aside className="layout-sidebar">
          <nav className="sidebar-nav">
            {filteredNavigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="layout-main">{children}</main>
      </div>
    </div>
  );
}
