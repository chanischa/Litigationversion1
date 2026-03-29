
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  Building2, 
  Clock, 
  CheckCircle2, 
  Hourglass, 
  ChevronRight,
  ShieldCheck,
  Zap
} from 'lucide-react';

interface HistoryItem {
  id: string;
  title: string;
  date: string;
  organization: string;
  hours: number;
  status: 'VERIFIED' | 'WAITING';
  attendanceStatus: 'ATTENDED' | 'NOT_ATTENDED';
  category: 'MANDATORY' | 'VOLUNTARY';
}

const TrainingHistory: React.FC = () => {
  const navigate = useNavigate();

  const historyItems: HistoryItem[] = [
    {
      id: 'h1',
      title: 'บทบาทของศาลแรงงานกลางและศาลแรงงานภูมิภาค',
      date: '15 ม.ค. 2568',
      organization: 'ศาลแรงงานกลาง',
      hours: 6,
      status: 'VERIFIED',
      attendanceStatus: 'ATTENDED',
      category: 'MANDATORY'
    },
    {
      id: 'h2',
      title: 'เทคนิคการไกล่เกลี่ยและการเจรจา (Labour Mediation)',
      date: '10 ก.พ. 2568',
      organization: 'สถาบันพัฒนาข้าราชการฝ่ายตุลาการ',
      hours: 6,
      status: 'VERIFIED',
      attendanceStatus: 'ATTENDED',
      category: 'VOLUNTARY'
    },
    {
      id: 'h3',
      title: 'การจัดการอารมณ์และความเครียดในสถานการณ์กดดัน',
      date: '5 มี.ค. 2568',
      organization: 'ศูนย์จิตวิทยาตุลาการ',
      hours: 4,
      status: 'WAITING',
      attendanceStatus: 'NOT_ATTENDED',
      category: 'VOLUNTARY'
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500 font-['Sarabun']">
      
      {/* Summary Header */}
      <section className="bg-slate-50 rounded-[2rem] p-7 border border-slate-100 shadow-inner">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest leading-none">สะสมชั่วโมงงานอบรมปีนี้</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-slate-800">12</span>
              <span className="text-sm font-bold text-slate-400">/ 24 ชม.</span>
            </div>
          </div>
          <div className="h-14 w-1.5 bg-blue-600 rounded-full"></div>
        </div>
      </section>

      {/* Training Cards (Matching Image 2 style) */}
      <section className="space-y-5">
        {historyItems.map((item) => (
          <div key={item.id} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col hover:border-blue-100 transition-all">
            <div className="p-7 space-y-5">
              {/* Header: Badges & Icon */}
              <div className="flex justify-between items-start">
                <div className="flex gap-2">
                  <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                    item.category === 'MANDATORY' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'
                  }`}>
                    {item.category === 'MANDATORY' ? 'ภาคบังคับ' : 'ภาคสมัครใจ'}
                  </span>
                  {item.status === 'VERIFIED' && (
                    <span className="flex items-center gap-1.5 text-emerald-500 text-[10px] font-black bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100/50">
                      <CheckCircle2 size={12} />
                      <span>อนุมัติแล้ว</span>
                    </span>
                  )}
                </div>
                <div className="w-12 h-12 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center shrink-0 border border-slate-100/50">
                  <ShieldCheck size={24} />
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-black text-slate-800 leading-tight">
                {item.title}
              </h3>

              {/* Details with Icons */}
              <div className="space-y-3">
                <div className="flex items-center gap-3.5 text-slate-500">
                  <Calendar size={20} className="shrink-0 text-slate-300" />
                  <span className="font-bold text-[14px]">{item.date}</span>
                </div>
                <div className="flex items-center gap-3.5 text-slate-500">
                  <Building2 size={20} className="shrink-0 text-slate-300" />
                  <span className="font-bold text-[14px] truncate">{item.organization}</span>
                </div>
                <div className="flex items-center gap-3.5 text-slate-500">
                  <Clock size={20} className="shrink-0 text-slate-300" />
                  <span className="font-bold text-[14px]">{item.hours} ชั่วโมงสะสม</span>
                </div>
              </div>
            </div>

            {/* Bottom Status Bar (Matching Image 2 footer) */}
            <div className="px-7 py-5 bg-slate-50/50 border-t border-slate-50 flex justify-between items-center">
              <div className={`flex items-center gap-2.5 font-black text-[13px] ${
                item.attendanceStatus === 'ATTENDED' ? 'text-blue-600' : 'text-slate-400'
              }`}>
                {item.attendanceStatus === 'ATTENDED' ? (
                  <>
                    <div className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-pulse shadow-[0_0_8px_rgba(37,99,235,0.4)]"></div>
                    <span>บันทึกการเข้างานสำเร็จ</span>
                  </>
                ) : (
                  <>
                    <div className="w-2.5 h-2.5 bg-slate-300 rounded-full"></div>
                    <span>ยังไม่มีการเช็คอิน</span>
                  </>
                )}
              </div>
              
              <button className="flex items-center gap-1.5 text-slate-800 font-black text-[13px] hover:text-blue-700 transition-colors">
                <span>ดูรายละเอียด</span>
                <ChevronRight size={18} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Bottom Info */}
      <div className="py-6 text-center">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Official Judicial Training Records</p>
      </div>
    </div>
  );
};

export default TrainingHistory;
