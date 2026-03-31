import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, CheckSquare, LayoutDashboard, Monitor } from 'lucide-react';
import './Sidebar.css';

const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Tutor Psico</h2>
        <p>Unidad 1 y 2 - MVP</p>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')} end>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        
        <NavLink to="/teoria" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
          <BookOpen size={20} />
          <span>Modo Teoría</span>
        </NavLink>

        <NavLink to="/practica" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
          <CheckSquare size={20} />
          <span>Resolver TPs</span>
        </NavLink>

        <NavLink to="/software" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
          <Monitor size={20} />
          <span>Guías Software</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <small>v0.1.0 - Básica</small>
      </div>
    </aside>
  );
};

export default Sidebar;
