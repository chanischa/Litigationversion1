
import React from 'react';
import { ICONS } from '../constants';
import { Phone, Mail, Clock } from 'lucide-react';

const Support: React.FC = () => {
  return (
    <div className="space-y-6">
      <section className="space-y-4">
        <button className="w-full bg-[#22c55e] hover:bg-[#1eb054] text-white py-8 rounded-[2rem] font-black text-xl flex flex-col items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition-all">
          <div className="bg-white/20 p-3 rounded-2xl mb-1">
            <div className="scale-110">{ICONS.Chat}</div>
          </div>
          <span className="leading-tight">เข้าร่วม LINE กลุ่มผู้พิพากษา</span>
        </button>
        
        <div className="w-full bg-slate-50 border border-slate-100 rounded-3xl p-10 flex flex-col items-center justify-center text-center">
          <h3 className="text-2xl font-black text-slate-800">เจ้าหน้าที่ฝ่ายวิชาการ</h3>
          <p className="text-slate-500 font-bold">พร้อมให้บริการตอบคำถามทุกวันทำการ</p>
        </div>
      </section>

      <section className="space-y-3">
        {[
          { icon: <Phone size={24} />, label: '02-123-4567', sub: 'เบอร์ติดต่อสำนักงาน' },
          { icon: <Mail size={24} />, label: 'support@court.go.th', sub: 'อีเมลฝ่ายเทคนิค' },
          { icon: <Clock size={24} />, label: '08:30 - 16:30', sub: 'เวลาทำการ (จันทร์ - ศุกร์)' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-5 p-5 bg-white border border-slate-100 rounded-2xl shadow-sm">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0 shadow-sm">
              {item.icon}
            </div>
            <div>
              <p className="text-lg font-black text-slate-800 leading-none mb-1">{item.label}</p>
              <p className="text-slate-400 font-bold text-xs">{item.sub}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Support;
