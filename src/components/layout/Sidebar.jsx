import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { HexaVisionLogo } from '../common/Logo';
import {
  FiGrid,
  FiUsers,
  FiBox,
  FiBarChart2,
  FiFileText,
  FiUser,
  FiSettings,
  FiLogOut,
  FiChevronLeft,
  FiChevronRight,
  FiShield,
} from 'react-icons/fi';

const NAV_ITEMS = [
  { name: 'Dashboard', path: '/dashboard', icon: FiGrid },
  { name: 'Users', path: '/users', icon: FiUsers },
  { name: 'Products', path: '/products', icon: FiBox },
  { name: 'Analytics', path: '/analytics', icon: FiBarChart2 },
  { name: 'Reports', path: '/reports', icon: FiFileText },
  { name: 'Profile', path: '/profile', icon: FiUser },
  { name: 'Settings', path: '/settings', icon: FiSettings },
];

export const Sidebar = ({ isCollapsed, onToggle, isMobileOpen, onMobileClose }) => {
  const location = useLocation();
  const { user, logout } = useAuth();

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen bg-white text-slate-900 border-r border-slate-200 transition-all duration-300 flex flex-col justify-between ${
          isCollapsed ? 'w-20' : 'w-64'
        } ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Brand Header */}
        <div>
          <div className={`h-16 flex items-center border-b border-slate-200 ${isCollapsed ? 'px-2.5 justify-between' : 'px-4 justify-between'}`}>
            <NavLink to="/dashboard" className="flex items-center gap-2.5 overflow-hidden min-w-0">
              <HexaVisionLogo size="md" showText={!isCollapsed} />
            </NavLink>

            <button
              onClick={onToggle}
              className="hidden lg:flex p-1 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors shrink-0"
              aria-label="Toggle sidebar width"
              title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            >
              {isCollapsed ? <FiChevronRight className="h-3.5 w-3.5" /> : <FiChevronLeft className="h-3.5 w-3.5" />}
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-2.5 space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onMobileClose}
                  className={`flex items-center gap-3 py-2.5 rounded-lg text-sm font-bold transition-colors ${
                    isCollapsed ? 'justify-center px-0' : 'px-3'
                  } ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                  title={isCollapsed ? item.name : undefined}
                >
                  <Icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-white' : 'text-slate-600'}`} />
                  {!isCollapsed && <span className="truncate">{item.name}</span>}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* User Info & Logout Footer */}
        <div className="p-2.5 border-t border-slate-200">
          {!isCollapsed && user && (
            <div className="mb-2.5 px-3 py-2 bg-slate-50 rounded-lg flex items-center gap-2.5 border border-slate-200">
              <div className="p-1.5 bg-slate-900 text-white rounded-md shrink-0">
                <FiShield className="h-4 w-4" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-slate-900 truncate">{user.name}</span>
                <span className="text-[10px] text-slate-500 font-semibold truncate">{user.role || 'Admin'}</span>
              </div>
            </div>
          )}
          <button
            onClick={logout}
            className={`w-full flex items-center gap-3 py-2.5 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-100 hover:text-slate-900 border border-slate-200 transition-colors ${
              isCollapsed ? 'justify-center px-0' : 'px-3'
            }`}
            title={isCollapsed ? 'Logout' : undefined}
          >
            <FiLogOut className="h-5 w-5 shrink-0 text-slate-600" />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
};
