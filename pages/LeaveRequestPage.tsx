
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';
import { Calendar, Clock, ChevronDown, Info, PenTool } from 'lucide-react';
import SignaturePad from '../components/SignaturePad';

const LeaveRequestPage: React.FC = () => {
  const navigate = useNavigate();
  const [date, setDate] = useState('2025-01-05');
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  const [signature, setSignature] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!signature) {
      alert('กรุณาลงลายมือชื่อเพื่อยืนยันการลา');
      return;
    }

    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      alert('ส่งคำขอลาสำเร็จ');
      navigate('/duty');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white md:bg-slate-50 flex flex-col font-['Sarabun']">
      <div className="flex-1 p-6 space-y-8 max-w-lg mx-auto w-full">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* วันที่ลา */}
          <div className="space-y-2">
            <label className="block text-slate-600 font-bold text-base">วันที่ลา</label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Calendar size={20} />
              </div>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#f8fafc] border border-transparent p-4 pl-12 rounded-2xl text-slate-700 font-bold focus:bg-white focus:border-blue-200 transition-all outline-none"
              />
            </div>
          </div>

          {/* เวร (Read-only for display) */}
          <div className="space-y-2">
            <label className="block text-slate-600 font-bold text-base">เวร</label>
            <div className="relative bg-[#f8fafc] p-4 pl-12 rounded-2xl border border-transparent flex items-center">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Clock size={20} />
              </div>
              <span className="text-slate-700 font-bold">เวรเช้า • 08:00 - 16:00</span>
            </div>
          </div>

          {/* เหตุผลการลา */}
          <div className="space-y-2">
            <label className="block text-slate-600 font-bold text-base">เหตุผลการลา</label>
            <div className="relative">
              <select 
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full bg-white border-2 border-slate-100 p-4 pr-12 rounded-2xl text-slate-700 font-bold appearance-none focus:border-blue-300 transition-all outline-none"
              >
                <option value="" disabled>เลือกเหตุผล</option>
                <option value="sick">ป่วย</option>
                <option value="business">ธุระจำเป็น</option>
                <option value="travel">ไปต่างจังหวัด/ต่างประเทศ</option>
                <option value="other">อื่นๆ</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-800 pointer-events-none">
                <ChevronDown size={24} strokeWidth={3} />
              </div>
            </div>
          </div>

          {/* รายละเอียดเพิ่มเติม */}
          <div className="space-y-2">
            <label className="block text-slate-600 font-bold text-base">รายละเอียดเพิ่มเติม</label>
            <textarea 
              placeholder="กรอกรายละเอียด..."
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="w-full bg-white border-2 border-slate-100 p-4 rounded-2xl text-slate-700 font-medium focus:border-blue-300 transition-all outline-none resize-none"
            />
          </div>

          {/* ลายเซ็นดิจิทัล */}
          <div className="space-y-2">
            <label className="block text-slate-600 font-bold text-base">ลายเซ็นดิจิทัล</label>
            <div className="bg-white border-2 border-slate-100 p-4 rounded-2xl space-y-4">
              <div className="relative bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center min-h-[160px]">
                <SignaturePad 
                  onSave={(sig) => setSignature(sig)} 
                  onClear={() => setSignature('')} 
                />
                {!signature && (
                  <div className="absolute pointer-events-none flex flex-col items-center gap-2 text-slate-300">
                    <PenTool size={32} />
                    <span className="font-bold">แตะเพื่อเซ็นชื่อยืนยัน</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Status Notice */}
          <div className="bg-[#fffbeb] border border-[#fef3c7] rounded-2xl p-4 flex gap-4 items-start">
            <div className="bg-[#f59e0b] text-white p-1 rounded-full shrink-0 mt-1">
              <Info size={16} fill="currentColor" strokeWidth={0} className="text-[#fffbeb]" />
            </div>
            <div className="space-y-0.5">
              <p className="text-[#b45309] font-bold text-sm">สถานะ: รอตรวจสอบ</p>
              <p className="text-[#d97706] text-xs font-bold">คำขอจะถูกส่งไปยังผู้อนุมัติ</p>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#1d4ed8] hover:bg-blue-800 text-white py-4 rounded-2xl font-black text-xl shadow-lg active:scale-[0.98] transition-all disabled:bg-slate-300"
            >
              {isSubmitting ? 'กำลังส่งข้อมูล...' : 'ส่งคำขอลา'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LeaveRequestPage;
