
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Plus, 
  ClipboardList,
  Clock,
  MapPin,
  CheckCircle2
} from 'lucide-react';

const Duty: React.FC = () => {
  const navigate = useNavigate();
  const [currentMonth, setCurrentMonth] = useState('มกราคม 2568');
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);

  const dutyDates = [5, 12, 19, 26];
  const today = 15;

  const allDuties = [
    { date: '5 ม.ค. 68', time: '09:00 - 16:30', room: '402', status: 'COMPLETED' },
    { date: '12 ม.ค. 68', time: '09:00 - 16:30', room: '402', status: 'COMPLETED' },
    { date: '19 ม.ค. 68', time: '09:00 - 16:30', room: '402', status: 'UPCOMING' },
    { date: '26 ม.ค. 68', time: '09:00 - 16:30', room: '402', status: 'UPCOMING' },
  ];

  const myCases = [
    { id: '222', title: 'เลขคดีดำ ทบ 222/2569', info: 'วันนัดฟัง: 18 มี.ค. 67' },
    { id: '123', title: 'เลขคดีแดง 123/2569', info: 'รอผลคำพิพากษา' },
  ];

  const handleCaseSelect = (id: string) => {
    setSelectedCaseId(id);
  };

  const handleSummaryClick = () => {
    if (selectedCaseId) {
      navigate(`/case-summary/${selectedCaseId}`);
    }
  };

  const renderCalendar = () => {
    const days = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
    const calendarDays = [
      null, null, 1, 2, 3, 4,
      5, 6, 7, 8, 9, 10, 11,
      12, 13, 14, 15, 16, 17, 18,
      19, 20, 21, 22, 23, 24, 25,
      26, 27, 28, 29, 30, 31
    ];

    return (
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-6 px-2">
          <button className="p-2 text-slate-400 hover:text-[#1a41a8] transition-colors"><ChevronLeft size={24} /></button>
          <h2 className="text-xl font-bold text-slate-800">{currentMonth}</h2>
          <button className="p-2 text-slate-400 hover:text-[#1a41a8] transition-colors"><ChevronRight size={24} /></button>
        </div>
        <div className="grid grid-cols-7 mb-2">
          {days.map((day, i) => (
            <div key={day} className={`text-center text-sm font-bold pb-2 ${i === 0 ? 'text-rose-500' : i === 6 ? 'text-indigo-600' : 'text-slate-400'}`}>{day}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-1">
          {calendarDays.map((date, index) => {
            const isDuty = date !== null && dutyDates.includes(date);
            const isToday = date === today;
            return (
              <div key={index} className="flex flex-col items-center justify-center h-12 relative">
                {date !== null && (
                  <div className={`w-10 h-12 flex flex-col items-center justify-center rounded-xl transition-all ${isDuty ? 'border-2 border-indigo-600 bg-indigo-50/30' : ''} ${isToday ? 'bg-slate-100' : ''}`}>
                    <span className={`text-lg font-bold ${isDuty ? 'text-indigo-700' : 'text-slate-700'}`}>{date}</span>
                    {isDuty && <div className="w-1 h-1 bg-indigo-600 rounded-full mt-0.5"></div>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 pb-32 font-['Sarabun']">
      
      {/* 1. ปฏิบัติงานถัดไป */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 px-1"><div className="w-2 h-6 bg-[#1a41a8] rounded-full"></div><h2 className="text-xl font-black text-slate-800">ปฏิบัติงานถัดไป</h2></div>
        <div className="bg-gradient-to-r from-[#1e3a8a] to-[#3b82f6] rounded-[2rem] p-6 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10 flex justify-between items-center">
            <div className="space-y-1">
              <h3 className="text-3xl font-black">19 มกราคม 2568</h3>
              <div className="flex flex-col gap-1 mt-2">
                <div className="flex items-center gap-2 text-blue-100 font-bold"><Clock size={18} /><span>09:00 - 16:30 น.</span></div>
                <div className="flex items-center gap-2 text-blue-100 font-bold"><MapPin size={18} /><span>ห้องพิจารณา 402</span></div>
              </div>
            </div>
            <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl flex flex-col items-center justify-center border border-white/30"><span className="text-xs font-bold uppercase tracking-widest text-blue-50">อีก 4 วัน</span></div>
          </div>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
        </div>
      </section>

      {/* 2. ตารางปฏิบัติงานประจำเดือน */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 px-1"><div className="w-2 h-6 bg-[#1a41a8] rounded-full"></div><h2 className="text-xl font-black text-slate-800">ตารางปฏิบัติงานประจำเดือน</h2></div>
        {renderCalendar()}
        <div className="flex justify-center gap-8 py-2">
          <div className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-600 rounded-md flex items-center justify-center bg-indigo-50/30"><div className="w-1 h-1 bg-indigo-600 rounded-full"></div></div><span className="text-slate-500 font-bold text-sm">วันที่ปฏิบัติงาน</span></div>
          <div className="flex items-center gap-2"><div className="w-5 h-5 bg-slate-100 border border-slate-200 rounded-md"></div><span className="text-slate-500 font-bold text-sm">วันนี้</span></div>
        </div>
      </section>

      {/* 3. รายการปฏิบัติงานทั้งหมด */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 px-1"><div className="w-2 h-6 bg-[#1a41a8] rounded-full"></div><h2 className="text-xl font-black text-slate-800">รายการปฏิบัติงานทั้งหมด</h2></div>
        <div className="space-y-3">
          {allDuties.map((duty, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${duty.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>{duty.status === 'COMPLETED' ? <CheckCircle2 size={24} /> : <CalendarIcon size={24} />}</div>
                <div><h4 className="text-lg font-black text-slate-800">{duty.date}</h4><p className="text-slate-500 font-bold text-sm">{duty.time} • ห้อง {duty.room}</p></div>
              </div>
              <div className={`text-xs font-black px-3 py-1 rounded-full ${duty.status === 'COMPLETED' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>{duty.status === 'COMPLETED' ? 'เสร็จสิ้น' : 'รอปฏิบัติ'}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-4 px-1">
        <button onClick={() => navigate('/leave')} className="bg-[#f43f5e] hover:bg-rose-600 text-white py-4 rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-lg active:scale-[0.98] transition-all"><CalendarIcon size={24} /><span>ลางาน</span></button>
        <button onClick={() => navigate('/add-case')} className="bg-[#2563eb] hover:bg-blue-700 text-white py-4 rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-lg active:scale-[0.98] transition-all"><Plus size={24} strokeWidth={3} /><span>เพิ่มคดี</span></button>
      </div>

      {/* My Cases Section - With Radio Select */}
      <div className="space-y-4 px-1">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2"><div className="w-2 h-6 bg-[#1a41a8] rounded-full"></div><h3 className="text-xl font-black text-slate-800">คดีของฉัน (รอสรุปคดี)</h3></div>
          <button onClick={() => navigate('/my-cases')} className="flex items-center gap-2 text-[#2563eb] font-bold text-sm bg-blue-50 px-4 py-2 rounded-xl active:bg-blue-100 transition-colors"><ClipboardList size={18} /><span>คดีที่ได้ทำ</span></button>
        </div>
        <div className="space-y-3">
          {myCases.map((c) => (
            <div key={c.id} onClick={() => handleCaseSelect(c.id)} className={`bg-white rounded-[1.5rem] p-5 border shadow-sm flex items-center gap-5 transition-all cursor-pointer active:scale-[0.98] ${selectedCaseId === c.id ? 'border-blue-500 bg-blue-50/30' : 'border-slate-100 hover:border-blue-100'}`}>
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${selectedCaseId === c.id ? 'border-blue-600' : 'border-slate-200'}`}>
                {selectedCaseId === c.id && <div className="w-4 h-4 rounded-full bg-blue-600 animate-in zoom-in duration-200"></div>}
              </div>
              <div className="min-w-0">
                <h4 className="text-xl font-black text-slate-800 leading-tight truncate">{c.title}</h4>
                <p className="text-slate-400 font-bold text-base">{c.info}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-1 pt-4 pb-12">
        <button onClick={handleSummaryClick} disabled={!selectedCaseId} className={`w-full py-5 rounded-3xl font-black text-2xl shadow-xl transition-all ${selectedCaseId ? 'bg-[#22c55e] hover:bg-emerald-600 text-white active:scale-[0.98]' : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'}`}>สรุปคดี</button>
        <p className={`text-center font-bold mt-3 text-sm italic transition-opacity ${selectedCaseId ? 'opacity-0' : 'text-slate-400 opacity-100'}`}>* คลิกที่คดีด้านบนเพื่อสรุปผลคดี</p>
      </div>
    </div>
  );
};

export default Duty;
