
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  ChevronRight, 
  CheckCircle2, 
  Navigation, 
  ShieldCheck, 
  X,
  Activity as ActivityIcon,
  Search,
  Gavel,
  MessageSquare,
  Globe,
  Briefcase,
  ListFilter,
  Building2
} from 'lucide-react';
import { ICONS } from '../constants';
import SignaturePad from '../components/SignaturePad';

interface Activity {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  hours?: number;
  type: 'JUDICIAL' | 'CONSULTING' | 'SOCIAL' | 'COORDINATION';
  status: 'UPCOMING' | 'PAST';
  description?: string;
  isApproved?: boolean;
}

type UserStatus = 'AVAILABLE' | 'REGISTERED' | 'CHECKED_IN';

const Activities: React.FC = () => {
  const navigate = useNavigate();
  const [isLocating, setIsLocating] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [activeActivityId, setActiveActivityId] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString('th-TH'));
  const [signature, setSignature] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('ทั้งหมด');

  const [userStatusMap, setUserStatusMap] = useState<Record<string, UserStatus>>({
    'next-1': 'REGISTERED',
    '1': 'AVAILABLE',
    '2': 'REGISTERED',
    '3': 'CHECKED_IN',
    '4': 'CHECKED_IN'
  });

  const categories = [
    { id: 'ทั้งหมด', label: 'ทั้งหมด', icon: <ActivityIcon size={18} /> },
    { id: 'JUDICIAL', label: 'งานพิจารณาคดี', icon: <Gavel size={18} /> },
    { id: 'CONSULTING', label: 'งานให้คำปรึกษา', icon: <MessageSquare size={18} /> },
    { id: 'SOCIAL', label: 'งานสังคม/ชุมชน', icon: <Globe size={18} /> },
    { id: 'COORDINATION', label: 'งานประสานงาน', icon: <Briefcase size={18} /> },
  ];

  const activities: Activity[] = [
    {
      id: 'next-1',
      title: 'ประชุมผู้พิพากษาสมทบเพื่อรับนโยบายประจำเดือน',
      date: '20 พ.ค. 2568',
      time: '13:30 - 15:30 น.',
      location: 'ห้องประชุมศาลอาญา ชั้น 10',
      hours: 2,
      type: 'COORDINATION',
      status: 'UPCOMING',
      description: 'รับฟังนโยบายจากผู้พิพากษาหัวหน้าศาลเพื่อพัฒนาศักยภาพการปฏิบัติหน้าที่',
      isApproved: true
    },
    {
      id: '1',
      title: 'กิจกรรมบำเพ็ญประโยชน์ วันแม่แห่งชาติ 2567',
      date: '12 ส.ค. 2567',
      time: '08:30 - 12:00 น.',
      location: 'สถานพินิจและคุ้มครองเด็กและเยาวชน',
      hours: 4,
      type: 'SOCIAL',
      status: 'UPCOMING',
      isApproved: true
    },
    {
      id: '2',
      title: 'งานให้คำปรึกษาบำบัดฟื้นฟูเยาวชนและครอบครัว',
      date: '25 พ.ค. 2568',
      time: '09:00 - 12:00 น.',
      location: 'ห้องให้คำปรึกษา ชั้น 2',
      hours: 3,
      type: 'CONSULTING',
      status: 'UPCOMING',
      isApproved: true
    },
    {
      id: '3',
      title: 'บทบาทของศาลแรงงานกลางและศาลแรงงานภูมิภาค',
      date: '15 ม.ค. 2568',
      time: '09:00 - 16:30 น.',
      location: 'ศาลแรงงานกลาง',
      hours: 6,
      type: 'JUDICIAL',
      status: 'PAST',
      isApproved: true
    }
  ];

  useEffect(() => {
    let interval: any;
    if (showModal) {
      interval = setInterval(() => {
        setCurrentTime(new Date().toLocaleTimeString('th-TH'));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [showModal]);

  const handleJoin = (id: string) => {
    setUserStatusMap(prev => ({ ...prev, [id]: 'REGISTERED' }));
  };

  const handleOpenCheckIn = (id: string) => {
    setActiveActivityId(id);
    setIsLocating(true);
    setTimeout(() => {
      setIsLocating(false);
      setShowModal(true);
    }, 1000);
  };

  const handleConfirmCheckIn = () => {
    if (!signature) {
      alert('กรุณาลงลายมือชื่อเพื่อยืนยันการเข้าร่วมกิจกรรม');
      return;
    }
    if (activeActivityId) {
      setUserStatusMap(prev => ({ ...prev, [activeActivityId]: 'CHECKED_IN' }));
    }
    setShowModal(false);
    setSignature('');
    setActiveActivityId(null);
  };

  const getTypeStyle = (type: Activity['type']) => {
    switch (type) {
      case 'JUDICIAL': return { icon: <Gavel size={16} />, label: 'งานพิจารณาคดี', color: 'bg-blue-50 text-blue-600 border-blue-100' };
      case 'CONSULTING': return { icon: <MessageSquare size={16} />, label: 'งานให้คำปรึกษา', color: 'bg-emerald-50 text-emerald-600 border-emerald-100' };
      case 'SOCIAL': return { icon: <Globe size={16} />, label: 'งานสังคม/ชุมชน', color: 'bg-rose-50 text-rose-600 border-rose-100' };
      case 'COORDINATION': return { icon: <Briefcase size={16} />, label: 'งานประสานงาน', color: 'bg-amber-50 text-amber-600 border-amber-100' };
    }
  };

  const filteredUpcoming = activities.filter(a => 
    a.status === 'UPCOMING' && 
    a.id !== 'next-1' &&
    (activeCategory === 'ทั้งหมด' || a.type === activeCategory) &&
    a.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pastActivities = activities.filter(a => a.status === 'PAST');
  const nextActivity = activities.find(a => a.id === 'next-1');

  return (
    <div className="animate-in fade-in duration-300 relative pb-24 font-['Sarabun']">
      
      {/* Search & Filter Section */}
      <section className="space-y-4 mb-8">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">ค้นหากิจกรรม</h2>
          <button className="text-[#1a41a8] text-xs font-black flex items-center gap-1.5 bg-blue-50 px-4 py-2 rounded-full">
             <ListFilter size={14} />
             <span>กิจกรรมทั้งหมด</span>
          </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="ค้นหาชื่อกิจกรรมที่ต้องการ..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border-none p-4.5 pl-14 rounded-[1.75rem] text-slate-700 font-bold focus:ring-2 focus:ring-blue-100 outline-none shadow-sm transition-shadow"
          />
        </div>

        <div className="overflow-x-auto no-scrollbar py-1">
          <div className="flex gap-2.5 min-w-max px-1">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl font-black text-[12px] transition-all border ${
                  activeCategory === cat.id 
                    ? 'bg-[#1a41a8] text-white border-[#1a41a8] shadow-lg shadow-blue-900/10' 
                    : 'bg-white text-slate-500 border-slate-100 hover:bg-slate-50'
                }`}
              >
                {cat.icon}
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="space-y-10">
        
        {/* Next Activity Card */}
        {nextActivity && !searchQuery && activeCategory === 'ทั้งหมด' && (
          <section className="space-y-4">
            <h2 className="text-xl font-black text-slate-800 flex items-center gap-2.5 px-1">
              <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div>
              กิจกรรมถัดไป
            </h2>
            
            <div className="bg-gradient-to-br from-[#1a41a8] to-blue-700 rounded-[2.75rem] p-7 text-white shadow-xl relative overflow-hidden group">
              <div className="relative z-10 space-y-5">
                <div className="flex justify-between items-start">
                  <div className="flex gap-2 min-h-[32px]">
                    {/* อนุมัติแล้ว badge removed as requested */}
                  </div>
                  <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                    <ShieldCheck size={22} className="text-blue-100" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-black leading-tight drop-shadow-sm">{nextActivity.title}</h3>
                </div>

                <div className="flex flex-col gap-3 text-sm font-bold text-blue-50 pt-4 border-t border-white/15">
                  <div className="flex items-center gap-3"><Calendar size={18} className="text-blue-300" />{nextActivity.date}</div>
                  <div className="flex items-center gap-3"><Building2 size={18} className="text-blue-300" />{nextActivity.location}</div>
                  <div className="flex items-center gap-3"><Clock size={18} className="text-blue-300" />{nextActivity.hours} ชั่วโมงสะสม</div>
                </div>

                <div className="pt-3">
                  <button 
                    onClick={() => handleOpenCheckIn(nextActivity.id)}
                    disabled={isLocating}
                    className="w-full bg-white text-[#1a41a8] py-4.5 rounded-[1.5rem] font-black text-xl flex items-center justify-center gap-3 shadow-2xl active:scale-[0.98] transition-all disabled:opacity-80"
                  >
                    <Navigation size={24} className={isLocating ? 'animate-bounce' : ''} />
                    <span>{isLocating ? 'กำลังตรวจพิกัด...' : 'เช็คอินเข้างาน'}</span>
                  </button>
                </div>
              </div>
              <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
            </div>
          </section>
        )}

        {/* Activity List */}
        <section className="space-y-5">
          <h2 className="text-xl font-black text-slate-800 px-1">กิจกรรมที่เปิดรับ</h2>
          <div className="space-y-5">
            {filteredUpcoming.map(activity => {
              const userStatus = userStatusMap[activity.id] || 'AVAILABLE';

              return (
                <div key={activity.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col transition-all hover:border-blue-200 hover:shadow-md">
                  <div className="p-6 space-y-4">
                    {/* Card Header */}
                    <div className="flex justify-between items-start">
                      <div className="flex gap-2 min-h-[32px]">
                        {/* อนุมัติแล้ว badge removed as requested */}
                      </div>
                      <div className="w-10 h-10 bg-slate-50 text-slate-300 rounded-xl flex items-center justify-center shrink-0 border border-slate-100/30">
                        <ShieldCheck size={20} />
                      </div>
                    </div>

                    <h3 className="text-lg font-black text-slate-800 leading-tight">
                      {activity.title}
                    </h3>

                    {/* Details List */}
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-3 text-slate-500">
                        <Calendar size={18} className="shrink-0 text-slate-300" />
                        <span className="font-bold text-[13px]">{activity.date}</span>
                      </div>
                      <div className="flex items-center gap-3 text-slate-500">
                        <Building2 size={18} className="shrink-0 text-slate-300" />
                        <span className="font-bold text-[13px] truncate">{activity.location}</span>
                      </div>
                      <div className="flex items-center gap-3 text-slate-500">
                        <Clock size={18} className="shrink-0 text-slate-300" />
                        <span className="font-bold text-[13px]">{activity.hours} ชั่วโมงสะสม</span>
                      </div>
                    </div>
                  </div>

                  {/* Footer Action */}
                  <div className="px-6 py-5 bg-slate-50/30 border-t border-slate-50 flex justify-between items-center">
                    {userStatus === 'AVAILABLE' ? (
                       <button 
                        onClick={() => handleJoin(activity.id)}
                        className="bg-[#1a41a8] text-white px-7 py-2.5 rounded-2xl font-black text-[14px] shadow-lg shadow-blue-500/10 active:scale-95 transition-all"
                      >
                        ลงทะเบียน
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 font-black text-[14px] text-blue-600">
                        <div className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-pulse"></div>
                        <span>ลงทะเบียนแล้ว</span>
                      </div>
                    )}
                    
                    <button className="flex items-center gap-1.5 text-slate-800 font-black text-[14px] hover:text-blue-700 transition-colors">
                      <span>ดูรายละเอียด</span>
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* History Section */}
        <section className="space-y-4">
          <div className="flex justify-between items-center px-1">
            <h2 className="text-xl font-black text-slate-800">ประวัติกิจกรรม</h2>
            <button className="text-slate-400 font-bold text-sm hover:text-blue-600 transition-colors">ดูทั้งหมด</button>
          </div>
          <div className="space-y-4">
            {pastActivities.map(activity => (
               <div key={activity.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col opacity-90">
                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-2 min-h-[32px]">
                        <span className="flex items-center gap-1.5 text-emerald-500 text-[10px] font-black bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100/50">
                          <CheckCircle2 size={12} />
                          <span>บันทึกแล้ว</span>
                        </span>
                      </div>
                      <div className="w-10 h-10 bg-slate-50 text-slate-200 rounded-xl flex items-center justify-center shrink-0">
                        <ShieldCheck size={20} />
                      </div>
                    </div>
                    <h3 className="text-lg font-black text-slate-700 leading-tight">{activity.title}</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 text-slate-400">
                        <Calendar size={18} className="shrink-0" />
                        <span className="font-bold text-[13px]">{activity.date}</span>
                      </div>
                      <div className="flex items-center gap-3 text-slate-400">
                        <Clock size={18} className="shrink-0" />
                        <span className="font-bold text-[13px]">{activity.hours} ชั่วโมงสะสม</span>
                      </div>
                    </div>
                  </div>
                  <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-50 flex justify-between items-center">
                    <div className="flex items-center gap-2 font-black text-[13px] text-emerald-600">
                      <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></div>
                      <span>บันทึกการเข้างานสำเร็จ</span>
                    </div>
                    <button className="flex items-center gap-1 text-slate-400 font-black text-[13px]">
                      <span>รายละเอียด</span>
                      <ChevronRight size={18} />
                    </button>
                  </div>
               </div>
            ))}
          </div>
        </section>
      </div>

      {/* CHECK-IN MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setShowModal(false)}></div>
          <div className="relative w-full max-w-sm bg-white border-2 border-emerald-500/20 rounded-[2.75rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="bg-emerald-600 px-6 py-8 flex items-center gap-3 text-white">
              <div className="bg-white/20 p-3 rounded-2xl shadow-inner"><ShieldCheck size={30} /></div>
              <div>
                <h2 className="text-2xl font-black leading-tight">เช็คอินสำเร็จ</h2>
                <p className="text-emerald-100 text-[11px] font-black uppercase tracking-[0.15em] opacity-80">Activity Verified</p>
              </div>
              <button onClick={() => setShowModal(false)} className="ml-auto bg-white/10 p-2.5 rounded-full hover:bg-white/20 transition-colors"><X size={20} /></button>
            </div>
            <div className="p-7 space-y-7 bg-slate-50/40">
              <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest mb-2">ชื่อกิจกรรม</p>
                <h4 className="text-slate-800 font-black text-lg leading-tight">{activities.find(a => a.id === activeActivityId)?.title}</h4>
              </div>
              <div className="bg-white border border-slate-100 rounded-[2.25rem] p-7 shadow-sm space-y-5">
                <div className="flex justify-between items-center"><p className="text-slate-400 font-black text-[11px] uppercase tracking-widest leading-none">ลงลายมือชื่อยืนยันตัวตน</p></div>
                <div className="relative bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 min-h-[170px] flex items-center justify-center transition-all hover:border-emerald-300">
                  <SignaturePad onSave={(sig) => setSignature(sig)} onClear={() => setSignature('')} />
                  {!signature && (
                    <div className="absolute pointer-events-none flex flex-col items-center gap-2.5">
                      <div className="opacity-25 scale-125 text-emerald-800">{ICONS.Sign}</div>
                      <span className="text-slate-300 font-black text-sm">ลากนิ้วเพื่อเซ็นชื่อ</span>
                    </div>
                  )}
                </div>
              </div>
              <button onClick={handleConfirmCheckIn} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-5.5 rounded-[1.75rem] font-black text-2xl flex items-center justify-center gap-4 shadow-xl active:scale-95 transition-all shadow-emerald-500/20">
                <CheckCircle2 size={26} strokeWidth={3} /><span>เสร็จสิ้นการเช็คอิน</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Activities;
