
import React from 'react';
import { UserProfile } from '../types';
import { Building2, Mail, Phone, MapPin, ShieldCheck, LogOut, Key, Edit2, UserRoundPen } from 'lucide-react';

interface ProfilePageProps {
  user: UserProfile;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user }) => {
  const handleEditProfile = () => {
    alert('ระบบกำลังเข้าสู่โหมดแก้ไขข้อมูลส่วนบุคคล...');
  };

  return (
    <div className="space-y-10 pb-10 font-['Sarabun'] animate-in fade-in duration-500">
      {/* Profile Header */}
      <section className="flex flex-col items-center pt-4">
        <div className="relative">
          <div className="w-36 h-36 rounded-[3rem] overflow-hidden border-4 border-white shadow-xl bg-slate-100">
            <img src="https://i.pinimg.com/736x/54/1a/2e/541a2ef55b87a5f602c3d5d5429b7469.jpg" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <button 
            onClick={handleEditProfile}
            className="absolute -bottom-1 -right-1 bg-[#1a41a8] text-white p-3 rounded-2xl shadow-lg active:scale-95 transition-all hover:bg-blue-800"
          >
            <Edit2 size={16} />
          </button>
        </div>
        <div className="text-center mt-6 space-y-1">
          <h2 className="text-2xl font-black text-slate-800">{user.name}</h2>
          <div className="flex items-center justify-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-100">
             <ShieldCheck size={14} /><span>ผู้พิพากษาสมทบ</span>
          </div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { icon: <Building2 size={20} />, label: 'ศาลที่สังกัด', value: user.region || user.courtType },
          { icon: <Mail size={20} />, label: 'อีเมลสำนักงาน', value: 'somchai@court.go.th' },
          { icon: <Phone size={20} />, label: 'เบอร์โทรศัพท์', value: '081-234-5678' },
          { icon: <MapPin size={20} />, label: 'ที่อยู่ปัจจุบัน', value: 'จตุจักร กรุงเทพฯ 10900' },
        ].map((item, i) => (
          <div key={i} className="bg-slate-50 p-6 rounded-[2rem] flex items-center gap-5 border border-slate-100 shadow-sm">
             <div className="w-12 h-12 bg-white text-[#1a41a8] rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-blue-50">
                {item.icon}
             </div>
             <div className="min-w-0">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">{item.label}</p>
                <p className="text-base font-black text-slate-700 truncate leading-tight">{item.value}</p>
             </div>
          </div>
        ))}
      </section>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3">
        <button 
          onClick={handleEditProfile}
          className="w-full bg-[#1a41a8] text-white py-5 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 shadow-lg hover:bg-blue-800 active:scale-95 transition-all"
        >
          <UserRoundPen size={24} />
          <span>แก้ไขข้อมูลส่วนตัว</span>
        </button>
        
        <button className="w-full bg-white border-2 border-slate-100 text-slate-700 py-5 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 active:scale-95 transition-all hover:bg-slate-50">
          <Key size={24} className="text-[#1a41a8]" />
          <span>เปลี่ยนรหัสผ่าน</span>
        </button>

        <button 
          onClick={() => window.location.reload()} 
          className="w-full bg-rose-50 text-rose-600 border border-rose-100 py-5 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 active:bg-rose-100 transition-all"
        >
          <LogOut size={24} />
          <span>ออกจากระบบ</span>
        </button>
      </div>

      <div className="pt-4 text-center">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Platform Version 2.4.0</p>
      </div>
    </div>
  );
};

export default ProfilePage;
