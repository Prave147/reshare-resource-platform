import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import Topbar from '../components/common/Topbar';
import ToastContainer from '../components/common/Toast';
import { Menu } from 'lucide-react';

export const AppLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden relative flex flex-col">
      {/* Responsive Fixed/Sticky App Sidebar */}
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main App Content Layout Area */}
      <div className="flex-1 flex flex-col min-w-0 w-full lg:ml-64 lg:w-[calc(100%-16rem)] transition-all duration-200">
        {/* Topbar Header with Mobile Navigation Toggle */}
        <div className="sticky top-0 z-30 flex items-center bg-white border-b border-slate-200/80 shadow-xs">
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-3.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border-r border-slate-200 flex-shrink-0 transition-colors"
            title="Open Menu"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex-1 min-w-0">
            <Topbar />
          </div>
        </div>

        {/* Page Inner Container Shell */}
        <main className="flex-1 main-content-inner">
          <Outlet />
        </main>
      </div>

      <ToastContainer />
    </div>
  );
};

export default AppLayout;
