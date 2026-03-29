
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, Calendar, FileText, Building2, Gavel } from 'lucide-react';

const AddCase: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    caseType: 'คดีแพ่ง',
    title: '',
    caseNumber: '',
    date: new Date().toISOString().split('T')[0],
    court: 'ศาลทรัพย์สินทางปัญญา',
    summary: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('บันทึกคดีสำเร็จ!');
    navigate('/my-cases');
  };

  return (
    <div className="min-h-screen bg-white md:bg-slate-50 flex flex-col font-['Sarabun']">
      <div className="flex-1 p-6 max-w-lg mx-auto w-full">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* ประเภทคดี */}
          <div className="space-y-2">
            <label className="block text-slate-600 font-black text-base">ประเภทคดี</label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Gavel size={20} />
              </div>
              <select 
                value={formData.caseType}
                onChange={(e) => setFormData({...formData, caseType: e.target.value})}
                className="w-full bg-[#f8fafc] border-2 border-slate-100 p-4 pl-12 rounded-2xl text-slate-700 font-bold focus:border-blue-300 outline-none appearance-none"
              >
                <option>คดีแพ่ง</option>
                <option>คดีอาญา</option>
                <option>คดีครอบครัว</option>
                <option>คดีแรงงาน</option>
              </select>
            </div>
          </div>

          {/* ชื่อคดี / เรื่อง */}
          <div className="space-y-2">
            <label className="block text-slate-600 font-black text-base">ชื่อคดี / เรื่อง</label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <FileText size={20} />
              </div>
              <input 
                type="text" 
                placeholder="เช่น ละเมิดลิขสิทธิ์ซอฟต์แวร์"
                className="w-full bg-[#f8fafc] border-2 border-slate-100 p-4 pl-12 rounded-2xl text-slate-700 font-bold focus:border-blue-300 outline-none"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
            </div>
          </div>

          {/* หมายเลขคดี */}
          <div className="space-y-2">
            <label className="block text-slate-600 font-black text-base">หมายเลขคดี</label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">#</div>
              <input 
                type="text" 
                placeholder="เช่น ทบ 222/2569"
                className="w-full bg-[#f8fafc] border-2 border-slate-100 p-4 pl-12 rounded-2xl text-slate-700 font-bold focus:border-blue-300 outline-none"
                value={formData.caseNumber}
                onChange={(e) => setFormData({...formData, caseNumber: e.target.value})}
                required
              />
            </div>
          </div>

          {/* วันที่ */}
          <div className="space-y-2">
            <label className="block text-slate-600 font-black text-base">วันที่ปฏิบัติหน้าที่</label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Calendar size={20} />
              </div>
              <input 
                type="date" 
                className="w-full bg-[#f8fafc] border-2 border-slate-100 p-4 pl-12 rounded-2xl text-slate-700 font-bold focus:border-blue-300 outline-none"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
          </div>

          {/* ศาล */}
          <div className="space-y-2">
            <label className="block text-slate-600 font-black text-base">ศาล</label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Building2 size={20} />
              </div>
              <input 
                type="text" 
                readOnly
                className="w-full bg-slate-50 border-2 border-slate-100 p-4 pl-12 rounded-2xl text-slate-500 font-bold outline-none"
                value={formData.court}
              />
            </div>
          </div>

          {/* สรุปเบื้องต้น */}
          <div className="space-y-2">
            <label className="block text-slate-600 font-black text-base">สรุปผลคดี / บันทึกเพิ่มเติม</label>
            <textarea 
              placeholder="กรอกสรุปผลคดีเบื้องต้น..."
              rows={5}
              className="w-full bg-[#f8fafc] border-2 border-slate-100 p-4 rounded-2xl text-slate-700 font-medium focus:border-blue-300 outline-none resize-none"
              value={formData.summary}
              onChange={(e) => setFormData({...formData, summary: e.target.value})}
            />
          </div>

          {/* Submit Button */}
          <div className="pt-4 pb-12">
            <button 
              type="submit"
              className="w-full bg-[#1d4ed8] hover:bg-blue-800 text-white py-5 rounded-2xl font-black text-xl shadow-lg flex items-center justify-center gap-3 active:scale-[0.98] transition-all"
            >
              <Save size={24} />
              <span>บันทึกข้อมูลคดี</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCase;
