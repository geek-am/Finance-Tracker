import { NavLink, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { 
  IoGridOutline, IoSwapHorizontalOutline, IoAddCircleOutline,
  IoWalletOutline, IoStatsChartOutline, IoMenuOutline, IoCloseOutline
} from 'react-icons/io5';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: IoGridOutline },
  { path: '/transactions', label: 'Transactions', icon: IoSwapHorizontalOutline },
  { path: '/transactions/new', label: 'Add Transaction', icon: IoAddCircleOutline },
  { path: '/budget', label: 'Budget', icon: IoWalletOutline },
  { path: '/analytics', label: 'Analytics', icon: IoStatsChartOutline },
];

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="app-layout">
      {/* Mobile Header */}
      <div className="mobile-header">
        <button className="mobile-menu-btn" onClick={() => setSidebarOpen(true)}>
          <IoMenuOutline />
        </button>
        <div className="sidebar-logo-icon" style={{ width: 32, height: 32, fontSize: 16 }}>₹</div>
        <span style={{ fontWeight: 700, fontSize: 16, color: 'var(--accent)' }}>FinTrack</span>
      </div>

      {/* Sidebar Overlay */}
      <div 
        className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`} 
        onClick={() => setSidebarOpen(false)} 
      />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">₹</div>
          <div>
            <h1>FinTrack</h1>
            <span>Personal Finance</span>
          </div>
          <button 
            className="mobile-menu-btn" 
            onClick={() => setSidebarOpen(false)}
            style={{ marginLeft: 'auto', display: sidebarOpen ? 'flex' : 'none' }}
          >
            <IoCloseOutline />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/transactions'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              <span className="nav-link-icon"><item.icon /></span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-avatar">U</div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">User</div>
              <div className="sidebar-user-email">user@fintrack.app</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;
