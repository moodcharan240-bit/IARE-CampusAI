import React, { useState } from 'react';
import {
  Calendar,
  Briefcase,
  GraduationCap,
  Home,
  Building2,
  FileText,
  Search,
  MessageSquare,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Clock,
  MapPin,
  Mail,
  Phone,
  CheckCircle2,
  AlertTriangle,
  Download,
  BookOpen,
  FileQuestion,
  Tag,
  Globe,
  Copy,
  Check,
  Code,
  Laptop,
  Award,
  TrendingUp,
  ShieldCheck,
  Book,
  Bus,
  Compass,
  Lightbulb,
  Atom,
  Users,
  ShieldAlert,
  Users2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  ExamScheduleItem,
  PlacementDrive,
  HostelInfo,
  CampusDepartment,
  CircularNotice,
  CampusFAQ,
  CampusGuideline,
  KnowledgeRequest,
  IarePortalLink
} from '../types';
import { IARE_OFFICIAL_LINKS } from '../data/mockCampusData';

interface CampusHubProps {
  exams: ExamScheduleItem[];
  placements: PlacementDrive[];
  hostels: HostelInfo[];
  departments: CampusDepartment[];
  circulars: CircularNotice[];
  faqs: CampusFAQ[];
  guidelines?: CampusGuideline[];
  knowledgeRequests?: KnowledgeRequest[];
  links?: IarePortalLink[];
  onAskBot: (question: string) => void;
  onOpenSummarizer: (circularId: string) => void;
  onRequestKnowledgeModal?: (type?: 'timetable' | 'guideline' | 'circular' | 'placement', topic?: string) => void;
}

