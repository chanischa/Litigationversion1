
import React from 'react';
import { NavLink } from 'react-router-dom';
import { ICONS } from '../constants';

const BottomNav: React.FC = () => {
  const items = [
    { to: "/", icon: ICONS.Home, label: "หน้าแรก" },
    { to: "/duty", icon: ICONS.Calendar, label: "ตารางปฏิบัติงาน" },
    { to: "/training", icon: ICONS.Training, label: "อบรม" },
    { to: "/cases", icon: ICONS.Knowledge, label: "คลังคดี" },
    { to: "/profile", icon: ICONS.Profile, label: "โปรไฟล์" },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 pb-safe-area shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-50">
      <div className="flex justify-around items-center h-20">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `
              flex flex-col items-center justify-center flex-1 h-full transition-all duration-200
              ${isActive ? 'text-sky-700 font-bold scale-110' : 'text-slate-400'}
            `}
          >
            <div className="mb-1">{item.icon}</div>
            <span className="text-[11px] whitespace-nowrap">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
