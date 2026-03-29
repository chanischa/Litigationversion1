
import React from 'react';
import { 
  Home, 
  Calendar, 
  BookOpen, 
  GraduationCap, 
  User, 
  LogOut, 
  ShieldAlert, 
  CheckCircle,
  FileText,
  MessageCircle,
  Phone,
  Search,
  Plus,
  ArrowLeft,
  MapPin,
  PenTool,
  Menu,
  X,
  Settings,
  Bell
} from 'lucide-react';

export const ICONS = {
  Home: <Home size={28} />,
  Calendar: <Calendar size={28} />,
  Knowledge: <BookOpen size={28} />,
  Training: <GraduationCap size={28} />,
  Profile: <User size={28} />,
  Logout: <LogOut size={24} />,
  Alert: <ShieldAlert size={20} />,
  Success: <CheckCircle size={20} />,
  Case: <FileText size={24} />,
  Chat: <MessageCircle size={24} />,
  Call: <Phone size={24} />,
  Search: <Search size={24} />,
  Add: <Plus size={24} />,
  Back: <ArrowLeft size={24} />,
  Location: <MapPin size={24} />,
  Sign: <PenTool size={24} />,
  Menu: <Menu size={32} />,
  Close: <X size={32} />,
  Settings: <Settings size={28} />,
  Notification: <Bell size={28} />,
  Logo: <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Emblem_of_Court_of_Justice_Thailand.png/250px-Emblem_of_Court_of_Justice_Thailand.png" alt="Logo" className="w-full h-full object-contain" />
};

export const COLORS = {
  primary: '#0369a1', // Sky 700
  secondary: '#f59e0b', // Amber 500
  success: '#16a34a', // Green 600
  danger: '#dc2626', // Red 600
  neutral: '#475569' // Slate 600
};
