import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Zap, BarChart3, FileText, Bell, Settings, Menu, User, LogOut, Search, ChevronDown } from 'lucide-react';
import Sidebar from '../Pages/DashboardPage/Dashboard-components/Sidebar';
import HeaderDashboard from '../Pages/DashboardPage/Dashboard-components/main_component/HeaderDashboard';

export default function Shell() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', path: '/Dashboard', icon: BarChart3 },
    { name: 'Reports', path: '/Reports', icon: FileText }
  ];

  const isActive = (path) => location.pathname === path;

  return (
  <div className="min-h-screen bg-slate-950 text-white flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <HeaderDashboard />

        {/* Page Content */}
        <main className="flex-1 overflow-hidden">
          <Outlet />
        </main>
      </main>
    </div>
  );
}