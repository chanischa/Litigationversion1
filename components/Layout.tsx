
import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { ICONS } from '../constants';
import { UserRole } from '../types';
import BottomNav from './BottomNav';
import { ChevronLeft } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  userRole: UserRole;
  userName: string;
}

const Layout: React.FC<LayoutProps> = ({ children, userRole, userName }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'หน้าแรก';
    if (path === '/duty') return 'ตารางปฏิบัติงาน';
    if (path === '/training') return 'การอบรม';
    if (path === '/cases') return 'คลังคดี';
    if (path === '/profile') return 'โปรไฟล์';
    if (path === '/support') return 'ช่วยเหลือ';
    if (path === '/leave') return 'แจ้งขอลา';
    if (path === '/my-cases') return 'คดีที่ได้ทำ';
    if (path === '/add-case') return 'เพิ่มคดี';
    if (path === '/available-training') return 'อบรมที่เปิดอยู่';
    if (path === '/training-history') return 'ประวัติอบรม';
    if (path === '/activities') return 'กิจกรรม';
    if (path === '/admin-articles') return 'จัดการบทความ';
    if (path === '/admin') return 'ผู้ดูแลระบบ';
    if (path.startsWith('/case-summary/')) return 'สรุปผลคดี';
    if (path === '/resign') return 'แจ้งลาออก';
    return 'ผู้พิพากษาสมทบ';
  };

  const showBackButton = location.pathname !== '/';

  return (
    <div className="min-h-screen flex flex-col bg-white select-none overflow-x-hidden font-['Sarabun']">
      {/* Universal Top Bar */}
      <header className="bg-white border-b border-slate-100 px-4 py-4 flex items-center justify-between sticky top-0 z-40 h-16">
        <div className="flex items-center gap-3">
          {showBackButton ? (
            <button onClick={() => navigate(-1)} className="p-1 text-slate-700 hover:bg-slate-100 rounded-full transition-colors">
              <ChevronLeft size={28} />
            </button>
          ) : (
            <div className="w-8 h-8 flex items-center justify-center shrink-0">
              {ICONS.Logo}
            </div>
          )}
          <h1 className="text-xl font-black text-slate-800 tracking-tight">{getPageTitle()}</h1>
        </div>
        
        <div className="flex items-center gap-1">
          <button 
            onClick={() => setSidebarOpen(true)} 
            className="p-2 text-slate-400 md:hidden"
          >
            <div className="scale-90">{ICONS.Menu}</div>
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className={`
          fixed inset-0 z-50 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:relative md:translate-x-0 transition-transform duration-300 ease-in-out
          bg-[#1a41a8] text-white w-72 flex flex-col shadow-xl
        `}>
          <div className="p-8 flex flex-col items-center justify-center border-b border-white/10">
            <button onClick={() => setSidebarOpen(false)} className="md:hidden self-end mb-4 text-white/50">
              {ICONS.Close}
            </button>
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-lg p-2">
              {ICONS.Logo}
            </div>
            <h2 className="text-lg font-black text-center leading-tight mb-1">{userName}</h2>
            <span className="text-xs bg-white/20 px-3 py-1 rounded-full font-bold uppercase tracking-widest text-blue-100">
              {userRole === UserRole.ADMIN ? 'Admin' : 'ผู้พิพากษาสมทบ'}
            </span>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {[
              { to: "/", icon: ICONS.Home, label: "หน้าแรก" },
              { to: "/duty", icon: ICONS.Calendar, label: "ตารางปฏิบัติงาน" },
              { to: "/training", icon: ICONS.Training, label: "การอบรม" },
              { to: "/cases", icon: ICONS.Knowledge, label: "คลังคดี" },
              { to: "/profile", icon: ICONS.Profile, label: "โปรไฟล์" },
              { to: "/support", icon: ICONS.Chat, label: "ช่วยเหลือ" },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) => `
                  flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-200
                  ${isActive ? 'bg-white text-[#1a41a8] shadow-lg font-black' : 'hover:bg-white/10 text-blue-50'}
                `}
              >
                <div className="scale-90">{item.icon}</div>
                <span className="text-base">{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="p-6 border-t border-white/10">
            <button 
              onClick={() => window.location.reload()}
              className="flex items-center gap-4 w-full px-5 py-4 text-blue-100 hover:bg-red-500/20 rounded-2xl transition-colors font-bold"
            >
              <div className="scale-90">{ICONS.Logout}</div>
              <span className="text-base">ออกจากระบบ</span>
            </button>
          </div>
        </aside>

        {/* Mobile Backdrop */}
        {isSidebarOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 md:hidden" onClick={() => setSidebarOpen(false)}></div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-28 md:pb-8 bg-white">
          <div className="max-w-4xl mx-auto h-full">
            {children}
          </div>
        </main>
      </div>

      <BottomNav />
    </div>
  );
};

export default Layout;
