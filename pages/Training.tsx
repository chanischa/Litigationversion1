
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';
import { Search, Clock, Check, Hourglass, AlertCircle, MapPin, X, ShieldCheck } from 'lucide-react';
import SignaturePad from '../components/SignaturePad';

const Training: React.FC = () => {
  const navigate = useNavigate();
  const [isLocating, setIsLocating] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString('th-TH'));
  const [signature, setSignature] = useState('');

  // Update time every second while modal is open
  useEffect(() => {
    let interval: any;
    if (showModal) {
      interval = setInterval(() => {
        setCurrentTime(new Date().toLocaleTimeString('th-TH'));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [showModal]);

  const handleOpenCheckIn = () => {
    setIsLocating(true);
    // Simulate location check delay
    setTimeout(() => {
      setIsLocating(false);
      setShowModal(true);
    }, 800);
  };

  const handleConfirmCheckIn = () => {
    if (!signature) {
      alert('กรุณาลงลายมือชื่อเพื่อยืนยันการเข้าอบรม');
      return;
    }
    alert('บันทึกการเข้าอบรมสำเร็จ!');
    setShowModal(false);
    setSignature('');
  };

  return (
    <div className="space-y-6 pb-24 font-['Sarabun'] relative">
      <h1 className="text-2xl font-black text-[#1e293b] px-2">ความคืบหน้าอบรม</h1>

      {/* Progress Card */}
      <div className="bg-[#f1f5f9] rounded-2xl p-6 space-y-4">
        <div className="flex justify-between items-center text-lg font-bold text-slate-700">
          <span>อบรมครบแล้ว</span>
          <span className="text-blue-700">2 / 4 ครั้ง</span>
        </div>
        <div className="h-4 bg-slate-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#1a41a8] rounded-full transition-all duration-1000"
            style={{ width: '50%' }}
          ></div>
        </div>
        <p className="text-center text-slate-600 font-bold">50% สำเร็จ</p>
      </div>

      {/* Upcoming Section */}
      <section className="space-y-3 px-1">
        <h2 className="text-xl font-bold text-slate-800">อบรมที่กำลังจะมา</h2>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="space-y-1">
            <h3 className="text-xl font-black text-slate-800">กฎหมายใหม่ 2567</h3>
            <p className="text-slate-500 font-bold">20 มี.ค. 67 เวลา 09:00</p>
            <p className="text-blue-600 font-bold">ห้องประชุม A</p>
          </div>
          <button 
            onClick={handleOpenCheckIn}
            disabled={isLocating}
            className="bg-[#1a41a8] text-white px-8 py-3 rounded-xl font-black text-lg shadow-md active:scale-95 transition-all disabled:bg-slate-400"
          >
            {isLocating ? 'กำลังระบุตำแหน่ง...' : 'เช็คอิน'}
          </button>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 px-1">
        <div className="bg-[#f0fdf4] border border-[#dcfce7] rounded-2xl p-4 flex flex-col items-center justify-center space-y-2 text-center min-h-[160px]">
          <div className="w-12 h-12 bg-[#dcfce7] rounded-full flex items-center justify-center text-[#16a34a]">
            <Check size={28} />
          </div>
          <span className="text-3xl font-black text-[#16a34a]">2</span>
          <span className="text-sm font-bold text-[#16a34a] leading-tight">อบรมภาคบังคับที่เข้าร่วม</span>
        </div>

        <div className="bg-[#fff7ed] border border-[#ffedd5] rounded-2xl p-4 flex flex-col items-center justify-center space-y-2 text-center min-h-[160px]">
          <div className="w-12 h-12 bg-[#ffedd5] rounded-full flex items-center justify-center text-[#ea580c]">
            <Clock size={28} />
          </div>
          <span className="text-3xl font-black text-[#ea580c]">2</span>
          <span className="text-sm font-bold text-[#ea580c] leading-tight">อบรมภาคบังคับที่ยังขาด</span>
        </div>

        <div className="bg-[#eff6ff] border border-[#dbeafe] rounded-2xl p-4 flex flex-col items-center justify-center space-y-2 text-center min-h-[160px]">
          <div className="w-12 h-12 bg-[#dbeafe] rounded-full flex items-center justify-center text-[#2563eb]">
            <Hourglass size={28} />
          </div>
          <span className="text-3xl font-black text-[#2563eb]">12</span>
          <span className="text-sm font-bold text-[#2563eb] leading-tight">งานอบรมทั้งหมด</span>
        </div>

        <div className="bg-[#fef2f2] border border-[#fee2e2] rounded-2xl p-4 flex flex-col items-center justify-center space-y-2 text-center min-h-[160px]">
          <div className="w-12 h-12 bg-[#fee2e2] rounded-full flex items-center justify-center text-[#dc2626]">
            <AlertCircle size={28} />
          </div>
          <span className="text-3xl font-black text-[#dc2626]">1</span>
          <span className="text-sm font-bold text-[#dc2626] leading-tight">งานอบรมเร็วๆนี้</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 px-1">
        <button 
          onClick={() => navigate('/available-training')}
          className="w-full bg-[#1a41a8] hover:bg-blue-800 text-white py-4 rounded-xl font-black text-xl flex items-center justify-center gap-3 shadow-md active:scale-[0.98] transition-all"
        >
          <Search size={24} />
          <span>ดูอบรมที่เปิดอยู่</span>
        </button>
        <button 
          onClick={() => navigate('/training-history')}
          className="w-full bg-white border-2 border-[#1a41a8] text-[#1a41a8] py-4 rounded-xl font-black text-xl flex items-center justify-center gap-3 active:bg-slate-50 transition-all"
        >
          <Clock size={24} />
          <span>ประวัติอบรมของฉัน</span>
        </button>
      </div>

      {/* CHECK-IN MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          ></div>
          
          <div className="relative w-full max-w-sm bg-[#f0fdf4] border-4 border-[#22c55e]/30 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            {/* Header */}
            <div className="bg-white px-6 py-5 flex items-center gap-3 border-b border-emerald-100">
              <div className="bg-emerald-100 text-emerald-600 p-2 rounded-lg">
                <ShieldCheck size={24} />
              </div>
              <h2 className="text-xl font-black text-emerald-800">เช็คอินเข้าร่วมอบรม</h2>
              <button 
                onClick={() => setShowModal(false)}
                className="ml-auto text-slate-400 p-1"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Time Field */}
              <div className="bg-white border border-emerald-100 rounded-2xl p-4 shadow-sm">
                <p className="text-slate-400 font-bold text-xs mb-1">เวลาเข้าร่วม</p>
                <div className="flex items-center gap-3 text-emerald-600">
                  <Clock size={24} />
                  <span className="text-2xl font-black leading-none">{currentTime}</span>
                </div>
              </div>

              {/* Location Field */}
              <div className="bg-white border border-emerald-100 rounded-2xl p-4 shadow-sm">
                <p className="text-slate-400 font-bold text-xs mb-1">สถานที่</p>
                <div className="flex items-center gap-3 text-emerald-600">
                  <MapPin size={24} />
                  <span className="text-lg font-bold leading-tight">ห้องประชุม A (ตรวจสอบแล้ว)</span>
                </div>
              </div>

              {/* Signature Field */}
              <div className="bg-white border border-emerald-100 rounded-2xl p-4 shadow-sm space-y-2">
                <p className="text-slate-400 font-bold text-xs mb-1">ลายเซ็นยืนยัน</p>
                <div className="relative bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 min-h-[140px] flex items-center justify-center group transition-colors hover:border-emerald-300">
                  <SignaturePad onSave={(sig) => setSignature(sig)} onClear={() => setSignature('')} />
                  {!signature && (
                     <div className="absolute pointer-events-none flex flex-col items-center gap-1">
                        <div className="opacity-30 scale-125">{ICONS.Sign}</div>
                        <span className="text-slate-300 font-bold text-sm">แตะเพื่อเซ็นชื่อ</span>
                     </div>
                  )}
                </div>
              </div>

              {/* Confirm Button */}
              <button 
                onClick={handleConfirmCheckIn}
                className="w-full bg-[#22c55e] hover:bg-emerald-600 text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-lg shadow-emerald-500/30 active:scale-[0.98] transition-all"
              >
                <Check size={28} strokeWidth={4} />
                <span>ยืนยันการเข้าร่วม</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Training;
