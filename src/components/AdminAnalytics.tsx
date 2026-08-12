import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Users,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ThumbsUp,
  Plus,
  Trash2,
  Edit3,
  Search,
  Sparkles,
  BookOpen,
  HelpCircle,
  ArrowUpRight,
  ShieldCheck,
  RefreshCw,
  UploadCloud,
  FileText,
  Calendar,
  FileQuestion,
  ExternalLink,
  Download,
  CheckCircle,
  XCircle,
  Tag,
  Radio,
  Send,
  Lock,
  GraduationCap,
  Award,
  AlertCircle
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from 'recharts';
import confetti from 'canvas-confetti';
import {
  ChatbotAnalytics,
  CampusFAQ,
  IntentType,
  CampusGuideline,
  KnowledgeRequest,
  AuthUser,
  CondonationRecord,
  EmergencyBroadcast
} from '../types';

interface AdminAnalyticsProps {
  analytics: ChatbotAnalytics;
  faqs: CampusFAQ[];
  guidelines?: CampusGuideline[];
  knowledgeRequests?: KnowledgeRequest[];
  onAddFaq: (faq: Omit<CampusFAQ, 'id' | 'popularity' | 'lastUpdated' | 'verified'>) => Promise<void>;
  onDeleteFaq: (id: string) => Promise<void>;
  onUpdateFaq?: (id: string, updated: Partial<CampusFAQ>) => Promise<void>;
  onDeleteGuideline?: (id: string) => Promise<void>;
  onOpenUploadModal: (initialType?: 'timetable' | 'guideline' | 'circular' | 'placement', resolvedReqId?: string, prefillTitle?: string) => void;
  onUpdateKnowledgeRequestStatus: (requestId: string, status: KnowledgeRequest['status'], notes?: string) => Promise<void>;
  onAskBot: (question: string) => void;
  currentUser?: AuthUser | null;
  onOpenAuthModal?: (tab?: 'student' | 'parent' | 'admin') => void;
  condonationRecords?: CondonationRecord[];
  onApproveCondonation?: (id: string, memoNo: string) => void;
  onRejectCondonation?: (id: string, reason: string) => void;
  broadcasts?: EmergencyBroadcast[];
  onSendBroadcast?: (broadcast: Omit<EmergencyBroadcast, 'id' | 'timestamp'>) => void;
}

