
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Calendar, Hammer, ChevronRight } from 'lucide-react';

interface CaseHistoryItem {
  id: string;
  type: string;
  title: string;
  caseNumber: string;
  date: string;
  court: string;
  status: 'SAVED' | 'WAITING_RESULT';
}

const MyCases: React.FC = () => {
  const navigate = useNavigate();

  const caseHistory: CaseHistoryItem[] = [
    {
      id: '1',
      type: 'คดีแพ่ง',
      title: 'ละเมิดลิขสิทธิ์',
      caseNumber: 'ทบ 222/2569',
      date: '15 ม.ค. 2569',
      court: 'ศาลทรัพย์สินทางปัญญา',
      status: 'SAVED'
    },
    {
      id: '2',
      type: 'คดีแพ่ง',
      title: 'เรียกค่าเสียหาย',
      caseNumber: 'ทบ 456/2569',
      date: '20 ม.ค. 2567',
      court: 'ศาลทรัพย์สินทางปัญญา',
      status: 'WAITING_RESULT'
    },
    {
      id: '3',
      type: 'คดีแพ่ง',
      title: 'ละเมิดลิขสิทธิ์',
      caseNumber: 'ทบ 222/2569',
      date: '15 ม.ค. 2569',
      court: 'ศาลทรัพย์สินทางปัญญา',
      status: 'SAVED'
    },
    {
      id: '4',
      type: 'คดีแพ่ง',
      title: 'เรียกค่าเสียหาย',
      caseNumber: 'ทบ 456/2569',
      date: '20 ม.ค. 2567',
      court: 'ศาลทรัพย์สินทางปัญญา',
      status: 'WAITING_RESULT'
    }
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Sarabun']">
      <div className="flex-1 bg-slate-50/50 px-4 pb-24 pt-0 flex flex-col">
        {/* Add Case Button */}
        <div className="py-4">
          <button 
            onClick={() => navigate('/add-case')}
            className="w-full bg-[#1d4ed8] hover:bg-blue-800 text-white py-4 rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-lg shadow-blue-900/10 active:scale-[0.98] transition-all"
          >
            <Plus size={24} strokeWidth={3} />
            <span>เพิ่มคดี</span>
          </button>
        </div>

        {/* Case List */}
        <div className="space-y-4">
          {caseHistory.map((item, index) => (
            <div key={index} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col p-6 space-y-4">
              {/* Card Header */}
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="text-lg font-black text-slate-800 leading-tight">
                    {item.type} - {item.title}
                  </h3>
                  <p className="text-slate-400 font-bold text-sm">หมายเลขคดี {item.caseNumber}</p>
                </div>
                <div className={`text-sm font-black ${item.status === 'SAVED' ? 'text-emerald-500' : 'text-amber-600'}`}>
                  {item.status === 'SAVED' ? 'บันทึกแล้ว' : 'รอกรอกผล'}
                </div>
              </div>

              {/* Details Row */}
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-slate-500">
                  <Calendar size={18} className="shrink-0 text-slate-300" />
                  <span className="font-bold text-sm">{item.date}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-500">
                  <Hammer size={18} className="shrink-0 text-slate-300" />
                  <span className="font-bold text-sm">{item.court}</span>
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-2">
                <button 
                  onClick={() => navigate(`/case-summary/${item.id}`)}
                  className="text-[#1d4ed8] font-black text-base flex items-center gap-1 hover:underline active:opacity-70 transition-all"
                >
                  <span>{item.status === 'SAVED' ? 'ดูรายละเอียด' : 'กรอกผลคดี'}</span>
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyCases;
