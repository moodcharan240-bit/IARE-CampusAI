import React, { useState } from 'react';
import {
  X,
  User,
  GraduationCap,
  Users,
  ShieldCheck,
  Award,
  BookOpen,
  Calendar,
  Phone,
  Mail,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Download,
  Bus,
  Home,
  Code,
  DollarSign,
  TrendingUp,
  LogOut,
  Sparkles,
  ChevronRight,
  Send,
  MessageSquare
} from 'lucide-react';
import { AuthUser } from '../types';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: AuthUser | null;
  onLogout: () => void;
  onSwitchAccount: () => void;
  onAskBot: (question: string) => void;
  onOpenUploadModal?: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  user,
  onLogout,
  onSwitchAccount,
  onAskBot,
  onOpenUploadModal,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'academics' | 'mentor' | 'quick_tools'>('overview');
  const [downloadingHallTicket, setDownloadingHallTicket] = useState(false);
  const [hallTicketSuccess, setHallTicketSuccess] = useState(false);
  const [parentMessage, setParentMessage] = useState('');
  const [parentMessageSent, setParentMessageSent] = useState(false);

  if (!isOpen || !user) return null;

  const handleDownloadHallTicket = () => {
    setDownloadingHallTicket(true);
    setTimeout(() => {
      setDownloadingHallTicket(false);
      setHallTicketSuccess(true);
      setTimeout(() => setHallTicketSuccess(false), 4000);
    }, 1200);
  };

  const handleSendParentInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentMessage.trim()) return;
    setParentMessageSent(true);
    setTimeout(() => {
      setParentMessage('');
      setParentMessageSent(false);
    }, 3500);
  };

  const isStudent = user.role === 'student' && user.studentData;
  const isParent = user.role === 'parent' && user.parentData;
  const isAdmin = user.role === 'admin' && user.adminData;

  const student = user.studentData;
  const parent = user.parentData;
  const admin = user.adminData;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div
        id="user-profile-modal"
        className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Top Header Card */}
        <div className="px-6 pt-6 pb-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-13 h-13 rounded-2xl bg-indigo-600 border-2 border-white/20 text-white flex items-center justify-center font-bold text-xl shadow-lg">
                {isStudent && <GraduationCap className="w-7 h-7" />}
                {isParent && <Users className="w-7 h-7" />}
                {isAdmin && <ShieldCheck className="w-7 h-7 text-emerald-400" />}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-extrabold text-white tracking-tight">
                    {user.displayName}
                  </h3>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      isStudent
                        ? 'bg-sky-500/20 text-sky-300 border-sky-400/30'
                        : isParent
                        ? 'bg-amber-500/20 text-amber-300 border-amber-400/30'
                        : 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'
                    }`}
                  >
                    {isStudent ? 'SAMVIDH Student' : isParent ? 'Verified Parent' : 'Admin Authority'}
                  </span>
                </div>

                <p className="text-xs text-slate-300 mt-0.5">
                  {isStudent && `${student?.rollNo} • ${student?.department} (Sem ${student?.semester})`}
                  {isParent && `Parent of ${parent?.wardName} (${parent?.wardRollNo}) • ${parent?.wardDepartment}`}
                  {isAdmin && `${admin?.designation} • ${admin?.department}`}
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={onSwitchAccount}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-semibold transition-colors"
              >
                Switch Account
              </button>
              <button
                onClick={onLogout}
                title="Sign Out"
                className="p-1.5 bg-rose-500/20 hover:bg-rose-500/40 text-rose-300 border border-rose-500/30 rounded-xl transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* ================= STUDENT PROFILE VIEW ================= */}
          {isStudent && student && (
            <div className="space-y-5">
              {/* 4 Metric Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl">
                  <span className="text-[11px] font-semibold text-slate-500 block">Attendance</span>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span
                      className={`text-xl font-extrabold font-mono ${
                        student.attendancePct >= 75 ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {student.attendancePct}%
                    </span>
                    <span className="text-[10px] text-slate-400">Min 75%</span>
                  </div>
                  <span
                    className={`text-[10px] font-semibold mt-1 inline-block ${
                      student.attendancePct >= 75 ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {student.attendancePct >= 75 ? '✓ Exam Eligible' : '⚠ Condonation Required'}
                  </span>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl">
                  <span className="text-[11px] font-semibold text-slate-500 block">Cumulative CGPA</span>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="text-xl font-extrabold text-indigo-600 font-mono">{student.cgpa}</span>
                    <span className="text-[10px] text-slate-400">/ 10.0</span>
                  </div>
                  <span className="text-[10px] font-semibold text-indigo-700 mt-1 inline-block">
                    First Class with Distinction
                  </span>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl">
                  <span className="text-[11px] font-semibold text-slate-500 block">BuildIT Coding Rank</span>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="text-xl font-extrabold text-amber-600 font-mono">#{student.buildItRank}</span>
                    <span className="text-[10px] text-slate-400 font-mono">({student.buildItScore} pts)</span>
                  </div>
                  <span className="text-[10px] font-semibold text-amber-700 mt-1 inline-block">
                    Top 5% Tier-1 Coder
                  </span>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl">
                  <span className="text-[11px] font-semibold text-slate-500 block">Semester Fee</span>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="text-sm font-extrabold text-slate-900">{student.feeStatus}</span>
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-700 mt-1 inline-block">
                    {student.feeDueAmount}
                  </span>
                </div>
              </div>

              {/* CIE Marks Summary Table */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-indigo-600" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      Continuous Internal Evaluation (CIE) Marks • SAMVIDH Sync
                    </h4>
                  </div>
                  <a
                    href="https://samvidh.iare.ac.in"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] font-bold text-indigo-600 hover:underline flex items-center gap-1"
                  >
                    <span>View Official Grade Sheet</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-400 font-semibold text-[11px]">
                        <th className="pb-2">Course Name</th>
                        <th className="pb-2">Code</th>
                        <th className="pb-2 text-center">CIE-1 (/30)</th>
                        <th className="pb-2 text-center">CIE-2 (/30)</th>
                        <th className="pb-2 text-center">Assign (/10)</th>
                        <th className="pb-2 text-right">Total (/40)</th>
                        <th className="pb-2 text-right">Attd %</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {student.cieMarksSummary.map((c, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="py-2.5 font-medium text-slate-900">{c.subject}</td>
                          <td className="py-2.5 font-mono text-slate-500">{c.code}</td>
                          <td className="py-2.5 text-center font-mono">{c.cie1}</td>
                          <td className="py-2.5 text-center font-mono">{c.cie2}</td>
                          <td className="py-2.5 text-center font-mono">{c.assignment}</td>
                          <td className="py-2.5 text-right font-mono font-bold text-indigo-600">{c.totalCie}</td>
                          <td className="py-2.5 text-right font-mono font-semibold text-emerald-600">{c.attendance}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* SEE Hall Ticket & Mentor Card */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 bg-indigo-50/70 border border-indigo-100 rounded-2xl flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-indigo-950">SEE Exam Hall Ticket</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full">
                        Autumn 2026 Ready
                      </span>
                    </div>
                    <p className="text-xs text-indigo-800/80 mt-1">
                      Hall ticket generated for B.Tech Semester {student.semester} examinations.
                    </p>
                  </div>

                  <button
                    onClick={handleDownloadHallTicket}
                    disabled={downloadingHallTicket}
                    className="mt-3 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                  >
                    {downloadingHallTicket ? (
                      <span>Generating PDF...</span>
                    ) : hallTicketSuccess ? (
                      <span className="text-emerald-200">✓ Hall Ticket Downloaded</span>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        <span>Download Official Hall Ticket</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-800">Faculty Advisor / Mentor</span>
                    <h5 className="text-xs font-semibold text-indigo-600 mt-1">{student.mentorName}</h5>
                    <p className="text-[11px] text-slate-500 mt-0.5">Cabin: APJ Kalam Block, 3rd Floor</p>
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    <a
                      href={`tel:${student.mentorPhone}`}
                      className="flex-1 py-1.5 px-2 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 text-center flex items-center justify-center gap-1"
                    >
                      <Phone className="w-3 h-3 text-emerald-600" />
                      <span>Call Mentor</span>
                    </a>
                    <a
                      href={`mailto:${student.mentorEmail}`}
                      className="flex-1 py-1.5 px-2 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 text-center flex items-center justify-center gap-1"
                    >
                      <Mail className="w-3 h-3 text-indigo-600" />
                      <span>Email</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= PARENT VIEW ================= */}
          {isParent && parent && (
            <div className="space-y-5">
              {/* Linked Ward Info Banner */}
              <div className="p-4 bg-amber-50/80 border border-amber-200/80 rounded-2xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center font-bold text-base">
                    🎓
                  </div>
                  <div>
                    <span className="text-xs font-bold text-amber-950">Ward: {parent.wardName}</span>
                    <p className="text-xs text-amber-800 font-mono">
                      {parent.wardRollNo} • {parent.wardDepartment} (Sem {parent.wardSemester})
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-emerald-700 block">Attendance: {parent.wardAttendancePct}%</span>
                  <span className="text-[10px] text-slate-500 font-mono">CGPA: {parent.wardCgpa}</span>
                </div>
              </div>

              {/* 3 Metric Cards for Parents */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl">
                  <span className="text-[11px] font-semibold text-slate-500 block">Attendance Status</span>
                  <span className="text-lg font-bold text-emerald-600 mt-1 block font-mono">
                    {parent.wardAttendancePct}%
                  </span>
                  <span className="text-[10px] text-slate-600 mt-0.5 block">Regular & Eligible for SEE Exams</span>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl">
                  <span className="text-[11px] font-semibold text-slate-500 block">Fee Balance</span>
                  <span className="text-lg font-bold text-slate-900 mt-1 block">
                    {parent.wardFeeDue}
                  </span>
                  <a
                    href="https://samvidh.iare.ac.in"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[10px] text-indigo-600 font-semibold hover:underline mt-0.5 inline-block"
                  >
                    View Payment Receipts →
                  </a>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl">
                  <span className="text-[11px] font-semibold text-slate-500 block">Transport / Hostel</span>
                  <span className="text-xs font-bold text-slate-800 mt-1 block">
                    {parent.wardBusRoute || parent.wardHostelBlock || 'Day Scholar'}
                  </span>
                  <span className="text-[10px] text-emerald-700 mt-0.5 block">✓ Verified Daily Check-In</span>
                </div>
              </div>

              {/* Faculty Mentor Hotline Card */}
              <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Ward's Designated Faculty Mentor
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 mt-0.5">{parent.wardMentorName}</h4>
                  <p className="text-xs text-slate-500">Available Mon-Sat 10:00 AM - 4:00 PM for Parent Consultations</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`tel:${parent.wardMentorPhone}`}
                    className="py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Mentor</span>
                  </a>
                  <a
                    href={`mailto:${parent.wardMentorEmail}`}
                    className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email</span>
                  </a>
                </div>
              </div>

              {/* Direct Parent Concern Box */}
              <form onSubmit={handleSendParentInquiry} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-indigo-600" />
                    <span>Submit Parent Inquiry / Leave Intimation</span>
                  </h4>
                  <span className="text-[10px] text-slate-400">Direct to HOD & Mentor</span>
                </div>

                <textarea
                  rows={2}
                  value={parentMessage}
                  onChange={(e) => setParentMessage(e.target.value)}
                  placeholder="Enter any inquiry regarding your ward's attendance, hostel leave, or academic progress..."
                  className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />

                <div className="flex items-center justify-between">
                  {parentMessageSent ? (
                    <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Message delivered to {parent.wardMentorName}
                    </span>
                  ) : <span />}

                  <button
                    type="submit"
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send to Administration</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* ================= ADMIN VIEW ================= */}
          {isAdmin && admin && (
            <div className="space-y-5">
              {/* Admin Security Banner */}
              <div className="p-4 bg-emerald-50/90 border border-emerald-200 rounded-2xl flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-600" />
                    <h4 className="text-sm font-bold text-emerald-950">{admin.designation}</h4>
                  </div>
                  <p className="text-xs text-emerald-800 mt-1">
                    Autonomous Command Session: <span className="font-mono">{admin.sessionToken}</span>
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-600 text-white rounded-md">
                    2FA Verified
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono block mt-1">{admin.ipAddress}</span>
                </div>
              </div>

              {/* Administrative Permissions Grid */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
                  Assigned Administrative Capabilities
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {admin.permissions.map((p, i) => (
                    <div key={i} className="p-2 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="font-mono text-[11px] text-slate-700">{p}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Admin Tools Shortcuts */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => {
                    onClose();
                    if (onOpenUploadModal) onOpenUploadModal();
                  }}
                  className="p-3 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 rounded-2xl text-left transition-colors"
                >
                  <span className="text-xs font-bold text-indigo-900 block">Upload Official Doc</span>
                  <span className="text-[10px] text-indigo-600 mt-0.5 block">Timetables & Circulars</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onAskBot('Show list of students requiring attendance condonation approval for SEE exams');
                  }}
                  className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-2xl text-left transition-colors"
                >
                  <span className="text-xs font-bold text-slate-900 block">Condonation Manager</span>
                  <span className="text-[10px] text-slate-500 mt-0.5 block">Review medical appeals</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onAskBot('Summarize unresolved chatbot queries and trending student concerns this week');
                  }}
                  className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-2xl text-left transition-colors"
                >
                  <span className="text-xs font-bold text-slate-900 block">Audit AI Queries</span>
                  <span className="text-[10px] text-slate-500 mt-0.5 block">Review analytics & KB</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
          <div className="text-slate-500">
            Authenticated via <span className="font-semibold text-slate-700">IARE Identity Gateway</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
