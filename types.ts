
export enum CourtType {
  IP_COURT = 'ศาลทรัพย์สินทางปัญญาและการค้าระหว่างประเทศกลาง',
  LABOUR_COURT = 'ศาลแรงงาน',
  JUVENILE_COURT = 'ศาลเยาวชนและครอบครัว'
}

export enum UserRole {
  JUDGE = 'JUDGE',
  ADMIN = 'ADMIN'
}

export interface UserProfile {
  id: string;
  name: string;
  courtType: CourtType;
  region?: string;
  trainingHoursRequired: number;
  trainingHoursCompleted: number;
  role: UserRole;
}

export interface DutyShift {
  id: string;
  date: string;
  timeSlot: string;
  courtRoom: string;
  caseCount: number;
  status: 'UPCOMING' | 'COMPLETED' | 'LEAVE_REQUESTED' | 'CANCELLED';
}

export interface CaseRecord {
  id: string;
  category: 'Criminal' | 'Juvenile' | 'Labour' | 'Family' | 'Narcotics';
  caseNumber: string;
  summary: string;
  verdict: string;
  lessonLearned: string;
  isShared: boolean;
  isApproved: boolean;
  authorName?: string;
}

export interface Training {
  id: string;
  title: string;
  date: string;
  location: string;
  hours: number;
  status: 'REGISTERED' | 'CHECKED_IN' | 'COMPLETED';
}

export interface LeaveRequest {
  id: string;
  dutyDate: string;
  reason: string;
  attachmentUrl?: string;
  signature: string; // base64
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}
