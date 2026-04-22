import React, { useState, useRef, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Bell, ChevronDown, LayoutDashboard, FileText, LogOut, User, Settings } from 'lucide-react';
import nsdlLogo from '../assets/nsdl_logo.png';

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [userMenuOpen, setUserMenuOpen] = useState(true);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Get logged-in user info
  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
  const displayName = storedUser.username || 'Stebin Ben';
  const userRole = storedUser.role || 'Admin';

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login', { replace: true });
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <img src={nsdlLogo} alt="NSDL Payments Bank" style={{ height: '32px', width: 'auto' }} />
        </div>
        
        <nav className="sidebar-nav">
          <Link
            to="/dashboard"
            className={`nav-item ${location.pathname === '/dashboard' ? 'active' : ''}`}
          >
            <LayoutDashboard />
            Dashboard
          </Link>
          
          <div className="nav-section-title">Widgets</div>
          
          <div 
            className={`nav-item ${location.pathname.includes('/users') ? 'active' : ''}`}
            onClick={() => setUserMenuOpen(!userMenuOpen)}
          >
            {/* Group icon similar to the one in figma */}
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '12px'}}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            Bank User Management
            <ChevronDown style={{ marginLeft: 'auto', width: '16px', height: '16px', transform: userMenuOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
          </div>
          
          {userMenuOpen && (
            <div className="nav-submenu">
              <Link
                to="/users/requests"
                className={`nav-subitem ${location.pathname.includes('/users/requests') ? 'active' : ''}`}
              >
                User Request
              </Link>
              <Link
                to="/users/list"
                className={`nav-subitem ${location.pathname === '/users/list' ? 'active' : ''}`}
              >
                User List Report
              </Link>
            </div>
          )}

          <Link
            to="/audit"
            className={`nav-item ${location.pathname === '/audit' ? 'active' : ''}`}
          >
            <FileText />
            Audit Trail
          </Link>

          <Link
            to="/reports"
            className={`nav-item ${location.pathname.includes('/reports') ? 'active' : ''}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '12px'}}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            Reports
            <ChevronDown style={{ marginLeft: 'auto', width: '16px', height: '16px' }} />
          </Link>

          <Link
            to="/wallet"
            className={`nav-item ${location.pathname === '/wallet' ? 'active' : ''}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '12px'}}><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path></svg>
            Wallet Adjustment
          </Link>
        </nav>


      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="top-header">
          <div className="header-left">
            <Menu className="hamburger" />
          </div>
          <div className="header-right">
            <div className="notification-icon">
              <Bell size={24} />
              <span className="notification-badge">9</span>
            </div>

            {/* Profile Dropdown */}
            <div className="user-profile-dropdown" ref={dropdownRef}>
              <button
                className="user-profile"
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                id="user-profile-button"
                aria-expanded={profileDropdownOpen}
              >
                <img 
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Stebin&baseColor=f5d0c5&clothingColor=3d5a80`}
                  alt={displayName}
                  className="user-avatar" 
                  style={{ backgroundColor: '#F3E8FF' }}
                />
                <span className="user-name">
                  {displayName} <ChevronDown size={16} color="#6B7280" style={{ transform: profileDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </span>
              </button>

              {profileDropdownOpen && (
                <div className="profile-dropdown-menu">
                  <div className="profile-dropdown-header">
                    <span className="profile-dropdown-username">{displayName}</span>
                    <span className="profile-dropdown-role">{userRole}</span>
                  </div>
                  <div className="profile-dropdown-divider" />
                  <button className="profile-dropdown-item" onClick={() => setProfileDropdownOpen(false)}>
                    <User size={16} />
                    My Profile
                  </button>
                  <button className="profile-dropdown-item" onClick={() => setProfileDropdownOpen(false)}>
                    <Settings size={16} />
                    Settings
                  </button>
                  <div className="profile-dropdown-divider" />
                  <button className="profile-dropdown-item logout" onClick={handleLogout} id="logout-button">
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>
        <div className="content-area">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
