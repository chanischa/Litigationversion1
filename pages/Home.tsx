
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';
import { UserProfile } from '../types';
import { 
  BookOpenText, 
  CalendarDays, 
  ChevronRight, 
  Newspaper, 
  Star, 
  Calendar, 
  GraduationCap, 
  MessageCircle,
  User,
  TrendingUp
} from 'lucide-react';

interface HomeProps {
  user: UserProfile;
}

const Home: React.FC<HomeProps> = ({ user }) => {
  const navigate = useNavigate();
  const progressPercent = Math.min(100, (user.trainingHoursCompleted / user.trainingHoursRequired) * 100);

  const academicArticles = [
    { id: 'a1', title: 'แนวทางการเจรจาไกล่เกลี่ยในคดีแรงงาน 2567', date: '10 มี.ค. 67', author: 'วิชาการศาล' },
    { id: 'a2', title: 'สรุปประเด็นข้อกฎหมายทรัพย์สินทางปัญญาล่าสุด', date: '08 มี.ค. 67', author: 'แอดมินระบบ' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Quick Access Grid - Now with 3 small cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Work Schedule Card */}
        <div onClick={() => navigate('/duty')} className="bg-slate-50 rounded-[2rem] p-5 flex items-center justify-between group cursor-pointer active:scale-[0.98] transition-all border border-slate-100/50">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-white text-blue-600 rounded-2xl flex items-center justify-center shadow-sm shrink-0">
              <CalendarDays size={22} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest leading-none mb-1">ปฏิบัติงานถัดไป</p>
              <h3 className="text-base font-black text-slate-800 truncate">12 พฤษภาคม</h3>
              <p className="text-slate-400 font-bold text-[10px] truncate">09:00 - ห้อง 402</p>
            </div>
          </div>
          <ChevronRight className="text-slate-300 group-hover:translate-x-1 transition-transform shrink-0" size={18} />
        </div>

        {/* Training Appt Card */}
        <div onClick={() => navigate('/training')} className="bg-slate-50 rounded-[2rem] p-5 flex items-center justify-between group cursor-pointer active:scale-[0.98] transition-all border border-slate-100/50">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-white text-amber-500 rounded-2xl flex items-center justify-center shadow-sm shrink-0">
              <Star size={22} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest leading-none mb-1">นัดหมายอบรม</p>
              <h3 className="text-base font-black text-slate-800 truncate">จริยธรรมผู้พิพากษา</h3>
              <p className="text-slate-400 font-bold text-[10px] truncate">วันนี้ • 09:00 น.</p>
            </div>
          </div>
          <ChevronRight className="text-slate-300 group-hover:translate-x-1 transition-transform shrink-0" size={18} />
        </div>

        {/* Training Progress Card - New small card */}
        <div onClick={() => navigate('/training')} className="bg-slate-50 rounded-[2rem] p-5 flex items-center justify-between group cursor-pointer active:scale-[0.98] transition-all border border-slate-100/50">
          <div className="flex items-center gap-4 flex-1">
            <div className="w-11 h-11 bg-[#1a41a8] text-white rounded-2xl flex items-center justify-center shadow-sm shrink-0">
              <TrendingUp size={22} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-end mb-1">
                <p className="text-[10px] font-black text-blue-800 uppercase tracking-widest leading-none">ความคืบหน้าอบรม</p>
                <span className="text-xs font-black text-[#1a41a8]">{Math.round(progressPercent)}%</span>
              </div>
              <div className="h-1.5 bg-blue-100 rounded-full overflow-hidden w-full">
                <div className="h-full bg-[#1a41a8] rounded-full" style={{ width: `${progressPercent}%` }}></div>
              </div>
              <p className="text-slate-400 font-bold text-[9px] mt-1 uppercase tracking-tighter">สะสม {user.trainingHoursCompleted}/{user.trainingHoursRequired} ชม.</p>
            </div>
          </div>
          <ChevronRight className="text-slate-300 group-hover:translate-x-1 transition-transform shrink-0 ml-2" size={18} />
        </div>
      </section>

      {/* Menu Grid */}
      <section className="space-y-4">
        <h2 className="text-xl font-black text-slate-800 px-1">เมนูหลัก</h2>
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {[
            { label: 'ตารางปฏิบัติงาน', path: '/duty', icon: <Calendar size={28} />, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { label: 'อบรม', path: '/training', icon: <GraduationCap size={28} />, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'กิจกรรม', path: '/activities', icon: <CalendarDays size={28} />, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'คลังคดี', path: '/cases', icon: <BookOpenText size={28} />, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'ช่วยเหลือ', path: '/support', icon: <MessageCircle size={28} />, color: 'text-teal-600', bg: 'bg-teal-50' },
            { label: 'โปรไฟล์', path: '/profile', icon: <User size={28} />, color: 'text-slate-600', bg: 'bg-slate-100' },
          ].map((item, idx) => (
            <button key={idx} onClick={() => navigate(item.path)} className="flex flex-col items-center gap-2 p-2 active:scale-90 transition-all group">
              <div className={`w-14 h-14 md:w-16 md:h-16 ${item.bg} ${item.color} rounded-[1.5rem] flex items-center justify-center shadow-sm border border-white group-hover:shadow-md transition-shadow`}>
                {item.icon}
              </div>
              <span className="font-bold text-slate-700 text-[11px] md:text-xs text-center leading-tight">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Articles Section */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-xl font-black text-slate-800">บทความล่าสุด</h2>
          <button onClick={() => navigate('/cases', { state: { initialMode: 'ARTICLES' } })} className="text-blue-600 font-bold text-xs hover:underline">ดูทั้งหมด</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {academicArticles.map((article) => (
            <div key={article.id} onClick={() => navigate('/cases', { state: { initialMode: 'ARTICLES' } })} className="bg-white rounded-2xl p-4 border border-slate-100 flex items-center gap-4 cursor-pointer hover:bg-slate-50 hover:border-blue-100 transition-all shadow-sm">
              <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shrink-0"><Newspaper size={20} /></div>
              <div className="flex-1 min-w-0"><h3 className="text-sm font-black text-slate-800 truncate">{article.title}</h3><p className="text-[10px] text-slate-400 font-bold">{article.date} • {article.author}</p></div>
              <ChevronRight className="text-slate-300" size={16} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
