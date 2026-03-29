
import React, { useState, useEffect } from 'react';
import { CourtType, UserRole } from '../types';
import { ICONS } from '../constants';
import { Mail, Lock, Eye, Key, ChevronDown, User as UserIcon, ArrowRight } from 'lucide-react';

interface LoginProps {
  onLogin: (role: UserRole, court: CourtType, name: string, subCourt?: string) => void;
}

const THAI_PROVINCES = [
  "กรุงเทพมหานคร", "กระบี่", "กาญจนบุรี", "กาฬสินธุ์", "กำแพงเพชร", "ขอนแก่น", "จันทบุรี", "ฉะเชิงเทรา", "ชลบุรี", "ชัยนาท", "ชัยภูมิ", "ชุมพร", "เชียงราย", "เชียงใหม่", "ตรัง", "ตราด", "ตาก", "นครนายก", "นครปฐม", "นครพนม", "นครราชสีมา", "นครศรีธรรมราช", "นครสวรรค์", "นนทบุรี", "นราธิวาส", "น่าน", "บึงกาฬ", "บุรีรัมย์", "ปทุมธานี", "ประจวบคีรีขันธ์", "ปราจีนบุรี", "ปัตตานี", "พระนครศรีอยุธยา", "พะเยา", "พังงา", "พัทลุง", "พิจิตร", "พิษณุโลก", "เพชรบุรี", "เพชรบูรณ์", "แพร่", "ภูเก็ต", "มหาสารคาม", "มุกดาหาร", "แม่ฮ่องสอน", "ยโสธร", "ยะลา", "ร้อยเอ็ด", "ระนอง", "ระยอง", "ราชบุรี", "ลพบุรี", "ลำปาง", "ลำพูน", "เลย", "ศรีสะเกษ", "สกลนคร", "สงขลา", "สตูล", "สมุทรปราการ", "สมุทรสงคราม", "สมุทรสาคร", "สระแก้ว", "สระบุรี", "สิงห์บุรี", "สุโขทัย", "สุพรรณบุรี", "สุราษฎร์ธานี", "สุรินทร์", "หนองคาย", "หนองบัวลำภู", "อ่างทอง", "อำนาจเจริญ", "อุดรธานี", "อุตรดิตถ์", "อุทัยธานี", "อุบลราชธานี", "อำนาจเจริญ"
];

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [court, setCourt] = useState<CourtType>(CourtType.JUVENILE_COURT);
  const [subCourt, setSubCourt] = useState<string>('');
  const [role, setRole] = useState<UserRole>(UserRole.JUDGE);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Reset subCourt when primary court changes
  useEffect(() => {
    if (court === CourtType.LABOUR_COURT) {
      setSubCourt('ศาลแรงงานกลาง');
    } else if (court === CourtType.JUVENILE_COURT) {
      setSubCourt('ศาลเยาวชนและครอบครัวกลาง');
    } else {
      setSubCourt('');
    }
  }, [court]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(
      role, 
      court, 
      username || (role === UserRole.ADMIN ? "เจ้าหน้าที่ สมทบ." : "ท่านผู้พิพากษาฯ"),
      subCourt
    );
  };

  const renderSubCourtSelection = () => {
    if (court === CourtType.LABOUR_COURT) {
      const labourOptions = ["ศาลแรงงานกลาง", ...Array.from({ length: 22 }, (_, i) => `ศาลแรงงานภาค ${i + 1}`)];
      return (
        <div className="space-y-1">
          <label className="block text-slate-800 font-bold text-xs ml-1 text-left">เลือกพื้นที่/ภาค</label>
          <div className="relative">
            <select 
              value={subCourt}
              onChange={(e) => setSubCourt(e.target.value)}
              className="w-full p-2.5 pl-3 pr-8 bg-sky-50 border border-sky-100 rounded-xl appearance-none focus:ring-2 focus:ring-sky-200 focus:border-sky-500 transition-all text-sky-900 font-bold text-sm truncate"
            >
              {labourOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-sky-400">
              <ChevronDown size={16} />
            </div>
          </div>
        </div>
      );
    }

    if (court === CourtType.JUVENILE_COURT) {
      const juvenileOptions = ["ศาลเยาวชนและครอบครัวกลาง", ...THAI_PROVINCES.map(p => `ศาลเยาวชนและครอบครัวจังหวัด${p}`)];
      return (
        <div className="space-y-1">
          <label className="block text-slate-800 font-bold text-xs ml-1 text-left">เลือกจังหวัด/พื้นที่</label>
          <div className="relative">
            <select 
              value={subCourt}
              onChange={(e) => setSubCourt(e.target.value)}
              className="w-full p-2.5 pl-3 pr-8 bg-sky-50 border border-sky-100 rounded-xl appearance-none focus:ring-2 focus:ring-sky-200 focus:border-sky-500 transition-all text-sky-900 font-bold text-sm truncate"
            >
              {juvenileOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-sky-400">
              <ChevronDown size={16} />
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen w-full bg-[#f8fafc] flex flex-col items-center justify-center p-6 select-none font-['Sarabun'] overflow-y-auto">
      
      {/* Top Header Section - Compact */}
      <div className="text-center mb-4 flex flex-col items-center shrink-0 w-full max-w-[420px]">
        <div className="mb-2">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Emblem_of_Court_of_Justice_Thailand.png/250px-Emblem_of_Court_of_Justice_Thailand.png"
            alt="ตราสัญลักษณ์ศาลยุติธรรม"
            className="w-16 h-16 object-contain drop-shadow-sm"
            referrerPolicy="no-referrer"
          />
        </div>
        <h1 className="text-2xl font-black text-[#1e293b] leading-tight mb-0.5 px-4 flex flex-col items-center">
          <span>แพลตฟอร์ม เพื่อพัฒนาศักยภาพ</span>
          <span className="text-[#1a41a8]">ผู้พิพากษาสมทบ</span>
        </h1>
        <p className="text-[#64748b] text-sm font-medium mt-1">กรุณาเข้าสู่ระบบเพื่อดำเนินการต่อ</p>
      </div>

      {/* Login Card - Compacted but allows sub-selection */}
      <div className="w-full max-w-[380px] bg-white rounded-[2rem] shadow-sm border border-slate-100 p-6 pt-5 flex flex-col mb-4">
        
        {/* Role Switcher - Compact */}
        <div className="flex bg-[#f1f5f9] p-1 rounded-xl mb-4 border border-slate-100">
          <button 
            type="button"
            onClick={() => setRole(UserRole.JUDGE)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg font-bold text-xs transition-all ${role === UserRole.JUDGE ? 'bg-[#1a41a8] text-white shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <UserIcon size={14} />
            <span>ผู้พิพากษาสมทบ</span>
          </button>
          <button 
            type="button"
            onClick={() => setRole(UserRole.ADMIN)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg font-bold text-xs transition-all ${role === UserRole.ADMIN ? 'bg-[#1a41a8] text-white shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <span className="text-sm">🏛️</span>
            <span>Admin</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          
          {/* Court Selection (Primary) */}
          <div className="space-y-1">
            <label className="block text-slate-800 font-bold text-xs ml-1 text-left">เลือกประเภทศาล</label>
            <div className="relative">
              <select 
                value={court}
                onChange={(e) => setCourt(e.target.value as CourtType)}
                className="w-full p-2.5 pl-3 pr-8 bg-white border border-slate-200 rounded-xl appearance-none focus:ring-2 focus:ring-blue-100 focus:border-[#1a41a8] transition-all text-slate-700 font-bold text-sm truncate"
              >
                <option value={CourtType.JUVENILE_COURT}>ศาลเยาวชนและครอบครัว</option>
                <option value={CourtType.LABOUR_COURT}>ศาลแรงงาน</option>
                <option value={CourtType.IP_COURT}>ศาลทรัพย์สินทางปัญญาฯ</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <ChevronDown size={16} />
              </div>
            </div>
          </div>

          {/* Sub-Court Selection (Conditional) */}
          {renderSubCourtSelection()}

          {/* Email */}
          <div className="space-y-1">
            <label className="block text-slate-800 font-bold text-xs ml-1 text-left">อีเมล</label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Mail size={16} />
              </div>
              <input 
                type="text" 
                placeholder="example@court.go.th"
                className="w-full p-2.5 pl-10 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-100 focus:border-[#1a41a8] transition-all text-slate-800 text-sm"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="block text-slate-800 font-bold text-xs ml-1 text-left">รหัสผ่าน</label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Lock size={16} />
              </div>
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••"
                className="w-full p-2.5 pl-10 pr-10 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-100 focus:border-[#1a41a8] transition-all text-slate-800 text-sm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <Eye size={16} />
              </button>
            </div>
          </div>

          {/* Remember & Forgot - Compact */}
          <div className="flex items-center justify-between text-[10px] pt-0.5">
            <label className="flex items-center gap-1.5 cursor-pointer text-[#64748b] font-medium">
              <input 
                type="checkbox" 
                className="w-3.5 h-3.5 rounded border-slate-300 text-[#1a41a8] focus:ring-[#1a41a8]" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>จดจำฉันไว้</span>
            </label>
            <button type="button" className="text-[#1a41a8] font-bold hover:underline">ลืมรหัสผ่าน?</button>
          </div>

          {/* Main Login Button - Compact Height */}
          <button 
            type="submit"
            className="w-full py-3 bg-[#1a41a8] hover:bg-blue-800 text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition-all mt-1"
          >
            <div className="p-1 bg-white/20 rounded-md flex items-center justify-center">
              <ArrowRight size={18} className="text-white" />
            </div>
            <span>เข้าสู่ระบบ</span>
          </button>

          {/* Divider - Very Compact */}
          <div className="relative py-1 flex items-center">
            <div className="flex-grow border-t border-slate-100"></div>
            <span className="flex-shrink mx-3 text-slate-400 text-[10px] font-medium">หรือ</span>
            <div className="flex-grow border-t border-slate-100"></div>
          </div>

          {/* OTP Button */}
          <button 
            type="button"
            className="w-full py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-50 transition-all"
          >
            <Key size={16} className="text-[#1a41a8]" />
            <span>OTP Login</span>
          </button>

          {/* LINE Contact Button */}
          <button 
            type="button" 
            className="w-full py-2.5 bg-[#22c55e] hover:bg-[#1eb054] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            <div className="bg-white/20 p-1 rounded-lg flex items-center justify-center">
               <span className="text-white scale-75">{ICONS.Chat}</span>
            </div>
            <span>ติดต่อเจ้าหน้าที่ (LINE)</span>
          </button>
        </form>
      </div>
      
      {/* Footer Info - Compact */}
      <div className="mt-2 mb-6 text-center text-[#94a3b8] text-[9px] font-bold tracking-[0.1em] uppercase shrink-0">
        Office of the Judiciary • AJ Platform
      </div>
    </div>
  );
};

export default Login;
