
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Home from './pages/Home';
import Duty from './pages/Duty';
import MyCases from './pages/MyCases';
import AddCase from './pages/AddCase';
import Training from './pages/Training';
import AvailableTraining from './pages/AvailableTraining';
import TrainingHistory from './pages/TrainingHistory';
import CaseLibrary from './pages/CaseLibrary';
import Support from './pages/Support';
import LeaveRequestPage from './pages/LeaveRequestPage';
import ProfilePage from './pages/ProfilePage';
import CaseSummaryDetail from './pages/CaseSummaryDetail';
import AdminArticles from './pages/AdminArticles';
import Activities from './pages/Activities';
import { UserProfile, UserRole, CourtType } from './types';
import { BookOpenText, Users, CalendarCheck, FileBadge, ChevronLeft, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ResignPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen p-6 space-y-6">
      <div className="flex items-center gap-2">
        <button onClick={() => navigate(-1)} className="p-2 text-slate-700">
          <ChevronLeft size={28} />
        </button>
        <h1 className="text-2xl font-black text-slate-800">แจ้งลาออก</h1>
      </div>
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6 text-center">
        <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto">
          <ShieldAlert size={40} />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-black text-slate-800">ยืนยันการแจ้งลาออก</h2>
          <p className="text-slate-500 font-medium">การดำเนินการนี้จะส่งคำขอไปยังฝ่ายบริหารศาลยุติธรรม โปรดระบุเหตุผลในการลาออก</p>
        </div>
        <textarea 
          placeholder="ระบุเหตุผลในการลาออก..."
          className="w-full bg-slate-50 border-2 border-transparent p-4 rounded-2xl font-medium text-slate-800 outline-none focus:bg-white focus:border-rose-100 transition-all resize-none h-40"
        />
        <button 
          onClick={() => { alert('ส่งคำขอลาออกเรียบร้อยแล้ว'); navigate('/'); }}
          className="w-full py-5 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl font-black text-xl shadow-lg shadow-rose-500/20 active:scale-[0.98] transition-all"
        >
          ส่งคำขอลาออก
        </button>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);

  const handleLogin = (role: UserRole, court: CourtType, name: string, subCourt?: string) => {
    setUser({
      id: '1',
      name: name,
      courtType: court,
      region: subCourt,
      trainingHoursRequired: 24,
      trainingHoursCompleted: 15,
      role: role
    });
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <Layout userRole={user.role} userName={user.name}>
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/duty" element={<Duty />} />
          <Route path="/my-cases" element={<MyCases />} />
          <Route path="/add-case" element={<AddCase />} />
          <Route path="/case-summary/:id" element={<CaseSummaryDetail />} />
          <Route path="/leave" element={<LeaveRequestPage />} />
          <Route path="/resign" element={<ResignPage />} />
          <Route path="/training" element={<Training />} />
          <Route path="/available-training" element={<AvailableTraining user={user} />} />
          <Route path="/training-history" element={<TrainingHistory />} />
          <Route path="/cases" element={<CaseLibrary user={user} />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/support" element={<Support />} />
          <Route path="/profile" element={<ProfilePage user={user} />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={
            <div className="space-y-8 animate-in fade-in duration-500">
              <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-black text-slate-800">แผงควบคุมแอดมิน</h1>
                <p className="text-slate-500 font-bold">จัดการข้อมูลและระบบสารสนเทศ</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link to="/admin-articles" className="bg-white p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all group">
                   <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <BookOpenText size={32} />
                   </div>
                   <h3 className="text-2xl font-black text-slate-800 mb-2">จัดการบทความ</h3>
                   <p className="text-slate-500 font-medium">อัปโหลดบทความวิชาการ และคู่มือปฏิบัติงาน</p>
                </Link>

                <div className="bg-white p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-sm opacity-60 cursor-not-allowed">
                   <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                      <Users size={32} />
                   </div>
                   <h3 className="text-2xl font-black text-slate-800 mb-2">จัดการสมาชิก</h3>
                   <p className="text-slate-500 font-medium">จัดการบัญชีรายชื่อผู้พิพากษาสมทบ</p>
                </div>

                <div className="bg-white p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-sm opacity-60 cursor-not-allowed">
                   <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                      <CalendarCheck size={32} />
                   </div>
                   <h3 className="text-2xl font-black text-slate-800 mb-2">จัดการการอบรม</h3>
                   <p className="text-slate-500 font-medium">เปิดคอร์สใหม่ และตรวจสอบการเข้าอบรม</p>
                </div>

                <div className="bg-white p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-sm opacity-60 cursor-not-allowed">
                   <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mb-6">
                      <FileBadge size={32} />
                   </div>
                   <h3 className="text-2xl font-black text-slate-800 mb-2">ตรวจสอบสรุปคดี</h3>
                   <p className="text-slate-500 font-medium">อนุมัติการแชร์คดีเข้าสู่คลังคดีกลาง</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                 <h3 className="text-xl font-bold text-slate-800 mb-4">รายงานระบบล่าสุด</h3>
                 <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                      <span className="font-bold text-slate-600">สถิติผู้ใช้งานวันนี้</span>
                      <span className="font-black text-blue-600">128 ท่าน</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                      <span className="font-bold text-slate-600">คำขอลาคงค้าง</span>
                      <span className="font-black text-amber-600">5 รายการ</span>
                    </div>
                 </div>
              </div>
            </div>
          } />
          
          <Route path="/admin-articles" element={<AdminArticles />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
