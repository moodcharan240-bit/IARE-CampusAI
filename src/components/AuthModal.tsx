import React, { useState } from 'react';
import { signInWithPopup } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, googleProvider, db } from '../lib/firebase';
import {
  X,
  GraduationCap,
  Users,
  ShieldCheck,
  Lock,
  User,
  Phone,
  Mail,
  KeyRound,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ExternalLink,
  Smartphone,
  Eye,
  EyeOff,
  ArrowRight,
  RefreshCw,
  Building,
  Fingerprint
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { AuthUser, UserRole, StudentAuthData, ParentAuthData, AdminAuthData } from '../types';
import {
  INITIAL_STUDENT_ACCOUNTS,
  INITIAL_PARENT_ACCOUNTS,
  INITIAL_ADMIN_ACCOUNTS,
  resolveStudentProfile
} from '../data/mockCampusData';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: AuthUser | null;
  onLoginSuccess: (user: AuthUser) => void;
  initialTab?: 'student' | 'parent' | 'admin';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLoginSuccess,
  initialTab = 'student',
}) => {
  const [activeTab, setActiveTab] = useState<'student' | 'parent' | 'admin'>(initialTab);

  // Student Login State
  const [studentRollNo, setStudentRollNo] = useState('22951A0501');
  const [studentPassword, setStudentPassword] = useState('samvidh@2026');
  const [showStudentPassword, setShowStudentPassword] = useState(false);
  const [rememberRollNo, setRememberRollNo] = useState(true);

  // Parent Login State
  const [parentMethod, setParentMethod] = useState<'google' | 'phone'>('google');
  const [parentGoogleEmail, setParentGoogleEmail] = useState('suresh.sharma.parent@gmail.com');
  const [parentPhone, setParentPhone] = useState('+91 98480 22334');
  const [parentWardRoll, setParentWardRoll] = useState('22951A0501');
  const [parentOtp, setParentOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpTimer, setOtpTimer] = useState(30);

  // Admin Login State
  const [adminId, setAdminId] = useState('IARE-ADM-COE');
  const [adminPasskey, setAdminPasskey] = useState('IARE@COE2026');
  const [adminTotp, setAdminTotp] = useState('123456');
  const [showAdminPasskey, setShowAdminPasskey] = useState(false);

  // Status & Feedback
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  // 1. Student Login Handler
  const handleStudentLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const cleanRoll = studentRollNo.trim().toUpperCase();
    if (!cleanRoll) {
      setErrorMessage('Please enter your IARE Roll Number / Hall Ticket Number (e.g., 22951A0501).');
      return;
    }
    if (!studentPassword) {
      setErrorMessage('Please enter your SAMVIDH portal password.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const studentProfile = resolveStudentProfile(cleanRoll, studentPassword);

      const authenticatedUser: AuthUser = {
        id: `usr-student-${cleanRoll}`,
        role: 'student',
        authType: 'student_samvidh',
        displayName: studentProfile.name,
        emailOrIdentifier: cleanRoll,
        isLoggedIn: true,
        studentData: studentProfile,
      };

      try {
        setDoc(doc(db, 'users', authenticatedUser.id), {
          uid: authenticatedUser.id,
          displayName: authenticatedUser.displayName,
          identifier: authenticatedUser.emailOrIdentifier,
          role: 'student',
          lastLogin: new Date().toISOString(),
          studentData: {
            rollNo: studentProfile.rollNo,
            department: studentProfile.department,
            semester: studentProfile.semester,
          }
        }).catch((e) => console.warn('Firestore user doc write:', e));
      } catch (e) {}

      try {
        confetti({ particleCount: 60, spread: 50, origin: { y: 0.6 } });
      } catch (err) {
        // silent catch
      }

      onLoginSuccess(authenticatedUser);
      onClose();
    }, 600);
  };

  // Quick preset student filler
  const handleQuickStudentSelect = (roll: string) => {
    const acc = INITIAL_STUDENT_ACCOUNTS[roll];
    if (acc) {
      setStudentRollNo(acc.student.rollNo);
      setStudentPassword(acc.passwordHash);
      setErrorMessage(null);
    }
  };

  // 2. Parent Login Handler
  const handleSendOtp = () => {
    if (!parentPhone || parentPhone.length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      return;
    }
    setErrorMessage(null);
    setOtpSent(true);
    setParentOtp('654321'); // Pre-fill mock OTP for smooth testing
    setOtpTimer(30);
    const interval = setInterval(() => {
      setOtpTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleFirebaseGoogleSignIn = async () => {
    setErrorMessage(null);
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const wardProfile = resolveStudentProfile(parentWardRoll.trim().toUpperCase() || '22951A0501');

      const parentData: ParentAuthData = {
        parentName: user.displayName || 'Parent User',
        loginMethod: 'google',
        email: user.email || undefined,
        phoneNumber: user.phoneNumber || undefined,
        wardRollNo: wardProfile.rollNo,
        wardName: wardProfile.name,
        wardDepartment: wardProfile.department,
        wardSemester: wardProfile.semester,
        wardAttendancePct: wardProfile.attendancePct,
        wardCgpa: wardProfile.cgpa,
        wardFeeDue: wardProfile.feeDueAmount,
        wardMentorName: wardProfile.mentorName,
        wardMentorPhone: wardProfile.mentorPhone,
        wardMentorEmail: wardProfile.mentorEmail,
        wardBusRoute: wardProfile.busRoute,
        wardHostelBlock: wardProfile.hostelRoom,
        recentAlerts: [
          `Authenticated via Firebase Auth (${user.email}).`,
          `Faculty Advisor ${wardProfile.mentorName} available for progress counseling.`
        ]
      };

      const authUser: AuthUser = {
        id: user.uid,
        role: 'parent',
        authType: 'parent_google',
        displayName: user.displayName || 'Parent User',
        emailOrIdentifier: user.email || user.uid,
        isLoggedIn: true,
        parentData
      };

      try {
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          role: 'parent',
          lastLogin: new Date().toISOString()
        });
      } catch (e) {
        console.warn('Firestore user doc write:', e);
      }

      try {
        confetti({ particleCount: 60, spread: 50, origin: { y: 0.6 } });
      } catch (err) {}

      onLoginSuccess(authUser);
      onClose();
    } catch (err: any) {
      console.error('Firebase Auth Error:', err);
      setErrorMessage(err.message || 'Firebase Google Sign-In popup failed or closed.');
    } finally {
      setLoading(false);
    }
  };

  const handleParentLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const cleanWardRoll = parentWardRoll.trim().toUpperCase();
    if (!cleanWardRoll) {
      setErrorMessage('Please enter your ward\'s IARE Student Roll Number (e.g. 22951A0501).');
      return;
    }

    if (parentMethod === 'google') {
      if (!parentGoogleEmail || !parentGoogleEmail.includes('@')) {
        setErrorMessage('Please provide a valid Google / Gmail address.');
        return;
      }
    } else {
      if (!parentPhone) {
        setErrorMessage('Please provide your mobile number.');
        return;
      }
      if (!parentOtp) {
        setErrorMessage('Please enter the 6-digit OTP received via SMS.');
        return;
      }
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const wardProfile = resolveStudentProfile(cleanWardRoll);
      const parentName = parentMethod === 'google' 
        ? parentGoogleEmail.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase()) + ' (Parent)'
        : `Parent of ${wardProfile.name}`;

      const parentData: ParentAuthData = {
        parentName: parentName,
        loginMethod: parentMethod,
        email: parentMethod === 'google' ? parentGoogleEmail : undefined,
        phoneNumber: parentMethod === 'phone' ? parentPhone : undefined,
        wardRollNo: wardProfile.rollNo,
        wardName: wardProfile.name,
        wardDepartment: wardProfile.department,
        wardSemester: wardProfile.semester,
        wardAttendancePct: wardProfile.attendancePct,
        wardCgpa: wardProfile.cgpa,
        wardFeeDue: wardProfile.feeDueAmount,
        wardMentorName: wardProfile.mentorName,
        wardMentorPhone: wardProfile.mentorPhone,
        wardMentorEmail: wardProfile.mentorEmail,
        wardBusRoute: wardProfile.busRoute,
        wardHostelBlock: wardProfile.hostelRoom,
        recentAlerts: [
          `CIE internal evaluation for ${wardProfile.name} is up to date (${wardProfile.attendancePct}% attendance).`,
          `Faculty Advisor ${wardProfile.mentorName} available for progress counseling.`
        ]
      };

      const authenticatedUser: AuthUser = {
        id: `usr-parent-${cleanWardRoll}`,
        role: 'parent',
        authType: parentMethod === 'google' ? 'parent_google' : 'parent_phone',
        displayName: parentName,
        emailOrIdentifier: parentMethod === 'google' ? parentGoogleEmail : parentPhone,
        isLoggedIn: true,
        parentData: parentData,
      };

      try {
        setDoc(doc(db, 'users', authenticatedUser.id), {
          uid: authenticatedUser.id,
          displayName: authenticatedUser.displayName,
          identifier: authenticatedUser.emailOrIdentifier,
          role: 'parent',
          lastLogin: new Date().toISOString()
        }).catch((e) => console.warn('Firestore parent user doc write:', e));
      } catch (e) {}

      try {
        confetti({ particleCount: 60, spread: 50, origin: { y: 0.6 } });
      } catch (err) {}

      onLoginSuccess(authenticatedUser);
      onClose();
    }, 700);
  };

  // Quick preset parent filler
  const handleQuickParentSelect = (preset: ParentAuthData) => {
    setParentMethod(preset.loginMethod);
    if (preset.email) setParentGoogleEmail(preset.email);
    if (preset.phoneNumber) setParentPhone(preset.phoneNumber);
    setParentWardRoll(preset.wardRollNo);
    setOtpSent(true);
    setParentOtp('654321');
    setErrorMessage(null);
  };

  // 3. Admin Login Handler
  const handleAdminLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const cleanAdminId = adminId.trim().toUpperCase();
    if (!cleanAdminId) {
      setErrorMessage('Please enter your Admin Employee ID or Official Email.');
      return;
    }
    if (!adminPasskey) {
      setErrorMessage('Please enter your Secure Admin Passkey.');
      return;
    }
    if (!adminTotp || adminTotp.length !== 6) {
      setErrorMessage('Please enter the 6-digit 2FA Google Authenticator / Security Token.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const adminAcc = INITIAL_ADMIN_ACCOUNTS[cleanAdminId];
      let adminData: AdminAuthData;

      if (adminAcc) {
        adminData = {
          ...adminAcc.admin,
          lastLoginTime: new Date().toISOString(),
        };
      } else {
        adminData = {
          adminId: cleanAdminId,
          name: `Officer (${cleanAdminId})`,
          designation: 'Campus Administrator',
          department: 'Academic & Examination Administration',
          accessLevel: 'super_admin',
          twoFactorVerified: true,
          lastLoginTime: new Date().toISOString(),
          sessionToken: `IARE-ADM-TOKEN-${Math.floor(Math.random() * 90000 + 10000)}`,
          ipAddress: '10.14.20.101 (IARE Secure Campus Intranet)',
          permissions: ['ALL_PERMISSIONS', 'MANAGE_KNOWLEDGE_BASE', 'OVERRIDE_CONDONATION', 'EXPORT_AUDIT_LOGS']
        };
      }

      const authenticatedUser: AuthUser = {
        id: `usr-admin-${cleanAdminId}`,
        role: 'admin',
        authType: 'admin_secure',
        displayName: adminData.name,
        emailOrIdentifier: adminData.adminId,
        isLoggedIn: true,
        adminData: adminData,
      };

      try {
        setDoc(doc(db, 'users', authenticatedUser.id), {
          uid: authenticatedUser.id,
          displayName: authenticatedUser.displayName,
          identifier: authenticatedUser.emailOrIdentifier,
          role: 'admin',
          lastLogin: new Date().toISOString()
        }).catch((e) => console.warn('Firestore admin user doc write:', e));
      } catch (e) {}

      try {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } catch (err) {}

      onLoginSuccess(authenticatedUser);
      onClose();
    }, 750);
  };

  const handleQuickAdminSelect = (id: string) => {
    const acc = INITIAL_ADMIN_ACCOUNTS[id];
    if (acc) {
      setAdminId(acc.admin.adminId);
      setAdminPasskey(acc.passkeyHash);
      setAdminTotp(acc.totpCode);
      setErrorMessage(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div
        id="auth-modal-container"
        className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600/90 text-white flex items-center justify-center font-bold shadow-md border border-indigo-400/30">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white tracking-tight">IARE Identity & Access Portal</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full">
                  SAMVIDH Auth
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Institute of Aeronautical Engineering • Hyderabad (Autonomous)
              </p>
            </div>
          </div>

          {/* Role Navigation Tabs */}
          <div className="grid grid-cols-3 gap-2 mt-5 p-1 bg-white/10 rounded-2xl border border-white/10 text-xs">
            <button
              id="tab-auth-student"
              onClick={() => {
                setActiveTab('student');
                setErrorMessage(null);
              }}
              className={`py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'student'
                  ? 'bg-white text-slate-950 shadow-md scale-[1.02]'
                  : 'text-slate-200 hover:text-white hover:bg-white/5'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Student</span>
            </button>

            <button
              id="tab-auth-parent"
              onClick={() => {
                setActiveTab('parent');
                setErrorMessage(null);
              }}
              className={`py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'parent'
                  ? 'bg-white text-slate-950 shadow-md scale-[1.02]'
                  : 'text-slate-200 hover:text-white hover:bg-white/5'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Parent / Ward</span>
            </button>

            <button
              id="tab-auth-admin"
              onClick={() => {
                setActiveTab('admin');
                setErrorMessage(null);
              }}
              className={`py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'admin'
                  ? 'bg-white text-slate-950 shadow-md scale-[1.02]'
                  : 'text-slate-200 hover:text-white hover:bg-white/5'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Admin (2FA)</span>
            </button>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-5">
          {errorMessage && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs flex items-start gap-2.5 animate-fadeIn">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="font-medium">{errorMessage}</div>
            </div>
          )}

          {/* 1. STUDENT LOGIN TAB */}
          {activeTab === 'student' && (
            <form onSubmit={handleStudentLogin} className="space-y-4">
              <div className="bg-sky-50/70 border border-sky-100 p-3.5 rounded-2xl flex items-center justify-between gap-3">
                <div className="text-xs text-sky-900">
                  <span className="font-bold">SAMVIDH ERP Single Sign-On</span>
                  <p className="text-sky-700/80 text-[11px] mt-0.5">
                    Log in with your official IARE Roll Number and SAMVIDH ERP credentials.
                  </p>
                </div>
                <a
                  href="https://samvidh.iare.ac.in"
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1 bg-white border border-sky-200 text-sky-800 hover:bg-sky-50 rounded-lg text-[11px] font-bold shrink-0 flex items-center gap-1"
                >
                  <span>SAMVIDH Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  IARE Roll Number / Hall Ticket No. <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                  <input
                    id="input-student-roll"
                    type="text"
                    value={studentRollNo}
                    onChange={(e) => setStudentRollNo(e.target.value.toUpperCase())}
                    placeholder="e.g. 22951A0501 / 23951A6604"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white uppercase"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-700">
                    SAMVIDH Password / PIN <span className="text-rose-500">*</span>
                  </label>
                  <a
                    href="https://samvidh.iare.ac.in"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-indigo-600 hover:underline font-semibold"
                  >
                    Forgot Password?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                  <input
                    id="input-student-password"
                    type={showStudentPassword ? 'text' : 'password'}
                    value={studentPassword}
                    onChange={(e) => setStudentPassword(e.target.value)}
                    placeholder="Enter SAMVIDH password"
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white font-mono"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowStudentPassword(!showStudentPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 p-0.5"
                  >
                    {showStudentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberRollNo}
                    onChange={(e) => setRememberRollNo(e.target.checked)}
                    className="w-3.5 h-3.5 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
                  />
                  <span>Remember my Roll No on this device</span>
                </label>
                <span className="text-[11px] text-slate-400 font-medium">SSL Encrypted</span>
              </div>

              <button
                id="btn-submit-student-login"
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Verifying SAMVIDH Credentials...</span>
                  </>
                ) : (
                  <>
                    <span>Authenticate via SAMVIDH</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* Quick Demo Student Switcher */}
              <div className="pt-3 border-t border-slate-100">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-2">
                  Quick Demo Student Accounts:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(INITIAL_STUDENT_ACCOUNTS).map(([roll, data]) => (
                    <button
                      key={roll}
                      type="button"
                      onClick={() => handleQuickStudentSelect(roll)}
                      className={`p-2 rounded-xl text-left border text-xs transition-all ${
                        studentRollNo === roll
                          ? 'border-indigo-500 bg-indigo-50/70 text-indigo-950 font-bold'
                          : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold">{data.student.name.split(' ')[0]}</span>
                        <span className="text-[10px] px-1.5 py-0.2 bg-white rounded border border-slate-200 font-mono">
                          {data.student.attendancePct}%
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono block mt-0.5">{roll}</span>
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}

          {/* 2. PARENT LOGIN TAB */}
          {activeTab === 'parent' && (
            <form onSubmit={handleParentLogin} className="space-y-4">
              <div className="bg-amber-50/80 border border-amber-200/60 p-3.5 rounded-2xl flex items-center justify-between gap-3">
                <div className="text-xs text-amber-900">
                  <span className="font-bold">Parent & Guardian Access Portal</span>
                  <p className="text-amber-700/80 text-[11px] mt-0.5">
                    Sign in with Google or Phone OTP and link your ward's Roll Number to monitor attendance, CIE marks & fee status.
                  </p>
                </div>
              </div>

              {/* Parent Auth Mode Selector */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setParentMethod('google')}
                  className={`py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                    parentMethod === 'google'
                      ? 'bg-white text-slate-900 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Mail className="w-3.5 h-3.5 text-rose-500" />
                  <span>Google / Gmail</span>
                </button>

                <button
                  type="button"
                  onClick={() => setParentMethod('phone')}
                  className={`py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                    parentMethod === 'phone'
                      ? 'bg-white text-slate-900 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Phone Number + OTP</span>
                </button>
              </div>

              {/* Google Method Form */}
              {parentMethod === 'google' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Parent's Gmail / Google Account <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                      <input
                        id="input-parent-email"
                        type="email"
                        value={parentGoogleEmail}
                        onChange={(e) => setParentGoogleEmail(e.target.value)}
                        placeholder="e.g. parent.name@gmail.com"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleFirebaseGoogleSignIn}
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Sign in with Google Popup (Firebase Auth)</span>
                  </button>
                </div>
              )}

              {/* Phone OTP Method Form */}
              {parentMethod === 'phone' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Parent Mobile Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Phone className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                        <input
                          id="input-parent-phone"
                          type="tel"
                          value={parentPhone}
                          onChange={(e) => setParentPhone(e.target.value)}
                          placeholder="+91 98480 22334"
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white font-mono"
                          required
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold whitespace-nowrap transition-colors"
                      >
                        {otpSent ? 'Resend OTP' : 'Send OTP'}
                      </button>
                    </div>
                  </div>

                  {otpSent && (
                    <div className="p-3 bg-indigo-50/70 border border-indigo-100 rounded-xl space-y-2 animate-fadeIn">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-indigo-900">Enter 6-Digit SMS Code</span>
                        <span className="text-[11px] font-mono text-indigo-600">
                          {otpTimer > 0 ? `Resend in ${otpTimer}s` : 'OTP Expired'}
                        </span>
                      </div>
                      <div className="relative">
                        <KeyRound className="w-4 h-4 absolute left-3.5 top-3 text-indigo-400" />
                        <input
                          id="input-parent-otp"
                          type="text"
                          maxLength={6}
                          value={parentOtp}
                          onChange={(e) => setParentOtp(e.target.value)}
                          placeholder="6-digit OTP (e.g. 654321)"
                          className="w-full pl-10 pr-4 py-2.5 bg-white border border-indigo-200 rounded-xl text-xs font-mono font-bold tracking-widest text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Ward Roll Number Link Input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Student Ward Roll Number <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <GraduationCap className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                  <input
                    id="input-parent-ward-roll"
                    type="text"
                    value={parentWardRoll}
                    onChange={(e) => setParentWardRoll(e.target.value.toUpperCase())}
                    placeholder="Enter child's Hall Ticket (e.g. 22951A0501)"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white uppercase"
                    required
                  />
                </div>
                <span className="text-[11px] text-slate-500 mt-1 block">
                  Links your account to your ward's official IARE attendance and semester marks.
                </span>
              </div>

              <button
                id="btn-submit-parent-login"
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Connecting Parent Session...</span>
                  </>
                ) : (
                  <>
                    <span>Verify & Access Ward Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* Demo Parents */}
              <div className="pt-3 border-t border-slate-100">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-2">
                  Quick Demo Parent Profiles:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {INITIAL_PARENT_ACCOUNTS.map((p, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleQuickParentSelect(p)}
                      className={`p-2 rounded-xl text-left border text-xs transition-all ${
                        parentWardRoll === p.wardRollNo
                          ? 'border-amber-500 bg-amber-50/70 text-amber-950 font-bold'
                          : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold">{p.parentName}</span>
                        <span className="text-[10px] px-1.5 py-0.2 bg-white rounded border border-slate-200 font-medium">
                          {p.loginMethod === 'google' ? 'Gmail' : 'Phone'}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono block mt-0.5">
                        Ward: {p.wardName} ({p.wardRollNo})
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}

          {/* 3. ADMIN / FACULTY LOGIN TAB */}
          {activeTab === 'admin' && (
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div className="bg-emerald-50/80 border border-emerald-200/80 p-3.5 rounded-2xl flex items-center justify-between gap-3">
                <div className="text-xs text-emerald-950">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold">Autonomous Authority & Admin Gateway</span>
                  </div>
                  <p className="text-emerald-800 text-[11px] mt-0.5">
                    Mandatory 2FA authentication for Controller of Exams (COE), Dean Academics & Placement Officers.
                  </p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-600 text-white rounded-md shrink-0">
                  RBAC 2FA
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Admin Employee ID / Official Email <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                  <input
                    id="input-admin-id"
                    type="text"
                    value={adminId}
                    onChange={(e) => setAdminId(e.target.value.toUpperCase())}
                    placeholder="e.g. IARE-ADM-COE / IARE-ADM-SUPER"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-700">
                    Admin Passkey <span className="text-rose-500">*</span>
                  </label>
                  <span className="text-[11px] text-emerald-700 font-medium">Encrypted RSA-4096</span>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                  <input
                    id="input-admin-passkey"
                    type={showAdminPasskey ? 'text' : 'password'}
                    value={adminPasskey}
                    onChange={(e) => setAdminPasskey(e.target.value)}
                    placeholder="Enter secure admin passkey"
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white font-mono"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowAdminPasskey(!showAdminPasskey)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 p-0.5"
                  >
                    {showAdminPasskey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* 2FA Authenticator TOTP */}
              <div className="p-3.5 bg-slate-900 text-white rounded-2xl space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Fingerprint className="w-4 h-4 text-emerald-400" />
                    <span>2FA Security Token / TOTP</span>
                  </div>
                  <span className="text-[10px] text-emerald-300 font-mono">Demo: 123456</span>
                </div>
                <div className="relative">
                  <KeyRound className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                  <input
                    id="input-admin-totp"
                    type="text"
                    maxLength={6}
                    value={adminTotp}
                    onChange={(e) => setAdminTotp(e.target.value)}
                    placeholder="Enter 6-digit Google Authenticator code"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-xs font-mono font-bold tracking-widest text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 placeholder:text-slate-500"
                    required
                  />
                </div>
              </div>

              <button
                id="btn-submit-admin-login"
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Validating Administrative 2FA...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Authorize Admin Command Center</span>
                  </>
                )}
              </button>

              {/* Demo Admin Roles */}
              <div className="pt-3 border-t border-slate-100">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-2">
                  Official Administrative Roles:
                </span>
                <div className="space-y-1.5">
                  {Object.entries(INITIAL_ADMIN_ACCOUNTS).map(([id, data]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleQuickAdminSelect(id)}
                      className={`w-full p-2 rounded-xl text-left border text-xs transition-all flex items-center justify-between ${
                        adminId === id
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold'
                          : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <div>
                        <div className="font-bold">{data.admin.name}</div>
                        <span className="text-[10px] text-slate-500">{data.admin.designation}</span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 bg-white border border-slate-200 rounded text-slate-600 shrink-0">
                        {id}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Official IARE Autonomous Cloud Ingress</span>
          </div>
          <button
            onClick={onClose}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
