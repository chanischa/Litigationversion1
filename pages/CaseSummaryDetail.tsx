
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  FileText, 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  FileUp,
  ShieldCheck,
  Calendar,
  Building2,
  ChevronRight,
  X,
  Maximize2,
  Menu,
  Minus,
  Plus,
  RotateCw,
  Download,
  Printer,
  MoreVertical,
  Layers
} from 'lucide-react';

const CaseSummaryDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isUploading, setIsUploading] = useState(false);
  const [showViewer, setShowViewer] = useState(false);
  const [imgError, setImgError] = useState(false);
  const isAlreadySaved = id === '1' || id === '3' || id === '222';
  const [uploadedFile, setUploadedFile] = useState<string | null>(isAlreadySaved ? 'summary_report_final.pdf' : null);

  const handleUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setUploadedFile('summary_report_final.pdf');
      setIsUploading(false);
    }, 1200);
  };

  const fileId = "1RrHr9CPY_Bzg8Ua_bTSi9TKVsLy3e2v5";
  const thumbUrl = `https://drive.google.com/thumbnail?id=${fileId}&sz=w200`;
  const docUrl = `https://drive.google.com/file/d/${fileId}/preview`;

  return (
    <div className="min-h-full bg-slate-50/30 font-['Sarabun'] pb-20">
      <div className="max-w-md mx-auto space-y-4 pt-2">
        
        {!uploadedFile ? (
          <div className="space-y-4 animate-in fade-in duration-500 px-1">
            {/* Compact Header for Upload Mode */}
            <div className="bg-[#1a41a8] text-white rounded-[2rem] p-6 shadow-lg relative overflow-hidden">
              <div className="relative z-10 space-y-2">
                <div className="flex justify-between items-start">
                  <h2 className="text-xl font-black">หมายเลขคดี {id === '222' ? 'ทบ 222/2569' : id === '123' ? 'ทบ 123/2569' : `ทบ ${id}/2569`}</h2>
                  <ShieldCheck size={20} className="text-blue-300 opacity-50" />
                </div>
                <p className="text-blue-100 font-bold opacity-90 text-sm">คดีแพ่ง - ละเมิดลิขสิทธิ์</p>
                <div className="w-fit px-3 py-1 rounded-full text-[10px] font-black border tracking-wider bg-amber-500/20 border-amber-500/40 text-amber-300 uppercase">
                  รอการสรุปคดี
                </div>
              </div>
            </div>

            <div 
              onClick={handleUpload} 
              className="border-4 border-dashed border-slate-100 rounded-[2.5rem] bg-white p-10 flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-blue-200 hover:bg-blue-50/30 transition-all active:scale-[0.98] group shadow-sm"
            >
              <div className="w-16 h-16 bg-slate-50 text-[#1a41a8] rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform border border-slate-100">
                <FileUp size={32} />
              </div>
              <div className="text-center space-y-0.5 px-4">
                <p className="text-xl font-black text-slate-800">อัปโหลดไฟล์รายงาน</p>
                <p className="text-slate-400 font-bold text-xs">PDF, JPG, PNG (ไม่เกิน 10MB)</p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex gap-3 shadow-sm">
              <AlertCircle size={20} className="text-amber-500 shrink-0 mt-0.5" />
              <p className="text-amber-800 text-xs leading-relaxed font-bold">
                <span className="font-black">คำเตือน:</span> ข้อมูลสรุปผลคดีเป็นความลับทางราชการ โปรดตรวจสอบความถูกต้องก่อนอัปโหลด
              </p>
            </div>

            <button 
              disabled={isUploading} 
              className="w-full bg-[#1a41a8] hover:bg-blue-800 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-blue-500/10 disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              {isUploading ? (
                <>
                  <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>กำลังดำเนินการ...</span>
                </>
              ) : (
                <>
                  <Upload size={22} strokeWidth={3} />
                  <span>ยืนยันส่งสรุปผลคดี</span>
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="space-y-4 animate-in zoom-in duration-300 px-1">
            {/* Compact Success Card */}
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <div className="bg-[#ecfdf5] text-[#10b981] px-4 py-1.5 rounded-xl flex items-center gap-2 border border-[#d1fae5]">
                    <CheckCircle2 size={16} strokeWidth={3} />
                    <span className="font-black text-xs uppercase tracking-tight">บันทึกสำเร็จ</span>
                  </div>
                  <div className="w-10 h-10 bg-[#f8fafc] rounded-xl flex items-center justify-center text-slate-300 border border-slate-50">
                    <ShieldCheck size={20} />
                  </div>
                </div>

                <h3 className="text-2xl font-black text-[#1e293b] tracking-tight leading-none">
                  หมายเลขคดี ทบ 222/2569
                </h3>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 text-slate-500">
                    <Calendar size={18} className="shrink-0 text-slate-300" />
                    <span className="font-bold text-sm">วันที่: 15 ก.พ. 2569</span>
                  </div>
                  <div className="flex items-start gap-3 text-slate-500">
                    <Building2 size={18} className="shrink-0 text-slate-300 mt-0.5" />
                    <span className="font-bold text-sm leading-tight">ศาลทรัพย์สินทางปัญญาและการค้าระหว่างประเทศกลาง</span>
                  </div>
                </div>
              </div>

              {/* Compact Action Bar */}
              <div className="px-6 pb-6 pt-0 flex justify-between items-center">
                <button 
                  onClick={() => navigate('/')}
                  className="bg-[#1a41a8] hover:bg-blue-800 text-white px-8 py-3 rounded-2xl font-black text-lg shadow-lg shadow-blue-900/10 active:scale-95 transition-all"
                >
                  กลับหน้าหลัก
                </button>
                
                <button className="flex items-center gap-1 text-slate-800 font-black text-sm hover:text-blue-700 transition-colors">
                  <span>ดูรายละเอียด</span>
                  <ChevronRight size={18} strokeWidth={3} />
                </button>
              </div>
            </div>

            {/* Compact File Card */}
            <div className="bg-white border border-slate-100 rounded-[2rem] p-4 flex items-center justify-between shadow-sm transition-all hover:border-blue-100 group">
              <div className="flex items-center gap-3 min-w-0">
                <div 
                  onClick={() => setShowViewer(true)}
                  className="w-12 h-12 shrink-0 shadow-sm relative cursor-pointer group/img overflow-hidden rounded-xl border border-slate-100 bg-blue-50/50 flex items-center justify-center"
                >
                  {!imgError ? (
                    <img
                      src={thumbUrl}
                      alt="Preview"
                      className="w-full h-full object-cover transition-transform group-hover/img:scale-105"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="text-blue-600"><FileText size={20} /></div>
                  )}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                    <Maximize2 size={14} className="text-white drop-shadow-md" />
                  </div>
                </div>
                <div className="min-w-0 pr-2">
                  <p 
                    onClick={() => setShowViewer(true)}
                    className="text-sm font-bold text-slate-600 truncate cursor-pointer hover:text-blue-600 transition-colors"
                  >
                    {uploadedFile}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => {
                  setUploadedFile(null);
                  setImgError(false);
                }}
                className="text-rose-500 font-black text-[11px] text-right leading-tight hover:underline flex flex-col items-end min-w-[80px] active:scale-95 transition-transform"
              >
                <span>ลบและอัปโหลด</span>
                <span>ใหม่</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Full Document Viewer Modal */}
      {showViewer && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-[#323639] animate-in fade-in duration-300 overflow-hidden select-none">
          <header className="flex justify-between items-center px-4 py-2 bg-[#474747] text-white shadow-md z-20 h-14 md:h-12">
            <div className="flex items-center gap-4 flex-1">
              <Menu size={18} className="text-white/80 cursor-pointer hover:text-white hidden md:block" />
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium tracking-wide truncate max-w-[150px] md:max-w-xs">{uploadedFile}</span>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-3 flex-1 justify-center">
              <div className="flex items-center bg-[#292929] px-3 py-1 rounded text-[12px]">
                <span className="px-2 font-medium">1 / 1</span>
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-4 flex-1 justify-end">
              <div className="hidden md:flex items-center gap-4 px-4 border-r border-white/10">
                 <div className="flex items-center gap-2">
                    <Minus size={16} className="cursor-pointer hover:text-blue-400" />
                    <div className="bg-[#292929] px-2.5 py-0.5 rounded text-[12px] min-w-[45px] text-center font-bold">43%</div>
                    <Plus size={16} className="cursor-pointer hover:text-blue-400" />
                 </div>
                 <Layers size={16} className="cursor-pointer hover:text-blue-400" />
                 <RotateCw size={16} className="cursor-pointer hover:text-blue-400" />
              </div>
              
              <div className="flex items-center gap-3">
                <Download size={18} className="cursor-pointer hover:text-blue-400 hidden md:block" />
                <Printer size={18} className="cursor-pointer hover:text-blue-400 hidden md:block" />
                <button 
                  onClick={() => setShowViewer(false)}
                  className="p-1 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X size={22} className="text-white/80 hover:text-rose-500" />
                </button>
              </div>
            </div>
          </header>
          
          <div className="flex-1 overflow-auto flex bg-[#525659] p-0 md:p-8 scrollbar-hide">
            <div className="flex-1 flex flex-col items-center">
              <div className="w-full max-w-4xl bg-white shadow-2xl h-full min-h-[70vh]">
                <iframe
                  src={docUrl}
                  title="Document Viewer"
                  className="w-full h-full bg-white"
                  style={{ border: "none" }}
                />
              </div>
            </div>
          </div>

          <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-[110]">
             <button 
              onClick={() => setShowViewer(false)}
              className="bg-rose-600 text-white px-8 py-3 rounded-full font-black shadow-2xl flex items-center gap-2 border-2 border-white/20 active:scale-95 transition-all text-sm"
             >
               <X size={18} strokeWidth={3} />
               <span>ปิดหน้าเอกสาร</span>
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CaseSummaryDetail;
