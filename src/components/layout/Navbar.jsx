import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Avatar } from '../common/Avatar';
import { Dropdown } from '../common/Dropdown';
import {
  FiMenu,
  FiBell,
  FiSearch,
  FiUser,
  FiSettings,
  FiLogOut,
  FiCheckCircle,
} from 'react-icons/fi';

export const Navbar = ({ onMobileMenuOpen }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [hasUnread, setHasUnread] = useState(true);

  const notifications = [
    { title: 'New user registered', time: '5 mins ago', read: false },
    { title: 'System update completed', time: '1 hour ago', read: false },
    { title: 'Monthly revenue report generated', time: '3 hours ago', read: true },
  ];

  const profileMenuItems = [
    { label: 'My Profile', icon: FiUser, onClick: () => navigate('/profile') },
    { label: 'Account Settings', icon: FiSettings, onClick: () => navigate('/settings') },
    { divider: true },
    { label: 'Log Out', icon: FiLogOut, danger: true, onClick: logout },
  ];

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 transition-colors">
      <div className="h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Left Side: Mobile Toggle & Quick Search */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMobileMenuOpen}
            className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 border border-slate-200 lg:hidden transition-colors"
            aria-label="Open navigation menu"
          >
            <FiMenu className="h-5 w-5" />
          </button>

          {/* Quick Header Search Bar */}
          <div className="relative hidden md:block w-64">
            <FiSearch className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search API, users, products..."
              className="w-full text-xs rounded-lg border border-slate-300 bg-white text-slate-900 font-medium placeholder-slate-400 pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-900 transition-colors"
            />
          </div>
        </div>

        {/* Right Side: Notifications & User Profile */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          {/* Notifications Dropdown */}
          <Dropdown
            align="right"
            trigger={
              <button
                className="relative p-2 rounded-lg text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors"
                aria-label="Notifications"
              >
                <FiBell className="h-5 w-5 text-slate-700" />
                {hasUnread && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-slate-900 ring-2 ring-white" />
                )}
              </button>
            }
            className="w-72 p-2 border border-slate-300"
            items={[]}
          >
            {/* Custom Notification Content */}
            <div className="px-3 py-2 border-b border-slate-200 flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-900">Notifications</span>
              <button
                onClick={() => setHasUnread(false)}
                className="text-[10px] text-slate-700 font-bold hover:underline flex items-center gap-1"
              >
                <FiCheckCircle className="h-3 w-3 text-slate-900" /> Mark read
              </button>
            </div>
            <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto">
              {notifications.map((n, i) => (
                <div key={i} className="p-3 text-xs hover:bg-slate-50 transition-colors">
                  <p className="font-bold text-slate-900">{n.title}</p>
                  <p className="text-[10px] text-slate-500 font-medium mt-1">{n.time}</p>
                </div>
              ))}
            </div>
          </Dropdown>

          <div className="h-6 w-px bg-slate-200 hidden sm:block" />

          {/* User Profile Dropdown */}
          <Dropdown
            align="right"
            trigger={
              <button className="flex items-center gap-3 p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
                <Avatar src={user?.avatar} name={user?.name || 'Aarav Sharma'} size="md" />
                <div className="hidden sm:flex flex-col text-left">
                  <span className="text-xs font-extrabold text-slate-900 leading-tight">
                    {user?.name || 'Aarav Sharma'}
                  </span>
                  <span className="text-[10px] text-slate-500 font-bold leading-tight">
                    {user?.role || 'Admin'}
                  </span>
                </div>
              </button>
            }
            items={profileMenuItems}
          />
        </div>
      </div>
    </header>
  );
};
