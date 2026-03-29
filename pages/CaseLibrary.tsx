
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Search, 
  Plus, 
  Briefcase, 
  User as UserIcon, 
  Scale, 
  Heart, 
  FileText, 
  ChevronRight,
  ChevronDown,
  Building2,
  Globe,
  BookOpenText,
  Clock
} from 'lucide-react';
import { UserProfile, CourtType, UserRole } from '../types';

type ViewState = 'MAIN' | 'LIST' | 'SHARE';
type LibraryMode = 'CASES' | 'ARTICLES';

interface CaseLibraryProps {
  user: UserProfile;
}

const CaseLibrary: React.FC<CaseLibraryProps> = ({ user }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [view, setView] = useState<ViewState>('MAIN');
  const [mode, setMode] = useState<LibraryMode>('CASES');
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  useEffect(() => {
    if (location.state && (location.state as any).initialMode) {
      setMode((location.state as any).initialMode);
    }
  }, [location.state]);

  const categoryConfigs: Record<string, { icon: React.ReactNode, color: string, label: string, courtName: string }> = {
    'ศาลแรงงาน': { icon: <Briefcase size={32} />, color: 'bg-emerald-500', label: 'แรงงาน', courtName: 'ศาลแรงงาน' },
    'ศาลเยาวชน': { icon: <UserIcon size={32} />, color: 'bg-blue-600', label: 'เยาวชน', courtName: 'ศาลเยาวชน' },
    'ศาลทรัพย์สินทางปัญญา': { icon: <Globe size={32} />, color: 'bg-indigo-600', label: 'ทรัพย์สินฯ', courtName: 'ศาลทรัพย์สินฯ' },
    'อื่นๆ': { icon: <FileText size={32} />, color: 'bg-slate-600', label: 'อื่นๆ', courtName: 'ศาลอื่นๆ' },
  };

  const categoriesToDisplay = Object.keys(categoryConfigs).filter(catKey => {
    if (user.role === UserRole.ADMIN) return true;
    if (user.courtType === CourtType.LABOUR_COURT && catKey === 'ศาลแรงงาน') return true;
    if (user.courtType === CourtType.JUVENILE_COURT && catKey === 'ศาลเยาวชน') return true;
    if (user.courtType === CourtType.IP_COURT && catKey === 'ศาลทรัพย์สินทางปัญญา') return true;
    return false;
  });

  const recentCases = [
    { id: 'r1', cat: 'แรงงาน', court: 'ศาลแรงงาน', title: 'คดีเลิกจ้างไม่เป็นธรรม', issue: 'การพิสูจน์เหตุผลการเลิกจ้าง', icon: <Scale size={24} />, color: 'bg-[#4f46e5]', borderColor: 'border-blue-100' },
    { id: 'r2', cat: 'ครอบครัว', court: 'ศาลเยาวชนฯ', title: 'คดีหย่า - การแบ่งทรัพย์สิน', issue: 'การประเมินมูลค่าทรัพย์สิน', icon: <Heart size={24} />, color: 'bg-[#f43f5e]', borderColor: 'border-pink-100' }
  ].filter(c => {
    if (user.role === UserRole.ADMIN) return true;
    if (user.courtType === CourtType.LABOUR_COURT && c.court.includes('แรงงาน')) return true;
    if (user.courtType === CourtType.JUVENILE_COURT && c.court.includes('เยาวชน')) return true;
    if (user.courtType === CourtType.IP_COURT && c.court.includes('ทรัพย์สิน')) return true;
    return false;
  });

  const academicArticles = [
    { id: 'a1', title: 'แนวทางการเจรจาไกล่เกลี่ยในคดีแรงงาน 2567', category: 'วิชาการ', date: '10 มี.ค. 67', author: 'วิชาการศาล', readTime: '5 นาที' },
    { id: 'a2', title: 'สรุปประเด็นข้อกฎหมายทรัพย์สินทางปัญญาล่าสุด', category: 'กฎหมาย', date: '08 มี.ค. 67', author: 'แอดมินระบบ', readTime: '8 นาที' },
    { id: 'a3', title: 'จริยธรรมผู้พิพากษาสมทบและการวางตัว', category: 'จริยธรรม', date: '01 มี.ค. 67', author: 'กองวิชาการ', readTime: '12 นาที' },
  ];

  const renderMain = () => (
    <div className="space-y-8 animate-in fade-in duration-500 font-['Sarabun']">
      {/* Tab Switcher */}
      <div className="flex bg-slate-100 p-1.5 rounded-[1.5rem] border border-slate-200/50 shadow-inner">
        <button onClick={() => setMode('CASES')} className={`flex-1 py-3.5 rounded-2xl font-black text-sm flex items-center justify-center gap-2.5 transition-all ${mode === 'CASES' ? 'bg-white text-blue-700 shadow-md' : 'text-slate-500 hover:text-slate-600'}`}>
          <Scale size={20} /><span>คลังคดี</span>
        </button>
        <button onClick={() => setMode('ARTICLES')} className={`flex-1 py-3.5 rounded-2xl font-black text-sm flex items-center justify-center gap-2.5 transition-all ${mode === 'ARTICLES' ? 'bg-white text-blue-700 shadow-md' : 'text-slate-500 hover:text-slate-600'}`}>
          <BookOpenText size={20} /><span>บทความวิชาการ</span>
        </button>
      </div>

      {mode === 'CASES' ? (
        <>
          {/* Search Box */}
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="ค้นหาคดี..." 
              className="w-full bg-slate-50 border border-slate-100 p-4.5 pl-12 rounded-2xl text-slate-700 font-bold outline-none focus:bg-white focus:ring-4 focus:ring-blue-50 focus:border-blue-200 transition-all shadow-sm" 
            />
          </div>

          {/* Category Grid */}
          <div className="space-y-4">
            <h2 className="text-lg font-black text-slate-800 px-1">หมวดหมู่คดี (เฉพาะศาลของท่าน)</h2>
            <div className={`grid ${categoriesToDisplay.length === 1 ? 'grid-cols-1 place-items-center' : 'grid-cols-2'} gap-4`}>
              {categoriesToDisplay.map((catKey) => {
                const config = categoryConfigs[catKey];
                return (
                  <div 
                    key={catKey} 
                    onClick={() => { setSelectedCategory(catKey); setView('LIST'); }} 
                    className={`bg-white border border-slate-100 rounded-[2.5rem] p-8 flex flex-col items-center justify-center gap-4 cursor-pointer active:scale-95 transition-all shadow-sm hover:shadow-md hover:border-blue-100 ${categoriesToDisplay.length === 1 ? 'w-full' : 'h-48'}`}
                  >
                    <div className={`w-16 h-16 ${config.color} text-white rounded-[1.25rem] flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform`}>
                      {config.icon}
                    </div>
                    <div className="text-center">
                      <p className="font-black text-xl text-slate-800 leading-tight">{catKey}</p>
                      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-0.5">{config.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Share Button */}
          <div className="px-1 pt-2">
            <button 
              onClick={() => setView('SHARE')} 
              className="w-full bg-[#1a41a8] hover:bg-blue-800 text-white py-5 rounded-[1.5rem] font-black text-xl flex items-center justify-center gap-3 shadow-xl shadow-blue-900/10 active:scale-[0.98] transition-all"
            >
              <Plus size={28} strokeWidth={3} />
              <span>แชร์คดีของฉัน</span>
            </button>
          </div>

          {/* Recent Section */}
          {recentCases.length > 0 && (
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-2 px-1">
                <div className="w-1.5 h-5 bg-blue-600 rounded-full"></div>
                <h2 className="text-lg font-black text-slate-800">คดีที่แชร์ล่าสุดในศาลของท่าน</h2>
              </div>
              <div className="space-y-3">
                {recentCases.map((c) => (
                  <div key={c.id} className="bg-white border border-slate-100 rounded-[1.5rem] p-5 flex items-center gap-4 shadow-sm active:bg-slate-50 transition-all cursor-pointer group">
                    <div className={`w-14 h-14 ${c.color} text-white rounded-2xl flex items-center justify-center shrink-0 shadow-md group-hover:rotate-3 transition-transform`}>{c.icon}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-0.5">{c.court}</p>
                      <h3 className="text-lg font-black text-slate-800 truncate leading-tight mb-1">{c.title}</h3>
                      <div className="flex items-center gap-1.5 text-slate-400">
                         <FileText size={14} />
                         <p className="text-[11px] font-bold truncate">ประเด็น: {c.issue}</p>
                      </div>
                    </div>
                    <ChevronRight className="text-slate-200 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" size={24} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        /* Articles List */
        <div className="space-y-4">
          <div className="relative group mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500" size={20} />
            <input type="text" placeholder="ค้นหาบทความ..." className="w-full bg-slate-50 border border-slate-100 p-4.5 pl-12 rounded-2xl text-slate-700 font-bold outline-none focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all" />
          </div>
          <div className="grid grid-cols-1 gap-4">
            {academicArticles.map((article) => (
               <div key={article.id} className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm flex flex-col gap-4 active:scale-[0.99] transition-all cursor-pointer group hover:border-blue-200">
                  <div className="flex justify-between items-start">
                    <span className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border border-blue-100">{article.category}</span>
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs font-bold bg-slate-50 px-2 py-1 rounded-lg">
                       <Clock size={14} /><span>{article.readTime}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-slate-800 leading-tight group-hover:text-blue-700 transition-colors">{article.title}</h3>
                    <p className="text-slate-400 text-xs font-bold">โดย {article.author} • {article.date}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-50 flex items-center gap-2 text-blue-600 font-black text-sm group-hover:gap-3 transition-all">
                    <span>อ่านบทความเต็ม</span><ChevronRight size={18} strokeWidth={3} />
                  </div>
               </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderList = () => {
    const config = categoryConfigs[selectedCategory] || categoryConfigs['อื่นๆ'];
    return (
      <div className="space-y-6 animate-in slide-in-from-right duration-300 font-['Sarabun']">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500" size={20} />
          <input type="text" placeholder="ค้นหาคดีในหมวดหมู่นี้..." className="w-full bg-slate-50 border border-slate-100 p-4.5 pl-12 rounded-2xl text-slate-700 font-bold outline-none focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all" />
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
             <h2 className="text-xl font-black text-slate-800">รายการคดี: {selectedCategory}</h2>
             <button onClick={() => setView('MAIN')} className="text-sm font-black text-blue-600 hover:underline">ย้อนกลับ</button>
          </div>
          <div className="space-y-3">
            {Array(5).fill({ title: 'คดีเลิกจ้างไม่เป็นธรรม', issue: 'การพิสูจน์เหตุผลการเลิกจ้าง', author: 'ผู้พิพากษา ก', date: '15 ก.พ. 67' }).map((c, i) => (
              <div key={i} className="bg-white border border-slate-100 rounded-[1.5rem] p-5 flex items-center gap-4 shadow-sm active:bg-slate-50 transition-all cursor-pointer group">
                <div className={`w-14 h-14 ${config.color} text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg`}>{config.icon}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-black text-slate-800 truncate leading-tight mb-1">{c.title}</h3>
                  <p className="text-slate-500 text-[11px] font-bold">ประเด็น: {c.issue}</p>
                  <div className="flex justify-between items-center text-slate-300 text-[10px] pt-2 mt-1 border-t border-slate-50">
                    <span className="font-bold">โดย: {c.author}</span><span className="font-bold">{c.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderShareForm = () => (
    <div className="space-y-6 animate-in slide-in-from-bottom duration-300 font-['Sarabun']">
      <div className="flex items-center justify-between px-1">
         <h2 className="text-2xl font-black text-slate-800">แชร์ข้อมูลคดี</h2>
         <button onClick={() => setView('MAIN')} className="text-slate-400 font-bold hover:text-slate-600 transition-colors">ยกเลิก</button>
      </div>
      <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm space-y-6">
        <div className="space-y-2">
          <label className="text-slate-600 font-black text-sm ml-1">หมวดหมู่คดี<span className="text-red-500">*</span></label>
          <div className="relative">
            <select className="w-full bg-slate-50 border-2 border-transparent p-4.5 rounded-2xl font-black text-slate-800 appearance-none outline-none focus:bg-white focus:border-blue-100 transition-all">
              <option>โปรดเลือกหมวดหมู่</option>
              {categoriesToDisplay.map(cat => <option key={cat}>{cat}</option>)}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-slate-600 font-black text-sm ml-1">หัวข้อคดี<span className="text-red-500">*</span></label>
          <input type="text" placeholder="เช่น การเลิกจ้างที่ไม่เป็นธรรม..." className="w-full bg-slate-50 border-2 border-transparent p-4.5 rounded-2xl outline-none font-black text-slate-800 focus:bg-white focus:border-blue-100 transition-all" />
        </div>
        <div className="space-y-2">
          <label className="text-slate-600 font-black text-sm ml-1">สรุปสาระสำคัญของคดี<span className="text-red-500">*</span></label>
          <textarea rows={6} placeholder="รายละเอียดสรุปคดีและข้อกฎหมายที่เกี่ยวข้อง..." className="w-full bg-slate-50 border-2 border-transparent p-5 rounded-2xl outline-none resize-none font-medium text-slate-800 focus:bg-white focus:border-blue-100 transition-all" />
        </div>
        <div className="pt-2">
          <button onClick={() => { alert('ส่งข้อมูลแชร์คดีเรียบร้อยแล้ว แอดมินจะดำเนินการตรวจสอบก่อนเผยแพร่'); setView('MAIN'); }} className="w-full bg-[#1a41a8] hover:bg-blue-800 text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-3">
            <Building2 size={24} />
            <span>ยืนยันการแชร์เข้าคลัง</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="animate-in fade-in duration-300 h-full">
      {view === 'MAIN' && renderMain()}
      {view === 'LIST' && renderList()}
      {view === 'SHARE' && renderShareForm()}
    </div>
  );
};

export default CaseLibrary;
