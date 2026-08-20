import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import Topbar from '../components/common/Topbar';
import ToastContainer from '../components/common/Toast';
import { Menu } from 'lucide-react';

export const AppLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900 overflow-x-hidden">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar with Mobile Drawer Trigger */}
        <div className="flex items-center">
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-3 text-slate-600 hover:text-slate-900 bg-white border-b border-r border-slate-200"
            title="Open Navigation Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <Topbar />
          </div>
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      <ToastContainer />
    </div>
  );
};

export default AppLayout;
