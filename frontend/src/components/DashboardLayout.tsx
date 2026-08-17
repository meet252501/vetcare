import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { PawPrint, LogOut, LayoutDashboard, Users, Calendar, Stethoscope, Package, Menu, X, Bell } from 'lucide-react';
import { AIWidget } from './AIWidget';
import { MobileTabBar } from './MobileTabBar';
import './DashboardLayout.css';

export const DashboardLayout: React.FC<{ role?: 'user' | 'admin' | 'doctor' }> = ({ role = 'user' }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const userLinks = [
    { to: '/app', icon: LayoutDashboard, label: 'Overview' },
    { to: '/app/pets', icon: PawPrint, label: 'My Pets' },
    { to: '/app/intake', icon: Stethoscope, label: 'Symptom Intake' },
    { to: '/app/appointments', icon: Calendar, label: 'Appointments' },
  ];

  const adminLinks = [
    { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/doctors', icon: Users, label: 'Manage Doctors' },
    { to: '/admin/inventory', icon: Package, label: 'Inventory' },
  ];

  const doctorLinks = [
    { to: '/doctor', icon: LayoutDashboard, label: 'Provider Dashboard' },
  ];

  const links = role === 'admin' ? adminLinks : role === 'doctor' ? doctorLinks : userLinks;

  return (
    <div className="dashboard-layout">
      {/* Mobile Header (Hidden for User role, which uses BottomTabBar) */}
      {role !== 'user' && (
        <div className="dashboard-mobile-header">
          <div className="dashboard-logo" onClick={() => navigate('/')}>
            <div className="logo-paw"><PawPrint size={20} strokeWidth={2} /></div>
            <span>VetCare {role === 'admin' ? 'Admin' : 'Provider'}</span>
          </div>
          <button className="mobile-menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      )}

      {/* Sidebar (Hidden on mobile for users) */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''} ${role === 'user' ? 'user-sidebar' : ''}`}>
        <div className="sidebar-header">
          <div className="dashboard-logo" onClick={() => navigate('/')}>
            <div className="logo-paw"><PawPrint size={24} strokeWidth={2.5} /></div>
            <span>VetCare {role === 'admin' ? 'Admin' : role === 'doctor' ? 'Provider' : ''}</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {links.map((link) => (
            <NavLink 
              key={link.to} 
              to={link.to}
              end={link.to === '/app' || link.to === '/admin'}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              <link.icon size={20} strokeWidth={1.8} />
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-link logout-btn" onClick={() => navigate('/')}>
            <LogOut size={20} strokeWidth={1.8} />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <h2>{role === 'admin' ? 'Clinic Administration' : role === 'doctor' ? 'Provider Dashboard' : 'Pet Parent Portal'}</h2>
          <div className="topbar-actions">
            <button className="icon-button"><Bell size={20} strokeWidth={1.8} /></button>
            <div className="user-avatar">
              <img src={role === 'admin' ? "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=100&q=80" : role === 'doctor' ? "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=100&q=80" : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"} alt="User" />
            </div>
          </div>
        </header>
        <div className={`dashboard-content ${role === 'user' ? 'pb-40 md:pb-10' : ''}`}>
          <Outlet />
        </div>
      </main>
      
      {role === 'user' && <MobileTabBar />}
      <AIWidget />

      {/* Overlay */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}
    </div>
  );
};