export const CampusHub: React.FC<CampusHubProps> = ({
  exams,
  placements,
  hostels,
  departments,
  circulars,
  faqs,
  guidelines = [],
  knowledgeRequests = [],
  links = IARE_OFFICIAL_LINKS,
  onAskBot,
  onOpenSummarizer,
  onRequestKnowledgeModal,
}) => {
  const [activeCategory, setActiveCategory] = useState<
    'links' | 'exams' | 'guidelines' | 'placements' | 'admissions' | 'hostels' | 'directory' | 'circulars' | 'faqs'
  >('links');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSemester, setSelectedSemester] = useState<string>('all');
  const [selectedGuidelineCategory, setSelectedGuidelineCategory] = useState<string>('all');
  const [selectedLinkCategory, setSelectedLinkCategory] = useState<string>('all');
  const [copiedLinkUrl, setCopiedLinkUrl] = useState<string | null>(null);

  const handleCopyLink = (url: string) => {
    navigator.clipboard?.writeText(url);
    setCopiedLinkUrl(url);
    setTimeout(() => setCopiedLinkUrl(null), 2500);
  };

  // Filter links
  const allLinks = links && links.length > 0 ? links : IARE_OFFICIAL_LINKS;
  const filteredLinks = allLinks.filter((l) => {
    const matchSearch =
      l.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.url.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat = selectedLinkCategory === 'all' || l.category === selectedLinkCategory;
    return matchSearch && matchCat;
  });

  const linkCategories = ['all', ...Array.from(new Set(allLinks.map(l => l.category)))];

  // Filter exams
  const filteredExams = exams.filter((e) => {
    const matchSearch =
      e.courseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.venue.toLowerCase().includes(searchTerm.toLowerCase());
    const matchSem = selectedSemester === 'all' || e.semester.toString() === selectedSemester;
    return matchSearch && matchSem;
  });

  // Filter guidelines
  const filteredGuidelines = guidelines.filter((g) => {
    const matchSearch =
      g.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (g.code && g.code.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchCat = selectedGuidelineCategory === 'all' || g.category === selectedGuidelineCategory;
    return matchSearch && matchCat;
  });

  // Filter placements
  const filteredPlacements = placements.filter((p) =>
    p.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Filter circulars
  const filteredCirculars = circulars.filter((c) =>
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Filter FAQs
  const filteredFaqs = faqs.filter((f) =>
    f.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.keywords.some((k) => k.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold px-2.5 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full inline-flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Live Campus Knowledge Base
          </span>
          <h2 className="text-xl sm:text-2xl font-bold mt-2 text-white">
            IARE Campus Knowledge & Autonomous Records Portal
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Access verified IARE academic timetables, SAMVIDH & BuildIT records, PAT placement drives, Bharadwaja aero labs, Dundigal hostel mess menus, and official circulars.
          </p>
        </div>

        {/* Global Search Bar */}
        <div className="w-full md:w-80">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="input-hub-search"
              placeholder="Search exams, companies, FAQs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-slate-900 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Category Navigation Pills */}
      <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-200">
        <div className="flex items-center gap-2">
          {[
            { id: 'links', label: `Official Links (${allLinks.length})`, icon: Globe },
            { id: 'exams', label: 'CIE & SEE Timetables', icon: Calendar },
            { id: 'guidelines', label: `Guidelines & Regulations (${guidelines.length})`, icon: BookOpen },
            { id: 'placements', label: 'PAT Placement Drives', icon: Briefcase },
            { id: 'admissions', label: 'TG EAPCET Admissions', icon: GraduationCap },
            { id: 'hostels', label: 'Hostels & Mess Dining', icon: Home },
            { id: 'directory', label: 'Departments & Directory', icon: Building2 },
            { id: 'circulars', label: 'Official Circulars', icon: FileText },
            { id: 'faqs', label: 'Campus FAQs (All)', icon: MessageSquare },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                id={`hub-tab-${tab.id}`}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {onRequestKnowledgeModal && (
          <button
            id="btn-hub-request-document"
            onClick={() => onRequestKnowledgeModal('timetable', '')}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold rounded-xl whitespace-nowrap shadow-xs transition-colors shrink-0"
          >
            <FileQuestion className="w-3.5 h-3.5" />
            <span>Request Timetable / Guideline</span>
          </button>
        )}
      </div>

      {/* 0. OFFICIAL LINKS & PORTALS DIRECTORY SECTION */}
      {activeCategory === 'links' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-2xs">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">IARE Official Links & Portals Directory</h3>
                <span className="text-xs font-bold px-2 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full">
                  Autonomous Institute
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Verified URLs for SAMVIDH ERP, BuildIT, Akanksha Courseware, Exams, Placement Drives, Admissions, and Central Library at one place.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500">Category:</span>
              <select
                value={selectedLinkCategory}
                onChange={(e) => setSelectedLinkCategory(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl text-xs py-1.5 px-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Portals ({allLinks.length})</option>
                {linkCategories.filter(c => c !== 'all').map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <button
                onClick={() => onAskBot('Provide a complete breakdown of all IARE student portals, ERP logins, and syllabus links')}
                className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>Ask AI About Portals</span>
              </button>
            </div>
          </div>

          {/* Quick Category Jump Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {linkCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedLinkCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedLinkCategory === cat
                    ? 'bg-slate-900 text-white font-semibold'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {cat === 'all' ? 'All Portals' : cat}
              </button>
            ))}
          </div>

          {/* Grid of Link Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredLinks.map((link) => (
              <div
                key={link.id}
                id={`hub-link-${link.id}`}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-md">
                      {link.category}
                    </span>
                    {link.highlightBadge && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md">
                        {link.highlightBadge}
                      </span>
                    )}
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 mt-2.5 group-hover:text-indigo-600 transition-colors">
                    {link.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {link.description}
                  </p>

                  <div className="mt-3 p-2 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-slate-500 truncate select-all">
                      {link.url}
                    </span>
                    <button
                      onClick={() => handleCopyLink(link.url)}
                      title="Copy URL"
                      className="p-1 rounded bg-white hover:bg-slate-200 text-slate-600 border border-slate-200 text-xs transition-colors shrink-0"
                    >
                      {copiedLinkUrl === link.url ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2 px-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                  >
                    <span>Visit Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={() => onAskBot(`Explain how to use ${link.title} (${link.url}) and what services are available on this portal`)}
                    className="py-2 px-3 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Ask Bot</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 1. EXAMINATIONS SECTION */}
      {activeCategory === 'exams' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Autumn 2026 Examination & CIE Timetable</h3>
              <p className="text-xs text-slate-500">Official Autonomous Examination Branch Schedules • Min 75% attendance</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500">Semester:</span>
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg text-xs py-1.5 px-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Semesters (1 - 8)</option>
                <option value="1">1st Semester</option>
                <option value="3">3rd Semester</option>
                <option value="5">5th Semester</option>
                <option value="7">7th Semester</option>
              </select>

              {onRequestKnowledgeModal && (
                <button
                  id="btn-request-timetable-hub"
                  onClick={() => onRequestKnowledgeModal('timetable', 'Missing Department Timetable')}
                  className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                >
                  <FileQuestion className="w-3 h-3" /> Request Missing Timetable
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredExams.map((exam) => (
              <div
                key={exam.id}
                id={`hub-exam-${exam.id}`}
                className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded border border-indigo-100">
                      {exam.courseCode}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">Sem {exam.semester}</span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900">{exam.courseName}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{exam.department}</p>

                  <div className="mt-3 space-y-1.5 text-xs text-slate-700">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                      <span>{exam.date} ({exam.duration})</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-indigo-500" />
                      <span>{exam.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                      <span>{exam.venue}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => {
                      confetti({ particleCount: 30, spread: 50 });
                      alert(`Hall Ticket for ${exam.courseCode} (${exam.courseName}) is authorized. Exam Venue: ${exam.venue}`);
                    }}
                    className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1"
                  >
                    <Download className="w-3 h-3" /> Hall Ticket
                  </button>

                  <button
                    onClick={() => onAskBot(`What is the syllabus and exam hall rules for ${exam.courseCode} ${exam.courseName}?`)}
                    className="text-xs bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-lg font-medium flex items-center gap-1 transition-colors"
                  >
                    <MessageSquare className="w-3 h-3" /> Ask Bot
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. GUIDELINES & REGULATIONS SECTION */}
      {activeCategory === 'guidelines' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Official Autonomous Guidelines & Institutional Regulations</h3>
              <p className="text-xs text-slate-500">Verified policies covering attendance, condonation, exams, placements, hostel discipline, and anti-ragging</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500">Category:</span>
              <select
                value={selectedGuidelineCategory}
                onChange={(e) => setSelectedGuidelineCategory(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg text-xs py-1.5 px-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 font-medium"
              >
                <option value="all">All Categories</option>
                <option value="Academic Regulations">Academic Regulations</option>
                <option value="Attendance & Condonation">Attendance & Condonation</option>
                <option value="Examination & Grading">Examination & Grading</option>
                <option value="Placements & Internships">Placements & Internships</option>
                <option value="Hostel & Discipline">Hostel & Discipline</option>
                <option value="Anti-Ragging">Anti-Ragging</option>
                <option value="Library & Labs">Library & Aero Labs</option>
              </select>

              {onRequestKnowledgeModal && (
                <button
                  id="btn-guidelines-request"
                  onClick={() => onRequestKnowledgeModal('guideline', 'New Guideline / Regulation Request')}
                  className="px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-bold flex items-center gap-1 transition-colors shadow-xs"
                >
                  <FileQuestion className="w-3.5 h-3.5" /> Request New Guideline
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGuidelines.map((g) => (
              <div
                key={g.id}
                id={`hub-gdl-${g.id}`}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-sky-100 text-sky-800 rounded">
                          {g.category}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">{g.code || 'IARE'}</span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mt-1">{g.title}</h4>
                      <p className="text-[11px] text-slate-500">{g.department} • Batch {g.effectiveYear}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                    {g.summary}
                  </p>

                  {g.keyPoints && g.keyPoints.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[11px] font-bold text-slate-800">Key Regulatory Rules:</span>
                      {g.keyPoints.slice(0, 3).map((point, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {g.tags && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {g.tags.map((t, tIdx) => (
                        <span key={`${g.id}-tag-${t}-${tIdx}`} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <a
                    href={g.pdfUrl || 'https://iare.ac.in'}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" /> Official PDF
                  </a>

                  <button
                    onClick={() => onAskBot(`Explain the ${g.title} regulations and rules in detail`)}
                    className="px-3 py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold rounded-lg flex items-center gap-1 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> Ask AI Bot
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. PLACEMENTS SECTION */}
      {activeCategory === 'placements' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Placement and Training (PAT) Cell (Batch 2027)</h3>
              <p className="text-xs text-slate-500">Autonomous Tier-1 Dream & Super Dream recruitment (Amazon, Qualcomm, Collins Aerospace)</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-lg">
              PAT Registered Batch 2027
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPlacements.map((drive) => (
              <div
                key={drive.id}
                id={`hub-plc-${drive.id}`}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs hover:shadow-sm transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-bold px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded">
                      {drive.status.replace('_', ' ').toUpperCase()}
                    </span>
                    <h4 className="text-base font-bold text-slate-900 mt-1">{drive.company}</h4>
                    <p className="text-xs font-medium text-slate-600">{drive.role}</p>
                  </div>
                  <span className="text-sm font-extrabold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-xl">
                    {drive.ctc}
                  </span>
                </div>

                <p className="text-xs text-slate-600 mt-3">{drive.description}</p>

                <div className="mt-3 p-3 bg-slate-50 rounded-lg text-xs space-y-1 text-slate-700">
                  <p>• Min CGPA: <strong>{drive.eligibility.minCgpa}+</strong></p>
                  <p>• Eligible Branches: <strong>{drive.eligibility.eligibleBranches.join(', ')}</strong></p>
                  <p>• Application Deadline: <strong className="text-amber-700">{drive.deadline}</strong></p>
                  <p>• Drive Date: <strong>{drive.driveDate}</strong> ({drive.location})</p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onAskBot(`What is the selection process and eligibility for ${drive.company}?`)}
                    className="text-xs text-slate-600 hover:text-slate-900 font-semibold flex items-center gap-1"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-indigo-600" /> Prep Tips
                  </button>

                  <button
                    onClick={() => {
                      confetti({ particleCount: 40, spread: 60 });
                      onAskBot(`I would like to apply for the ${drive.company} ${drive.role} drive via PAT Cell`);
                    }}
                    className="text-xs px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition-colors flex items-center gap-1"
                  >
                    Apply on PAT Portal <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. ADMISSIONS SECTION */}
      {activeCategory === 'admissions' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold mb-3">
                <GraduationCap className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">B.Tech Engineering (EAPCET: IARE)</h4>
              <p className="text-xs text-slate-600 mt-1">
                Aeronautical (AE), CSE, CSE (AI & ML), CSE (Data Science), ECE, IT, EEE, Mechanical.
              </p>
              <div className="mt-3 text-xs space-y-1 text-slate-700">
                <p>• EAPCET Code: <strong>IARE</strong></p>
                <p>• Category A: TG EAPCET Convener Quota</p>
                <p>• Category B: Management Quota (JEE / Inter %)</p>
              </div>
              <button
                onClick={() => onAskBot('What are the TG EAPCET cutoff ranks for B.Tech Aeronautical and CSE at IARE?')}
                className="mt-4 w-full py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-xs font-semibold"
              >
                Inquire IARE Cutoffs
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold mb-3">
                <Sparkles className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">Scholarships & Fee Reimbursement</h4>
              <p className="text-xs text-slate-600 mt-1">
                Telangana ePASS Fee Reimbursement, Merit Scholarships & Special Wards concessions.
              </p>
              <div className="mt-3 text-xs space-y-1 text-slate-700">
                <p>• TS ePASS: 100% / Partial Tuition Coverage</p>
                <p>• EAPCET &lt; 5000 Rank: Institutional Merit Award</p>
                <p>• Defense / Sports Quota: Concession Available</p>
              </div>
              <button
                onClick={() => onAskBot('How to apply for Telangana ePASS fee reimbursement and IARE merit scholarships?')}
                className="mt-4 w-full py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg text-xs font-semibold"
              >
                Scholarship Details
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs">
              <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center font-bold mb-3">
                <Clock className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">Postgraduate & MBA / M.Tech</h4>
              <p className="text-xs text-slate-600 mt-1">
                M.Tech Aerospace / CSE / Embedded Systems, MBA (Finance, HR, Marketing, Operations).
              </p>
              <div className="mt-3 text-xs space-y-1 text-slate-700">
                <p>• ICET / PGECET / GATE Qualified</p>
                <p>• Autonomous Curriculum with Project Internships</p>
                <p>• Industry Collaborated Labs & Certifications</p>
              </div>
              <button
                onClick={() => onAskBot('What are the MBA and M.Tech admission eligibility criteria at IARE?')}
                className="mt-4 w-full py-2 bg-violet-50 text-violet-700 hover:bg-violet-100 rounded-lg text-xs font-semibold"
              >
                Inquire PG Programs
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. HOSTELS & MESS SECTION */}
      {activeCategory === 'hostels' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hostels.map((hostel) => (
              <div
                key={hostel.id}
                id={`hub-hostel-${hostel.id}`}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-bold px-2 py-0.5 bg-amber-100 text-amber-800 rounded">
                      {hostel.gender}
                    </span>
                    <h4 className="text-base font-bold text-slate-900 mt-1">{hostel.blockName}</h4>
                    <p className="text-xs text-slate-500">Warden: {hostel.warden} ({hostel.wardenContact})</p>
                  </div>
                  <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded font-medium">
                    Curfew: {hostel.curfewTime}
                  </span>
                </div>

                <div className="mt-4 p-3 bg-amber-50/60 rounded-xl border border-amber-100">
                  <span className="text-xs font-bold text-amber-900 block mb-2">🍽️ Today's Dining Schedule</span>
                  <div className="space-y-1 text-xs text-slate-700">
                    <p><strong className="text-amber-800">Breakfast:</strong> {hostel.messToday.breakfast}</p>
                    <p><strong className="text-amber-800">Lunch:</strong> {hostel.messToday.lunch}</p>
                    <p><strong className="text-amber-800">Snacks:</strong> {hostel.messToday.snacks}</p>
                    <p><strong className="text-amber-800">Dinner:</strong> {hostel.messToday.dinner}</p>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 rounded bg-slate-50 border border-slate-100">
                    <span className="text-[10px] text-slate-500 block">Single AC</span>
                    <span className="font-bold text-slate-800">{hostel.roomTypes.singleAc.feePerSem}</span>
                  </div>
                  <div className="p-2 rounded bg-slate-50 border border-slate-100">
                    <span className="text-[10px] text-slate-500 block">Double AC</span>
                    <span className="font-bold text-slate-800">{hostel.roomTypes.doubleAc.feePerSem}</span>
                  </div>
                  <div className="p-2 rounded bg-slate-50 border border-slate-100">
                    <span className="text-[10px] text-slate-500 block">Triple Non-AC</span>
                    <span className="font-bold text-slate-800">{hostel.roomTypes.tripleNonAc.feePerSem}</span>
                  </div>
                </div>

                <button
                  onClick={() => onAskBot(`What is the room allotment process for ${hostel.blockName}?`)}
                  className="mt-4 w-full py-2 bg-amber-50 text-amber-800 hover:bg-amber-100 rounded-lg text-xs font-semibold flex items-center justify-center gap-1"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Ask Bot About Room Allotment
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. DIRECTORY & MAPS SECTION */}
      {activeCategory === 'directory' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {departments.map((dept) => (
            <div
              key={dept.id}
              id={`hub-dept-${dept.id}`}
              className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-2 py-0.5 bg-violet-100 text-violet-800 rounded">
                  {dept.code}
                </span>
                <span className="text-xs text-slate-500">{dept.officeHours}</span>
              </div>

              <h4 className="text-sm font-bold text-slate-900 mt-2">{dept.name}</h4>

              <div className="mt-3 space-y-1.5 text-xs text-slate-700">
                <p>• HOD: <strong>{dept.hod}</strong></p>
                <p>• Location: <strong>{dept.building}, {dept.floor}</strong></p>
                <p>• Email: <a href={`mailto:${dept.email}`} className="text-indigo-600 underline">{dept.email}</a></p>
                <p>• Phone: <strong>{dept.phone}</strong></p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <button
                  onClick={() => onAskBot(`Where is ${dept.building} and how do I navigate there from main gate?`)}
                  className="text-xs text-violet-700 hover:text-violet-900 font-semibold flex items-center gap-1"
                >
                  <MapPin className="w-3.5 h-3.5" /> Walking Route
                </button>
                <button
                  onClick={() => onAskBot(`Schedule appointment with HOD of ${dept.code}`)}
                  className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1.5 rounded-lg font-medium"
                >
                  Contact Office
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 6. CIRCULARS SECTION */}
      {activeCategory === 'circulars' && (
        <div className="space-y-3">
          {filteredCirculars.map((circ) => (
            <div
              key={circ.id}
              id={`hub-circ-${circ.id}`}
              className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                    circ.urgency === 'urgent' ? 'bg-rose-100 text-rose-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {circ.urgency}
                  </span>
                  <span className="text-xs text-slate-400">{circ.circularNo}</span>
                  <span className="text-xs text-slate-400">• {circ.date}</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 mt-1">{circ.title}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{circ.department}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  id={`btn-summarize-circ-${circ.id}`}
                  onClick={() => onOpenSummarizer(circ.id)}
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" /> AI Summary
                </button>

                <button
                  onClick={() => onAskBot(`Explain the official circular ${circ.circularNo} in simple terms`)}
                  className="px-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-medium"
                >
                  Ask Bot
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 7. ALL FAQS SECTION */}
      {activeCategory === 'faqs' && (
        <div className="space-y-3">
          {filteredFaqs.map((faq) => (
            <div
              key={faq.id}
              id={`hub-faq-${faq.id}`}
              className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                  {faq.category} • {faq.department}
                </span>
                <span className="text-[11px] text-slate-400">{faq.popularity} Views</span>
              </div>
              <h4 className="text-sm font-bold text-slate-900">{faq.question}</h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{faq.answer}</p>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {faq.keywords.map((k, kIdx) => (
                    <span key={`${faq.id}-kw-${k}-${kIdx}`} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                      #{k}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => onAskBot(`Tell me more about: ${faq.question}`)}
                  className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Ask In Chat
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
