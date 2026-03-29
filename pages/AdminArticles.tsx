
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  FileText, 
  Edit3, 
  Trash2, 
  Upload, 
  CheckCircle2,
  ChevronDown
} from 'lucide-react';

interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  author: string;
  status: 'PUBLISHED' | 'DRAFT';
}

const AdminArticles: React.FC = () => {
  const navigate = useNavigate();
  const [view, setView] = useState<'LIST' | 'FORM'>('LIST');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [articles, setArticles] = useState<Article[]>([
    { id: '1', title: 'แนวทางการเจรจาไกล่เกลี่ยในคดีแรงงาน 2567', category: 'ศาลแรงงาน', date: '10 มี.ค. 67', author: 'วิชาการศาล', status: 'PUBLISHED' },
    { id: '2', title: 'สรุปประเด็นข้อกฎหมายทรัพย์สินทางปัญญาล่าสุด', category: 'ศาลทรัพย์สินฯ', date: '08 มี.ค. 67', author: 'แอดมินระบบ', status: 'PUBLISHED' },
    { id: '3', title: 'คู่มือการบันทึกรายงานกระบวนพิจารณา', category: 'ทั่วไป', date: '01 มี.ค. 67', author: 'กองวิชาการ', status: 'DRAFT' },
  ]);

  const [formData, setFormData] = useState({
    title: '',
    category: 'ทั่วไป',
    content: '',
    status: 'PUBLISHED'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newArticle: Article = {
      id: Math.random().toString(),
      title: formData.title,
      category: formData.category,
      date: new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: '2-digit' }),
      author: 'Admin',
      status: formData.status as 'PUBLISHED' | 'DRAFT'
    };
    setArticles([newArticle, ...articles]);
    setView('LIST');
    alert('บันทึกบทความสำเร็จ');
  };

  const handleDelete = (id: string) => {
    if (confirm('คุณต้องการลบบทความนี้ใช่หรือไม่?')) {
      setArticles(articles.filter(a => a.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-['Sarabun'] animate-in fade-in duration-300">
      <div className="flex-1 p-5 max-w-4xl mx-auto w-full">
        {view === 'LIST' ? (
          <div className="space-y-6">
            {/* Search & Actions */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="text" 
                  placeholder="ค้นหาบทความ..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border-none p-4 pl-12 rounded-2xl text-slate-700 font-bold outline-none focus:ring-2 focus:ring-blue-100 transition-all shadow-sm"
                />
              </div>
              <button 
                onClick={() => setView('FORM')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all"
              >
                <Plus size={24} strokeWidth={3} />
                <span>เพิ่มบทความ</span>
              </button>
            </div>

            {/* List */}
            <div className="space-y-3">
              {articles.filter(a => a.title.includes(searchQuery)).map((article) => (
                <div key={article.id} className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex items-center justify-between group hover:border-blue-200 transition-all">
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${article.status === 'PUBLISHED' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
                      <FileText size={28} />
                    </div>
                    <div className="overflow-hidden">
                      <div className="flex items-center gap-2 mb-1">
                         <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">{article.category}</span>
                         <span className={`text-[10px] font-black px-2 py-0.5 rounded-md border ${article.status === 'PUBLISHED' ? 'text-emerald-600 bg-emerald-50 border-emerald-100' : 'text-slate-500 bg-slate-100 border-slate-200'}`}>
                           {article.status === 'PUBLISHED' ? 'เผยแพร่แล้ว' : 'ฉบับร่าง'}
                         </span>
                      </div>
                      <h3 className="text-lg font-black text-slate-800 truncate leading-tight">{article.title}</h3>
                      <p className="text-slate-400 text-xs font-bold">{article.date} • โดย {article.author}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <button className="p-3 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                      <Edit3 size={20} />
                    </button>
                    <button onClick={() => handleDelete(article.id)} className="p-3 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-6 pb-20 animate-in slide-in-from-bottom duration-500">
            <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm space-y-6">
              
              <div className="space-y-2">
                <label className="block text-slate-600 font-black text-sm ml-1">หัวข้อบทความ (Title)<span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  required
                  placeholder="เช่น คู่มือการใช้งานระบบ..."
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full bg-slate-50 border-2 border-transparent p-4 rounded-2xl font-bold text-slate-800 outline-none focus:bg-white focus:border-blue-100 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-slate-600 font-black text-sm ml-1">หมวดหมู่ (Category)</label>
                  <div className="relative">
                    <select 
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full bg-slate-50 border-2 border-transparent p-4 rounded-2xl font-bold text-slate-800 appearance-none outline-none focus:bg-white focus:border-blue-100 transition-all"
                    >
                      <option>ทั่วไป</option>
                      <option>ศาลแรงงาน</option>
                      <option>ศาลเยาวชนฯ</option>
                      <option>ศาลทรัพย์สินทางปัญญา</option>
                      <option>คู่มือปฏิบัติงาน</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-slate-600 font-black text-sm ml-1">สถานะ (Status)</label>
                  <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl">
                    <button 
                      type="button"
                      onClick={() => setFormData({...formData, status: 'PUBLISHED'})}
                      className={`flex-1 py-3 rounded-xl font-black text-sm transition-all ${formData.status === 'PUBLISHED' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      เผยแพร่ทันที
                    </button>
                    <button 
                      type="button"
                      onClick={() => setFormData({...formData, status: 'DRAFT'})}
                      className={`flex-1 py-3 rounded-xl font-black text-sm transition-all ${formData.status === 'DRAFT' ? 'bg-slate-300 text-slate-700 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      ฉบับร่าง
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-slate-600 font-black text-sm ml-1">เนื้อหาบทความ (Content)</label>
                <textarea 
                  rows={10}
                  placeholder="กรอกเนื้อหาหรือรายละเอียดบทความ..."
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  className="w-full bg-slate-50 border-2 border-transparent p-5 rounded-2xl font-medium text-slate-800 outline-none focus:bg-white focus:border-blue-100 transition-all resize-none"
                />
              </div>

              <div className="space-y-3">
                <label className="block text-slate-600 font-black text-sm ml-1">ไฟล์แนบ (PDF / Image)</label>
                <div className="border-4 border-dashed border-slate-100 rounded-[2rem] p-8 flex flex-col items-center justify-center gap-3 bg-slate-50 hover:bg-blue-50 hover:border-blue-200 transition-all cursor-pointer group">
                   <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-slate-400 group-hover:text-blue-600 shadow-sm transition-all">
                      <Upload size={32} />
                   </div>
                   <div className="text-center">
                     <p className="font-black text-slate-700">คลิกเพื่ออัปโหลดไฟล์</p>
                     <p className="text-slate-400 text-xs font-bold">PDF, JPEG, PNG (สูงสุด 10MB)</p>
                   </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                type="button"
                onClick={() => setView('LIST')}
                className="flex-1 py-5 bg-white border-2 border-slate-200 rounded-3xl font-black text-xl text-slate-500 active:scale-[0.98] transition-all"
              >
                ยกเลิก
              </button>
              <button 
                type="submit"
                className="flex-[2] py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-3xl font-black text-xl shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
              >
                <CheckCircle2 size={24} />
                <span>บันทึกบทความ</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AdminArticles;