export const AdminAnalytics: React.FC<AdminAnalyticsProps> = ({
  analytics,
  faqs,
  guidelines = [],
  knowledgeRequests = [],
  onAddFaq,
  onDeleteFaq,
  onUpdateFaq,
  onDeleteGuideline,
  onOpenUploadModal,
  onUpdateKnowledgeRequestStatus,
  onAskBot,
  currentUser,
  onOpenAuthModal,
  condonationRecords = [],
  onApproveCondonation,
  onRejectCondonation,
  broadcasts = [],
  onSendBroadcast,
}) => {
  const [activeAdminSubTab, setActiveAdminSubTab] = useState<
    'analytics' | 'condonation' | 'broadcast' | 'kb' | 'requests' | 'unresolved'
  >('analytics');
  const [kbFilter, setKbFilter] = useState<'all' | 'faqs' | 'guidelines'>('all');
  const [requestStatusFilter, setRequestStatusFilter] = useState<'all' | 'pending' | 'uploaded' | 'rejected'>('all');
  const [condonationStatusFilter, setCondonationStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddFaqModal, setShowAddFaqModal] = useState(false);

  // New Broadcast Form state
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [broadcastAudience, setBroadcastAudience] = useState<'all' | 'students' | 'parents' | 'faculty'>('all');
  const [broadcastPriority, setBroadcastPriority] = useState<'normal' | 'high' | 'emergency'>('high');
  const [sendSms, setSendSms] = useState(true);
  const [broadcastSentNotification, setBroadcastSentNotification] = useState(false);

  // New FAQ form state
  const [newFaqData, setNewFaqData] = useState({
    question: '',
    answer: '',
    category: 'academics' as IntentType,
    department: 'Examination Branch',
    keywords: '',
  });

  const isAdminAuthenticated = currentUser?.role === 'admin';


  const filteredFaqs = faqs.filter(
    (f) =>
      f.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredGuidelines = guidelines.filter(
    (g) =>
      g.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredRequests = knowledgeRequests.filter((r) => {
    const matchSearch =
      r.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.notes && r.notes.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (r.studentName && r.studentName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (r.department && r.department.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchStatus = requestStatusFilter === 'all' || r.status === requestStatusFilter;
    return matchSearch && matchStatus;
  });

  const pendingRequestsCount = knowledgeRequests.filter((r) => r.status === 'pending').length;

  const handleCreateFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaqData.question || !newFaqData.answer) return;

    await onAddFaq({
      question: newFaqData.question,
      answer: newFaqData.answer,
      category: newFaqData.category,
      department: newFaqData.department,
      keywords: newFaqData.keywords
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean),
    });

    confetti({ particleCount: 35, spread: 60 });
    setShowAddFaqModal(false);
    setNewFaqData({
      question: '',
      answer: '',
      category: 'academics',
      department: 'Examination Branch',
      keywords: '',
    });
  };

  const handleResolveUnresolved = (unresolvedQuery: string) => {
    setNewFaqData({
      question: unresolvedQuery,
      answer: '',
      category: 'general',
      department: 'Admin Helpdesk',
      keywords: 'campus, rules, guidelines',
    });
    setShowAddFaqModal(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Institutional Oversight
            </span>
            <span className="text-xs text-slate-400">Powered by Gemini 3.6 Flash NLU</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold mt-2 text-white">
            CampusAI Analytics & Knowledge Governance
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Monitor real-time student query volumes, resolution metrics, intent distribution, and manage verified institutional knowledge entries.
          </p>
        </div>

        {/* Quick Action Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            id="btn-admin-upload-top"
            onClick={() => onOpenUploadModal('guideline')}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs shrink-0"
          >
            <UploadCloud className="w-4 h-4" /> Upload Document / Timetable
          </button>

          <div className="flex items-center bg-slate-800 p-1.5 rounded-xl self-start md:self-auto shrink-0 border border-slate-700 overflow-x-auto max-w-full">
            <button
              id="subtab-analytics"
              onClick={() => setActiveAdminSubTab('analytics')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                activeAdminSubTab === 'analytics'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" /> Performance
            </button>
            <button
              id="subtab-condonation"
              onClick={() => setActiveAdminSubTab('condonation')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                activeAdminSubTab === 'condonation'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" /> Condonation & SEE
              {condonationRecords.filter((c) => c.status === 'pending').length > 0 && (
                <span className="px-1.5 py-0.2 bg-amber-400 text-slate-900 rounded-full text-[10px] font-black">
                  {condonationRecords.filter((c) => c.status === 'pending').length}
                </span>
              )}
            </button>
            <button
              id="subtab-broadcast"
              onClick={() => setActiveAdminSubTab('broadcast')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                activeAdminSubTab === 'broadcast'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Radio className="w-3.5 h-3.5" /> Campus Broadcast
            </button>
            <button
              id="subtab-kb"
              onClick={() => setActiveAdminSubTab('kb')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                activeAdminSubTab === 'kb'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" /> Knowledge ({faqs.length + guidelines.length})
            </button>
            <button
              id="subtab-requests"
              onClick={() => setActiveAdminSubTab('requests')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                activeAdminSubTab === 'requests'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileQuestion className="w-3.5 h-3.5" /> Student Requests
              {pendingRequestsCount > 0 && (
                <span className="px-1.5 py-0.2 bg-amber-400 text-slate-900 rounded-full text-[10px] font-black">
                  {pendingRequestsCount}
                </span>
              )}
            </button>
            <button
              id="subtab-unresolved"
              onClick={() => setActiveAdminSubTab('unresolved')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                activeAdminSubTab === 'unresolved'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" /> Gaps ({analytics.unresolvedQuestions.length})
            </button>
          </div>
        </div>
      </div>

      {/* Admin 2FA Banner or Gatekeeper Notice */}
      {isAdminAuthenticated && currentUser?.adminData ? (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-emerald-950 text-sm">{currentUser.adminData.name}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-600 text-white rounded-full">
                  {currentUser.adminData.designation}
                </span>
              </div>
              <span className="text-emerald-800 text-[11px]">
                Autonomous Session: <strong className="font-mono">{currentUser.adminData.sessionToken}</strong> • RSA-4096 2FA Active
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-slate-500 bg-white px-2.5 py-1 rounded-lg border border-emerald-200">
              IP: {currentUser.adminData.ipAddress}
            </span>
          </div>
        </div>
      ) : (
        <div className="p-4 bg-slate-900 text-white rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs border border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600/80 text-white flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-slate-100 block">Admin Command Center (Standard Preview Mode)</span>
              <span className="text-slate-400 text-[11px]">
                Sign in with official IARE Administrator / Controller of Examinations (COE) credentials to unlock full write permissions.
              </span>
            </div>
          </div>

          {onOpenAuthModal && (
            <button
              onClick={() => onOpenAuthModal('admin')}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold transition-colors shadow-xs flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Authenticate as Admin (2FA)</span>
            </button>
          )}
        </div>
      )}

      {/* 1. PERFORMANCE ANALYTICS VIEW */}
      {activeAdminSubTab === 'analytics' && (
        <div className="space-y-6">
          {/* Key Metric KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                <span>Total Queries Served</span>
                <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-bold">+18.4%</span>
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">
                {analytics.totalQueries.toLocaleString()}
              </div>
              <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-2">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                <span>Across 5 student personas</span>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                <span>Autonomous Resolution</span>
                <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-bold">High</span>
              </div>
              <div className="text-2xl font-extrabold text-emerald-600 mt-1">
                {analytics.resolutionRate}%
              </div>
              <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-2">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>{analytics.resolvedCount.toLocaleString()} resolved without escalation</span>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                <span>Avg. Response Time</span>
                <span className="text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded font-bold">Fast</span>
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">
                {analytics.avgResponseTimeMs} ms
              </div>
              <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-2">
                <Clock className="w-3 h-3 text-indigo-500" />
                <span>NLU inference + data lookup</span>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                <span>User CSAT Rating</span>
                <span className="text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded font-bold">★ 4.8 / 5.0</span>
              </div>
              <div className="text-2xl font-extrabold text-amber-600 mt-1">
                {analytics.satisfactionScore} / 5.0
              </div>
              <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-2">
                <ThumbsUp className="w-3 h-3 text-amber-500" />
                <span>95.1% positive feedback ratio</span>
              </div>
            </div>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 7-Day Query Volume Trend */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">7-Day Query & Resolution Traffic</h3>
                  <p className="text-xs text-slate-500">Daily incoming student questions vs automated resolutions</p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1 text-indigo-600 font-medium">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" /> Total Inquiries
                  </span>
                  <span className="flex items-center gap-1 text-emerald-600 font-medium">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Resolved
                  </span>
                </div>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analytics.dailyQueryTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorQueries" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
                      </linearGradient>
                      <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                    />
                    <Area type="monotone" dataKey="queries" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorQueries)" />
                    <Area type="monotone" dataKey="resolved" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorResolved)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Category / Intent Breakdown Pie Chart */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Query Intent Breakdown</h3>
                <p className="text-xs text-slate-500">Distribution by campus operational domains</p>
              </div>

              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analytics.intentBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={75}
                      paddingAngle={3}
                      dataKey="count"
                    >
                      {analytics.intentBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(val: any, name: any, item: any) => [`${val} (${item.payload.percentage}%)`, item.payload.name]}
                      contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '11px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-1 max-h-28 overflow-y-auto pr-1 text-xs">
                {analytics.intentBreakdown.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-slate-600">
                    <span className="flex items-center gap-1.5 truncate">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                      <span className="truncate">{item.name}</span>
                    </span>
                    <span className="font-semibold text-slate-900 shrink-0">{item.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Persona Distribution & Hourly Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Hourly Activity Bar Chart */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Peak Query Hours (24h)</h3>
                  <p className="text-xs text-slate-500">Student inquiry load across the day</p>
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded">
                  Peak: 12:00 - 14:00
                </span>
              </div>

              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.hourlyDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="hour" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '11px' }}
                    />
                    <Bar dataKey="queries" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Persona Usage Demographics */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">User Role Demographics</h3>
                <p className="text-xs text-slate-500">Breakdown of interaction by visitor and student classification</p>
              </div>

              <div className="space-y-3 pt-2">
                {analytics.personaBreakdown.map((p) => (
                  <div key={p.persona} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">{p.persona}</span>
                      <span className="text-slate-500">
                        {p.count.toLocaleString()} queries (<strong>{p.percentage}%</strong>)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                        style={{ width: `${p.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. CONDONATION & SEE EXAM ELIGIBILITY OVERRIDE VIEW */}
      {activeAdminSubTab === 'condonation' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2.5 py-0.5 bg-amber-100 text-amber-900 rounded-full flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5" /> COE Autonomous Authority
                  </span>
                  <span className="text-xs text-slate-400">R22 / R24 Academic Regulations</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  Attendance Condonation & SEE Exam Eligibility Manager
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 max-w-2xl">
                  Students with attendance between <strong>65.0% and 74.99%</strong> are ineligible for Semester End Examinations (SEE) unless approved for statutory condonation on valid medical or sports grounds with prescribed fee.
                </p>
              </div>

              {/* Status Counters */}
              <div className="flex items-center gap-2 shrink-0">
                <div className="px-3 py-2 bg-amber-50 border border-amber-200 rounded-xl text-center">
                  <span className="text-[10px] uppercase font-bold text-amber-800 block">Pending Review</span>
                  <span className="text-lg font-black text-amber-950 font-mono">
                    {condonationRecords.filter((c) => c.status === 'pending').length}
                  </span>
                </div>
                <div className="px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                  <span className="text-[10px] uppercase font-bold text-emerald-800 block">Approved</span>
                  <span className="text-lg font-black text-emerald-950 font-mono">
                    {condonationRecords.filter((c) => c.status === 'approved').length}
                  </span>
                </div>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search student name, roll number, or reason..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold">
                <button
                  onClick={() => setCondonationStatusFilter('all')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    condonationStatusFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  All ({condonationRecords.length})
                </button>
                <button
                  onClick={() => setCondonationStatusFilter('pending')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    condonationStatusFilter === 'pending' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Pending ({condonationRecords.filter((c) => c.status === 'pending').length})
                </button>
                <button
                  onClick={() => setCondonationStatusFilter('approved')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    condonationStatusFilter === 'approved' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Approved ({condonationRecords.filter((c) => c.status === 'approved').length})
                </button>
                <button
                  onClick={() => setCondonationStatusFilter('rejected')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    condonationStatusFilter === 'rejected' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Rejected ({condonationRecords.filter((c) => c.status === 'rejected').length})
                </button>
              </div>
            </div>
          </div>

          {/* Condonation Records List */}
          <div className="space-y-3">
            {condonationRecords
              .filter((c) => {
                const matchesSearch =
                  c.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  c.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  c.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  c.department.toLowerCase().includes(searchTerm.toLowerCase());
                const matchesStatus =
                  condonationStatusFilter === 'all' || c.status === condonationStatusFilter;
                return matchesSearch && matchesStatus;
              })
              .map((record) => (
                <div
                  key={record.id}
                  id={`condonation-card-${record.id}`}
                  className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs hover:shadow-xs transition-all space-y-4"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                            record.status === 'approved'
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : record.status === 'rejected'
                              ? 'bg-rose-100 text-rose-800 border border-rose-300'
                              : 'bg-amber-100 text-amber-800 border border-amber-300 animate-pulse'
                          }`}
                        >
                          {record.status === 'approved'
                            ? '✓ Condonation Granted'
                            : record.status === 'rejected'
                            ? '✗ Appeal Rejected'
                            : '⏳ Pending COE Decision'}
                        </span>
                        <span className="text-xs font-mono font-bold bg-slate-100 text-slate-800 px-2 py-0.5 rounded">
                          {record.rollNo}
                        </span>
                        <span className="text-xs text-slate-500">
                          {record.department} • Semester {record.semester}
                        </span>
                      </div>

                      <h4 className="text-base font-bold text-slate-900 mt-1.5">{record.studentName}</h4>
                      <p className="text-xs text-slate-600 mt-1">
                        <strong>Grounds for Appeal:</strong> {record.reason} ({record.category.toUpperCase()})
                      </p>
                    </div>

                    {/* Attendance Metric Pill */}
                    <div className="flex items-center gap-3 self-start md:self-auto bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-right shrink-0">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-semibold">Attendance</span>
                        <span className="text-lg font-black text-rose-600 font-mono">{record.attendancePct}%</span>
                      </div>
                      <div className="border-l border-slate-200 pl-3">
                        <span className="text-[10px] text-slate-400 block font-semibold">Deficit</span>
                        <span className="text-xs font-bold text-amber-700">
                          {(75 - record.attendancePct).toFixed(1)}% below 75%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Supporting Documents & Memo Details */}
                  <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-50 rounded-xl text-xs text-slate-600 border border-slate-100">
                    <div className="flex flex-wrap items-center gap-4">
                      <span>
                        Document: <strong>{record.medicalCertificateNo}</strong>
                      </span>
                      <span>
                        Prescribed Fine: <strong>₹{record.fineAmount.toLocaleString()}</strong> ({record.finePaid ? '✓ Paid on SAMVIDH' : '⚠ Fee Unpaid'})
                      </span>
                      {record.officialMemoNo && (
                        <span className="text-emerald-700 font-mono font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          Memo: {record.officialMemoNo}
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2">
                      {record.status === 'pending' ? (
                        <>
                          <button
                            onClick={() => {
                              const generatedMemo = `IARE/COE/COND/2026/${Math.floor(Math.random() * 900 + 100)}`;
                              if (onApproveCondonation) onApproveCondonation(record.id, generatedMemo);
                              try {
                                confetti({ particleCount: 50, spread: 60 });
                              } catch (e) {}
                            }}
                            className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                            <span>Approve & Release Hall Ticket</span>
                          </button>
                          <button
                            onClick={() => {
                              if (onRejectCondonation) onRejectCondonation(record.id, 'Insufficient medical proofs');
                            }}
                            className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold transition-colors"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => onAskBot(`Show academic status and condonation memo for student ${record.rollNo}`)}
                          className="px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 flex items-center gap-1"
                        >
                          <span>Simulate Student Check</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 3. EMERGENCY CAMPUS BROADCAST & SMS VIEW */}
      {activeAdminSubTab === 'broadcast' && (
        <div className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 bg-rose-100 text-rose-900 rounded-full flex items-center gap-1">
                <Radio className="w-3.5 h-3.5 text-rose-600" /> Multi-Channel Broadcast Center
              </span>
              <span className="text-xs text-slate-400">Push Notifications & SAMVIDH SMS Ingress</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mt-1">
              Dispatch Instant Campus-Wide Alert
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Send priority announcements, exam date reschedules, or weather holiday notifications directly to student and parent phones via SMS and in-app alerts.
            </p>

            {broadcastSentNotification && (
              <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Broadcast successfully delivered to 4,280 students & 3,950 registered parents.</span>
              </div>
            )}

            {/* Broadcast Creation Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!broadcastTitle || !broadcastMessage) return;
                if (onSendBroadcast) {
                  onSendBroadcast({
                    title: broadcastTitle,
                    message: broadcastMessage,
                    targetAudience: broadcastAudience,
                    priority: broadcastPriority,
                    sentBy: currentUser?.displayName || 'Controller of Examinations',
                    smsDeliveredCount: broadcastAudience === 'all' ? 8230 : 4280,
                  });
                }
                setBroadcastSentNotification(true);
                setBroadcastTitle('');
                setBroadcastMessage('');
                try {
                  confetti({ particleCount: 60, spread: 70 });
                } catch (err) {}
                setTimeout(() => setBroadcastSentNotification(false), 5000);
              }}
              className="mt-4 space-y-4 text-xs"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Announcement Headline / Subject <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SEE Semester Exams Rescheduled due to Public Holiday"
                    value={broadcastTitle}
                    onChange={(e) => setBroadcastTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:bg-white focus:outline-none font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Target Audience</label>
                    <select
                      value={broadcastAudience}
                      onChange={(e) => setBroadcastAudience(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:bg-white focus:outline-none"
                    >
                      <option value="all">All Campus (Students & Parents)</option>
                      <option value="students">Students Only</option>
                      <option value="parents">Parents Only</option>
                      <option value="faculty">Faculty & Staff</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Priority Level</label>
                    <select
                      value={broadcastPriority}
                      onChange={(e) => setBroadcastPriority(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:bg-white focus:outline-none"
                    >
                      <option value="high">High (Official Circular)</option>
                      <option value="emergency">Emergency / Urgent</option>
                      <option value="normal">Standard Announcement</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Broadcast Message Body (Delivered via SMS & In-App) <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Type official notification text. Include dates, affected branches, and SAMVIDH instructions..."
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-slate-700 font-semibold select-none">
                  <input
                    type="checkbox"
                    checked={sendSms}
                    onChange={(e) => setSendSms(e.target.checked)}
                    className="w-4 h-4 text-rose-600 rounded border-slate-300 focus:ring-rose-500"
                  />
                  <span>Send SMS to registered mobile numbers (+91 Gateway)</span>
                </label>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold flex items-center gap-2 transition-all shadow-md hover:shadow-lg"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Dispatch Official Broadcast</span>
                </button>
              </div>
            </form>
          </div>

          {/* Broadcast History */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Recent Dispatched Broadcasts ({broadcasts.length})
            </h4>
            {broadcasts.map((b) => (
              <div
                key={b.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        b.priority === 'emergency'
                          ? 'bg-rose-100 text-rose-800'
                          : b.priority === 'high'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {b.priority.toUpperCase()}
                    </span>
                    <span className="text-xs font-bold text-slate-900">{b.title}</span>
                  </div>
                  <p className="text-xs text-slate-600">{b.message}</p>
                </div>

                <div className="text-right shrink-0 text-xs text-slate-400">
                  <span className="text-emerald-600 font-bold block font-mono">
                    ✓ {b.smsDeliveredCount.toLocaleString()} SMS Sent
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    {new Date(b.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • By {b.sentBy}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. KNOWLEDGE BASE & FAQ MANAGEMENT VIEW */}
      {activeAdminSubTab === 'kb' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 flex-1 max-w-lg">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  id="input-admin-faq-search"
                  placeholder="Search verified FAQs, guidelines, policies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setKbFilter('all')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                    kbFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  All ({faqs.length + guidelines.length})
                </button>
                <button
                  onClick={() => setKbFilter('faqs')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                    kbFilter === 'faqs' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  FAQs ({faqs.length})
                </button>
                <button
                  onClick={() => setKbFilter('guidelines')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                    kbFilter === 'guidelines' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Guidelines ({guidelines.length})
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="btn-admin-add-faq"
                onClick={() => setShowAddFaqModal(true)}
                className="px-3.5 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Add FAQ
              </button>

              <button
                id="btn-admin-upload-doc"
                onClick={() => onOpenUploadModal('guideline')}
                className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs shrink-0"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                Upload Document / Timetable
              </button>
            </div>
          </div>

          {/* Render Guidelines if active */}
          {(kbFilter === 'all' || kbFilter === 'guidelines') && guidelines.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Official Academic Guidelines & Regulations ({filteredGuidelines.length})
                </h4>
                <span className="text-xs text-slate-400">Autonomous IARE Regulations</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredGuidelines.map((g) => (
                  <div
                    key={g.id}
                    id={`admin-gdl-${g.id}`}
                    className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded uppercase text-[10px]">
                          {g.category}
                        </span>
                        <span className="text-slate-400 font-mono">{g.code || 'IARE'}</span>
                      </div>

                      <h4 className="text-sm font-bold text-slate-900">{g.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{g.department} • Batch {g.effectiveYear}</p>
                      <p className="text-xs text-slate-600 mt-2 line-clamp-3 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        {g.summary}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <a
                        href={g.pdfUrl || 'https://iare.ac.in'}
                        target="_blank"
                        rel="noreferrer"
                        className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1"
                      >
                        <Download className="w-3 h-3" /> PDF File
                      </a>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onAskBot(`Explain the ${g.title} policy rules`)}
                          className="text-indigo-600 hover:text-indigo-800 font-medium"
                        >
                          Test in Bot
                        </button>
                        {onDeleteGuideline && (
                          <button
                            onClick={() => onDeleteGuideline(g.id)}
                            className="text-rose-600 hover:text-rose-800 p-1 hover:bg-rose-50 rounded"
                            title="Delete Guideline"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Render FAQs */}
          {(kbFilter === 'all' || kbFilter === 'faqs') && (
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Verified Campus FAQs ({filteredFaqs.length})
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredFaqs.map((faq) => (
                  <div
                    key={faq.id}
                    id={`admin-faq-${faq.id}`}
                    className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded uppercase text-[10px]">
                          {faq.category}
                        </span>
                        <span className="text-slate-400">{faq.department}</span>
                      </div>

                      <h4 className="text-sm font-bold text-slate-900">{faq.question}</h4>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">{faq.answer}</p>

                      <div className="mt-3 flex flex-wrap gap-1">
                        {faq.keywords.map((k) => (
                          <span key={k} className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">
                            #{k}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-400">Popularity: {faq.popularity} Hits</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onAskBot(`Test response for: ${faq.question}`)}
                          className="text-indigo-600 hover:text-indigo-800 font-medium"
                        >
                          Test in Bot
                        </button>
                        <button
                          onClick={() => onDeleteFaq(faq.id)}
                          className="text-rose-600 hover:text-rose-800 p-1 hover:bg-rose-50 rounded"
                          title="Delete FAQ"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. STUDENT DOCUMENT & TIMETABLE REQUESTS VIEW */}
      {activeAdminSubTab === 'requests' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileQuestion className="w-5 h-5 text-sky-600" />
                Student Document & Timetable Requests ({knowledgeRequests.length})
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Students and faculty request missing exam timetables, regulations, or placement guidelines. Review requests and fulfill them directly via AI Document Upload.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs">
                {(['all', 'pending', 'uploaded', 'rejected'] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setRequestStatusFilter(status)}
                    className={`px-2.5 py-1 rounded-lg font-semibold capitalize transition-colors ${
                      requestStatusFilter === status ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <button
                onClick={() => onOpenUploadModal('timetable')}
                className="px-3.5 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs shrink-0"
              >
                <UploadCloud className="w-3.5 h-3.5" /> Direct Upload
              </button>
            </div>
          </div>

          {filteredRequests.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6 text-emerald-500" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">No requests found</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                All student document requests are up to date! When a student requests a missing timetable or guideline, it will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredRequests.map((req) => (
                <div
                  key={req.id}
                  id={`req-card-${req.id}`}
                  className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs hover:shadow-xs transition-all space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                            req.status === 'pending'
                              ? 'bg-amber-100 text-amber-800 border border-amber-200'
                              : req.status === 'uploaded'
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                              : 'bg-rose-100 text-rose-700 border border-rose-200'
                          }`}
                        >
                          {req.status}
                        </span>
                        <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                          {req.requestedType.toUpperCase()}
                        </span>
                        <span className="text-xs text-slate-400">• {new Date(req.requestedAt).toLocaleDateString()}</span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900 mt-1.5">{req.topic}</h4>
                      {req.notes && <p className="text-xs text-slate-600 mt-1 leading-relaxed">{req.notes}</p>}
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto shrink-0 pt-2 sm:pt-0">
                      {req.status !== 'uploaded' && (
                        <button
                          id={`btn-fulfill-req-${req.id}`}
                          onClick={() => {
                            onOpenUploadModal(req.requestedType, req.id, req.topic);
                          }}
                          className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
                        >
                          <UploadCloud className="w-3.5 h-3.5" /> Fulfill with Upload
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 text-xs text-slate-500">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      {req.studentName && (
                        <span>Requester: <strong className="text-slate-800">{req.studentName}</strong> {req.rollNo ? `(${req.rollNo})` : ''}</span>
                      )}
                      {req.department && (
                        <span>Branch: <strong className="text-slate-800">{req.department}</strong></span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-slate-400">Change Status:</span>
                      <select
                        value={req.status}
                        onChange={(e) => onUpdateKnowledgeRequestStatus(req.id, e.target.value as any)}
                        className="bg-slate-50 border border-slate-200 rounded-lg text-xs py-1 px-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                      >
                        <option value="pending">Pending</option>
                        <option value="uploaded">Uploaded / Resolved</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 4. UNRESOLVED QUERIES & GAP ANALYSIS VIEW */}
      {activeAdminSubTab === 'unresolved' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-900">Unresolved Queries & Information Gaps</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              These recurring queries had low confidence or required human support ticket escalation. Convert them directly into official Knowledge Base entries.
            </p>
          </div>

          <div className="space-y-3">
            {analytics.unresolvedQuestions.map((item) => (
              <div
                key={item.id}
                id={`unres-item-${item.id}`}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-100 text-amber-800 rounded">
                      Asked {item.timesAsked} times
                    </span>
                    <span className="text-xs text-slate-400">• Persona: {item.userRole}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mt-1">"{item.query}"</h4>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleResolveUnresolved(item.query)}
                    className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors shadow-xs"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add to Knowledge Base
                  </button>
                  <button
                    onClick={() => onAskBot(item.query)}
                    className="px-3 py-1.5 border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl text-xs font-medium"
                  >
                    Simulate Query
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add FAQ Modal */}
      {showAddFaqModal && (
        <div
          id="modal-add-faq"
          className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900">
              Publish New Campus Knowledge Entry
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Once published, the Gemini 3.6 Flash NLU engine will instantly use this ground-truth data to answer future student inquiries.
            </p>

            <form onSubmit={handleCreateFaq} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Standard Question / Query</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. What is the deadline to submit the hostel vacate form?"
                  value={newFaqData.question}
                  onChange={(e) => setNewFaqData({ ...newFaqData, question: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Verified Official Answer</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Provide precise details, URLs, deadlines, officer names, or room numbers..."
                  value={newFaqData.answer}
                  onChange={(e) => setNewFaqData({ ...newFaqData, answer: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Domain Category</label>
                  <select
                    value={newFaqData.category}
                    onChange={(e) => setNewFaqData({ ...newFaqData, category: e.target.value as IntentType })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  >
                    <option value="admissions">Admissions</option>
                    <option value="academics">Academics & Timetables</option>
                    <option value="exams">Examinations</option>
                    <option value="placements">Placements</option>
                    <option value="hostels">Hostels & Dining</option>
                    <option value="fees_scholarships">Fees & Scholarships</option>
                    <option value="facilities">Facilities & IT</option>
                    <option value="faculty_contact">Faculty Contacts</option>
                    <option value="general">General Campus</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Governing Department</label>
                  <input
                    type="text"
                    required
                    value={newFaqData.department}
                    onChange={(e) => setNewFaqData({ ...newFaqData, department: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Search Keywords (Comma-separated)</label>
                <input
                  type="text"
                  placeholder="e.g. vacate, refund, security deposit, warden"
                  value={newFaqData.keywords}
                  onChange={(e) => setNewFaqData({ ...newFaqData, keywords: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="mt-6 flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  id="btn-cancel-faq-modal"
                  onClick={() => setShowAddFaqModal(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="btn-submit-faq-form"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors"
                >
                  Publish Knowledge
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
