
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Search, 
  Calendar, 
  Clock, 
  MapPin, 
  Building2, 
  CheckCircle2, 
  Circle,
  BookOpen,
  Briefcase,
  Users,
  Brain,
  ShieldCheck,
  Zap,
  Gavel
} from 'lucide-react';
import { UserProfile, CourtType } from '../types';

type Status = 'AVAILABLE' | 'REGISTERED' | 'JOINED';
type Category = 'MANDATORY' | 'VOLUNTARY' | 'QUIZ';

interface Course {
  id: string;
  title: string;
  category: Category;
  date: string;
  time: string;
  location: string;
  org: string;
  hours: number;
  status: Status;
  isVoluntary: boolean;
  courtTypes: CourtType[];
}

interface AvailableTrainingProps {
  user: UserProfile;
}

const AvailableTraining: React.FC<AvailableTrainingProps> = ({ user }) => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('ทั้งหมด');

  const filters = ['ทั้งหมด', 'ภาคบังคับ', 'ภาคสมัครใจ', 'ลงทะเบียนแล้ว', 'แบบทดสอบ'];

  const allCourses: Course[] = useMemo(() => [
    // ศาลทรัพย์สินทางปัญญาฯ - ภาคบังคับ
    {
      id: 'ip-m1',
      title: 'กฎหมายทรัพย์สินทางปัญญา (Basic IP and International Trade Law)',
      category: 'MANDATORY',
      date: '15-16 พ.ค. 2568',
      time: '09:00 - 16:30 น.',
      location: 'หอประชุมศาลยุติธรรม',
      org: 'สถาบันพัฒนาข้าราชการฝ่ายตุลาการ',
      hours: 12,
      status: 'AVAILABLE',
      isVoluntary: false,
      courtTypes: [CourtType.IP_COURT]
    },
    {
      id: 'ip-m2',
      title: 'กฎหมายทรัพย์สินทางปัญญาขั้นสูง (Advanced IP Law)',
      category: 'MANDATORY',
      date: '20 พ.ค. 2568',
      time: '09:00 - 12:00 น.',
      location: 'Online (Zoom)',
      org: 'กองวิชาการศาลทรัพย์สินฯ',
      hours: 3,
      status: 'AVAILABLE',
      isVoluntary: false,
      courtTypes: [CourtType.IP_COURT]
    },
    {
      id: 'ip-m3',
      title: 'กฎหมายการค้าระหว่างประเทศ และหลักการ WTO',
      category: 'MANDATORY',
      date: '22 พ.ค. 2568',
      time: '13:00 - 16:00 น.',
      location: 'ห้องประชุม บรรยาย 1',
      org: 'สำนักงานศาลยุติธรรม',
      hours: 3,
      status: 'REGISTERED',
      isVoluntary: false,
      courtTypes: [CourtType.IP_COURT]
    },
    // ศาลทรัพย์สินทางปัญญาฯ - ภาคสมัครใจ
    {
      id: 'ip-v1',
      title: 'การปรับตัวต่อเทคโนโลยีใหม่ AI, Blockchain และ Digital Trade',
      category: 'VOLUNTARY',
      date: '1 มิ.ย. 2568',
      time: '09:00 - 16:00 น.',
      location: 'ห้องสัมมนาวิชาการ',
      org: 'ศูนย์วิจัยกฎหมาย',
      hours: 6,
      status: 'AVAILABLE',
      isVoluntary: true,
      courtTypes: [CourtType.IP_COURT]
    },

    // ศาลเยาวชนฯ - ภาคบังคับ
    {
      id: 'juv-m1',
      title: 'ความรู้เบื้องต้นเกี่ยวกับ พรบ.ศาลเยาวชนและครอบครัว พ.ศ. 2553',
      category: 'MANDATORY',
      date: '18 พ.ค. 2568',
      time: '09:00 - 16:30 น.',
      location: 'ห้องประชุมศาลเยาวชนกลาง',
      org: 'สำนักอำนวยการศาลเยาวชนฯ',
      hours: 6,
      status: 'AVAILABLE',
      isVoluntary: false,
      courtTypes: [CourtType.JUVENILE_COURT]
    },
    {
      id: 'juv-m2',
      title: 'การใช้หลักจิตวิทยาในการแก้ไขพฤติกรรมเด็กและเยาวชน',
      category: 'MANDATORY',
      date: '20 พ.ค. 2568',
      time: '09:00 - 16:00 น.',
      location: 'ศูนย์เรียนรู้ทางจิตวิทยา',
      org: 'กองจิตวิทยาและสังคมสงเคราะห์',
      hours: 6,
      status: 'AVAILABLE',
      isVoluntary: false,
      courtTypes: [CourtType.JUVENILE_COURT]
    },
    // ศาลเยาวชนฯ - ภาคสมัครใจ
    {
      id: 'juv-v1',
      title: 'ทักษะการเจรจาไกล่เกลี่ยและการประนีประนอมคดีครอบครัว',
      category: 'VOLUNTARY',
      date: '5 มิ.ย. 2568',
      time: '13:00 - 16:00 น.',
      location: 'ห้องไกล่เกลี่ยชั้น 2',
      org: 'ศูนย์ประนีประนอมคดีครอบครัว',
      hours: 3,
      status: 'AVAILABLE',
      isVoluntary: true,
      courtTypes: [CourtType.JUVENILE_COURT]
    },

    // ศาลแรงงาน - ภาคบังคับ
    {
      id: 'lab-m1',
      title: 'ความรู้พื้นฐานด้านกฎหมายแรงงาน (พรบ.แรงงานสัมพันธ์, คุ้มครองแรงงาน)',
      category: 'MANDATORY',
      date: '10 มิ.ย. 2568',
      time: '09:00 - 16:30 น.',
      location: 'ห้องประชุมใหญ่ศาลแรงงาน',
      org: 'สำนักงานศาลแรงงานกลาง',
      hours: 6,
      status: 'AVAILABLE',
      isVoluntary: false,
      courtTypes: [CourtType.LABOUR_COURT]
    },
    {
      id: 'lab-m2',
      title: 'จริยธรรมของข้าราชการตุลาการในการปฎิบัติหน้าที่ผู้พิพากษาสมทบ',
      category: 'MANDATORY',
      date: '12 มิ.ย. 2568',
      time: '09:00 - 12:00 น.',
      location: 'Online Meeting',
      org: 'คณะกรรมการตุลาการศาลแรงงาน',
      hours: 3,
      status: 'AVAILABLE',
      isVoluntary: false,
      courtTypes: [CourtType.LABOUR_COURT]
    },
    // ศาลแรงงาน - ภาคสมัครใจ
    {
      id: 'lab-v1',
      title: 'จิตวิทยาแรงงานและผลกระทบทางสังคมของข้อพิพาทแรงงาน',
      category: 'VOLUNTARY',
      date: '20 มิ.ย. 2568',
      time: '13:00 - 16:00 น.',
      location: 'ห้องสัมมนา 3',
      org: 'หน่วยงานวิจัยแรงงาน',
      hours: 3,
      status: 'AVAILABLE',
      isVoluntary: true,
      courtTypes: [CourtType.LABOUR_COURT]
    },

    // Quizzes for all
    {
      id: 'qz-1',
      title: 'แบบทดสอบหลังการอบรม (Quiz) - ภาคความรู้กฎหมาย',
      category: 'QUIZ',
      date: 'เปิดตลอดเวลา',
      time: 'ประมาณ 20 นาที',
      location: 'Digital Testing Platform',
      org: 'ฝ่ายประเมินผล',
      hours: 0,
      status: 'AVAILABLE',
      isVoluntary: true,
      courtTypes: [CourtType.IP_COURT, CourtType.JUVENILE_COURT, CourtType.LABOUR_COURT]
    }
  ], []);

  const filteredCourses = allCourses.filter(course => {
    // First, filter by user's court type
    if (!course.courtTypes.includes(user.courtType)) return false;

    // Then apply UI filters
    if (activeFilter === 'ทั้งหมด') return true;
    if (activeFilter === 'ภาคบังคับ') return !course.isVoluntary && course.category !== 'QUIZ';
    if (activeFilter === 'ภาคสมัครใจ') return course.isVoluntary && course.category !== 'QUIZ';
    if (activeFilter === 'ลงทะเบียนแล้ว') return course.status === 'REGISTERED';
    if (activeFilter === 'แบบทดสอบ') return course.category === 'QUIZ';
    return true;
  });

  const getCategoryIcon = (cat: Category) => {
    switch (cat) {
      case 'MANDATORY': return <ShieldCheck size={16} />;
      case 'VOLUNTARY': return <Zap size={16} />;
      case 'QUIZ': return <Gavel size={16} />;
    }
  };

  const getCategoryLabel = (cat: Category) => {
    switch (cat) {
      case 'MANDATORY': return 'เนื้อหาหลัก';
      case 'VOLUNTARY': return 'เสริมทักษะ';
      case 'QUIZ': return 'ประเมินผล';
    }
  };

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-300">
      
      {/* Filter Tabs - Efficient spacing */}
      <div className="overflow-x-auto no-scrollbar pb-2">
        <div className="flex gap-2 min-w-max px-1">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-2xl font-black text-xs transition-all whitespace-nowrap border ${
                activeFilter === filter 
                  ? 'bg-[#1a41a8] text-white border-[#1a41a8] shadow-md' 
                  : 'bg-white text-slate-500 border-slate-100 hover:bg-slate-50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Course List */}
      <div className="space-y-4">
        {filteredCourses.map(course => (
          <div key={course.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-6 space-y-4 transition-all hover:border-blue-100">
            {/* Top Row: Status & Type */}
            <div className="flex justify-between items-start">
              <div className="flex flex-wrap gap-2">
                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                  course.category === 'MANDATORY' ? 'bg-blue-50 text-[#1a41a8]' : 
                  course.category === 'VOLUNTARY' ? 'bg-amber-50 text-amber-700' :
                  'bg-emerald-50 text-emerald-700'
                }`}>
                  {course.category === 'MANDATORY' ? 'ภาคบังคับ' : 
                   course.category === 'VOLUNTARY' ? 'ภาคสมัครใจ' : 'แบบทดสอบ'}
                </span>
                
                <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black border ${
                  course.status === 'AVAILABLE' ? 'text-blue-500 bg-white border-blue-100' : 
                  course.status === 'REGISTERED' ? 'text-amber-600 bg-amber-50 border-amber-100' : 
                  'text-slate-400 bg-slate-50 border-slate-100'
                }`}>
                  {course.status === 'AVAILABLE' ? <Circle size={6} fill="currentColor" /> : 
                   course.status === 'JOINED' ? <CheckCircle2 size={12} /> : <Circle size={6} fill="currentColor" />}
                  <span>
                    {course.status === 'AVAILABLE' ? 'เปิดรับสมัคร' : 
                     course.status === 'REGISTERED' ? 'ลงทะเบียนแล้ว' : 'เข้าร่วมแล้ว'}
                  </span>
                </div>
              </div>
              {course.hours > 0 && (
                <span className="text-slate-400 font-black text-xs bg-slate-50 px-2 py-1 rounded-md">{course.hours} ชม.</span>
              )}
            </div>

            {/* Title */}
            <h3 className="text-lg font-black text-slate-800 leading-tight">
              {course.title}
            </h3>

            {/* Details Grid - More compact */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-4 pt-1">
              <div className="flex items-center gap-3 text-slate-500">
                <Calendar size={16} className="shrink-0 text-slate-300" />
                <span className="font-bold text-xs">{course.date}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-500">
                <Clock size={16} className="shrink-0 text-slate-300" />
                <span className="font-bold text-xs">{course.time}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-500">
                <MapPin size={16} className="shrink-0 text-slate-300" />
                <span className="font-bold text-xs leading-tight truncate">{course.location}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-500">
                <Building2 size={16} className="shrink-0 text-slate-300" />
                <span className="font-bold text-xs truncate">{course.org}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-2">
              {course.status === 'AVAILABLE' ? (
                <button className="flex-[3] bg-[#1a41a8] hover:bg-blue-800 text-white py-3.5 rounded-2xl font-black text-sm shadow-md active:scale-[0.98] transition-all">
                  ลงทะเบียนเข้าร่วม
                </button>
              ) : (
                <button className="flex-[3] bg-slate-100 text-slate-400 py-3.5 rounded-2xl font-black text-sm cursor-not-allowed border border-slate-200">
                  ลงทะเบียนแล้ว
                </button>
              )}
              <button className="flex-1 bg-white border border-slate-200 text-slate-600 py-3.5 rounded-2xl font-black text-sm hover:bg-slate-50 active:scale-[0.98] transition-all">
                รายละเอียด
              </button>
            </div>
          </div>
        ))}

        {filteredCourses.length === 0 && (
          <div className="py-24 text-center text-slate-300 space-y-4">
            <Search className="mx-auto opacity-10" size={64} />
            <div className="space-y-1">
              <p className="font-black text-lg">ไม่พบรายการอบรม</p>
              <p className="font-bold text-sm text-slate-400">กรุณาเลือกศาลที่สังกัดในการเข้าสู่ระบบครั้งหน้าให้ถูกต้อง</p>
            </div>
          </div>
        )}
      </div>

      {/* Info Notice */}
      <div className="bg-blue-50 border border-blue-100 rounded-3xl p-5 flex gap-4 items-start">
        <div className="w-10 h-10 bg-white text-blue-600 rounded-xl flex items-center justify-center shrink-0 shadow-sm">
          <Brain size={20} />
        </div>
        <div>
          <h4 className="font-black text-blue-800 text-sm mb-0.5">ระบบประเมินผลอัตโนมัติ</h4>
          <p className="text-blue-600/70 text-xs font-bold leading-relaxed">
            เมื่อท่านอบรมครบตามกำหนดเวลา ท่านสามารถทำแบบทดสอบ (Quiz) เพื่อสะสมชั่วโมงและรับเกียรติบัตรผ่านระบบได้ทันที
          </p>
        </div>
      </div>
    </div>
  );
};

export default AvailableTraining;
