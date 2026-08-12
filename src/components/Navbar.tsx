import React from 'react';
import {
  MessageSquare,
  Building,
  FileText,
  Ticket,
  BarChart3,
  Globe,
  Volume2,
  VolumeX,
  Smartphone,
  Sparkles,
  GraduationCap,
  Users,
  Briefcase,
  UserCheck,
  Compass,
  ShieldCheck,
  LogIn,
  User as UserIcon,
  ChevronDown
} from 'lucide-react';
import { UserRole, AuthUser } from '../types';

interface NavbarProps {
  activeTab: 'chat' | 'hub' | 'summarizer' | 'tickets' | 'admin';
  setActiveTab: (tab: 'chat' | 'hub' | 'summarizer' | 'tickets' | 'admin') => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  language: string;
  setLanguage: (lang: string) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  openChannelModal: () => void;
  currentUser: AuthUser | null;
  onOpenAuthModal: (tab?: 'student' | 'parent' | 'admin') => void;
  onOpenProfileModal: () => void;
}

export const LANGUAGES = [
  { code: 'English', label: 'English' },
  { code: 'Spanish', label: 'Español' },
  { code: 'Hindi', label: 'हिन्दी' },
  { code: 'French', label: 'Français' },
  { code: 'German', label: 'Deutsch' },
  { code: 'Mandarin', label: '中文 (Chinese)' },
  { code: 'Arabic', label: 'العربية' },
  { code: 'Japanese', label: '日本語' },
  { code: 'Telugu', label: 'తెలుగు' },
  { code: 'Tamil', label: 'தமிழ்' },
];

export const USER_ROLES: { role: UserRole; label: string; icon: React.ElementType }[] = [
  { role: 'student', label: 'IARE Student (SAMVIDH)', icon: GraduationCap },
  { role: 'parent', label: 'Parent / Guardian', icon: Users },
  { role: 'admin', label: 'Admin & Examination Authority', icon: ShieldCheck },
  { role: 'faculty', label: 'Faculty & Staff', icon: Users },
  { role: 'prospective', label: 'Prospective Student', icon: Compass },
  { role: 'recruiter', label: 'Corporate Recruiter', icon: Briefcase },
  { role: 'visitor', label: 'Campus Visitor', icon: UserCheck },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  userRole,
  setUserRole,
  language,
  setLanguage,
  soundEnabled,
  setSoundEnabled,
  openChannelModal,
  currentUser,
  onOpenAuthModal,
  onOpenProfileModal,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Top Banner / Utility Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Left: Institution Branding & Live Status */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-sky-600 text-white flex items-center justify-center font-black shadow-xs">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <span className="font-extrabold text-slate-900 tracking-tight text-sm flex items-center gap-1.5">
                IARE CampusAI <span className="text-[10px] font-bold px-1.5 py-0.2 bg-sky-100 text-sky-800 rounded">Autonomous</span>
              </span>
            </div>
          </div>
          <span className="hidden sm:inline-block text-slate-300">|</span>
          <div className="hidden md:flex items-center gap-2 text-slate-600 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Institute of Aeronautical Engineering • Hyderabad (NAAC A++)</span>
          </div>
        </div>

        {/* Right Controls: User Profile / Login Pill, Persona, Language, Audio, Multi-Channel */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Identity & Authentication Status Chip */}
          {currentUser && currentUser.isLoggedIn ? (
            <button
              id="btn-user-profile"
              onClick={onOpenProfileModal}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 font-medium transition-all shadow-2xs group"
            >
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0 ${
                  currentUser.role === 'student'
                    ? 'bg-sky-600'
                    : currentUser.role === 'parent'
                    ? 'bg-amber-600'
                    : 'bg-emerald-600'
                }`}
              >
                {currentUser.role === 'student' ? '🎓' : currentUser.role === 'parent' ? '👨‍👧' : '🛡️'}
              </div>

              <div className="flex flex-col text-left leading-tight">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold text-slate-900 max-w-[120px] sm:max-w-[160px] truncate">
                    {currentUser.displayName}
                  </span>
                  <ChevronDown className="w-3 h-3 text-slate-400 group-hover:text-slate-600 transition-colors" />
                </div>
                <span className="text-[10px] text-slate-500 font-mono">
                  {currentUser.role === 'student' && currentUser.studentData
                    ? `${currentUser.studentData.rollNo} (${currentUser.studentData.attendancePct}%)`
                    : currentUser.role === 'parent' && currentUser.parentData
                    ? `Ward: ${currentUser.parentData.wardRollNo}`
                    : 'COE / Dean Authority'}
                </span>
              </div>
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                id="btn-login-student"
                onClick={() => onOpenAuthModal('student')}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs shadow-xs transition-colors"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Student Login</span>
              </button>

              <button
                id="btn-login-parent"
                onClick={() => onOpenAuthModal('parent')}
                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 rounded-xl font-bold text-xs transition-colors"
              >
                <Users className="w-3.5 h-3.5 text-amber-700" />
                <span>Parent</span>
              </button>

              <button
                id="btn-login-admin"
                onClick={() => onOpenAuthModal('admin')}
                className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 rounded-xl font-bold text-xs transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>Admin</span>
              </button>
            </div>
          )}

          {/* Persona Selector */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
            <span className="text-[11px] font-semibold text-slate-500 px-1 hidden sm:inline">Role:</span>
            <select
              id="select-user-role"
              value={userRole}
              onChange={(e) => setUserRole(e.target.value as UserRole)}
              className="bg-transparent text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer pr-1"
            >
              {USER_ROLES.map((r) => (
                <option key={r.role} value={r.role}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          {/* Language Selector */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
            <Globe className="w-3.5 h-3.5 text-slate-500 ml-1" />
            <select
              id="select-language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer pr-1"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>

          {/* Voice/Audio Readout Toggle */}
          <button
            id="btn-toggle-sound"
            onClick={() => setSoundEnabled(!soundEnabled)}
            title={soundEnabled ? 'Disable TTS Voice Output' : 'Enable TTS Voice Output'}
            className={`p-1.5 rounded-lg border transition-colors ${
              soundEnabled
                ? 'bg-indigo-50 border-indigo-200 text-indigo-600'
                : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-600'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          {/* Multi-Channel Preview Simulator */}
          <button
            id="btn-multi-channel-modal"
            onClick={openChannelModal}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-medium transition-colors"
          >
            <Smartphone className="w-3 h-3" />
            <span className="hidden sm:inline">Channel Preview</span>
          </button>
        </div>
      </div>

      {/* Main Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex space-x-1 sm:space-x-4 overflow-x-auto py-2 scrollbar-none">
          <button
            id="nav-tab-chat"
            onClick={() => setActiveTab('chat')}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'chat'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>AI Assistant</span>
          </button>

          <button
            id="nav-tab-hub"
            onClick={() => setActiveTab('hub')}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'hub'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Building className="w-4 h-4" />
            <span>Campus Hub</span>
          </button>

          <button
            id="nav-tab-summarizer"
            onClick={() => setActiveTab('summarizer')}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'summarizer'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Circular Summarizer</span>
          </button>

          <button
            id="nav-tab-tickets"
            onClick={() => setActiveTab('tickets')}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'tickets'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Ticket className="w-4 h-4" />
            <span>Support Tickets</span>
          </button>

          <button
            id="nav-tab-admin"
            onClick={() => setActiveTab('admin')}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'admin'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span className="flex items-center gap-1.5">
              <span>Admin & Analytics</span>
              {currentUser?.role === 'admin' && (
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              )}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
};

