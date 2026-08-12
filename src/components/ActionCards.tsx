import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Briefcase,
  GraduationCap,
  Home,
  Utensils,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  CheckCircle2,
  Phone,
  Mail,
  User,
  Ticket,
  Send,
  Building2,
  Sparkles,
  DollarSign,
  BookOpen,
  FileQuestion,
  Download,
  FileText,
  ShieldAlert,
  Copy,
  Check,
  Globe,
  Search,
  Code,
  Laptop,
  Award,
  TrendingUp,
  ShieldCheck,
  Book,
  Bus,
  Compass
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ActionCard, ExamScheduleItem, PlacementDrive, CampusEvent, HostelInfo, CampusDepartment, CampusGuideline, IarePortalLink, FacultyMember } from '../types';

interface ActionCardsProps {
  cards: ActionCard[];
  onSelectPrompt?: (prompt: string) => void;
  onCreateTicketModal?: (initialData: { category: string; subject: string; description: string }) => void;
  onRequestKnowledgeModal?: (type?: 'timetable' | 'guideline' | 'circular' | 'placement', topic?: string) => void;
}

// Subcomponent for interactive Quick Links Card
const QuickLinksActionCard: React.FC<{
  card: ActionCard;
  onSelectPrompt?: (prompt: string) => void;
}> = ({ card, onSelectPrompt }) => {
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const rawLinks = card.data?.links || [];
  
  // Normalize links (handles both simple { label, url } and rich IarePortalLink)
  const normalizedLinks: IarePortalLink[] = rawLinks.map((l: any, idx: number) => {
    if (l.title && l.url) {
      return l as IarePortalLink;
    }
    return {
      id: `link-${idx}`,
      title: l.label || l.title || 'IARE Portal',
      url: l.url || 'https://www.iare.ac.in',
      category: l.category || 'Core ERP & Portals',
      description: l.description || 'Official IARE portal and web resource.',
      highlightBadge: l.badge || 'Official Link',
      popular: l.popular ?? true,
    };
  });

  const categories = ['All', ...Array.from(new Set(normalizedLinks.map(l => l.category)))];

  const filteredLinks = normalizedLinks.filter(link => {
    const matchesCat = selectedCat === 'All' || link.category === selectedCat;
    const matchesSearch = searchTerm === '' ||
      link.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      link.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      link.url.toLowerCase().includes(searchTerm.toLowerCase()) ||
      link.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleCopy = (url: string) => {
    navigator.clipboard?.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2500);
  };

  return (
    <div
      id={`card-${card.id}`}
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm space-y-3.5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold shrink-0">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900">{card.title || 'IARE Official Links Directory'}</h4>
            <p className="text-xs text-slate-500">{card.subtitle || 'All Autonomous Portals at One Place'}</p>
          </div>
        </div>
        <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full self-start sm:self-auto">
          {filteredLinks.length} Portals Available
        </span>
      </div>

      {/* Search and Category Filter */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search links by name, URL, or service..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
          />
        </div>

        {/* Categories Horizontal Scroll */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[11px]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap transition-colors ${
                selectedCat === cat
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200/70 text-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Link Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-80 overflow-y-auto pr-1">
        {filteredLinks.length > 0 ? (
          filteredLinks.map((link) => (
            <div
              key={link.id}
              className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-100 flex flex-col justify-between gap-2 transition-all group"
            >
              <div>
                <div className="flex items-start justify-between gap-1.5">
                  <span className="text-[10px] font-bold px-1.5 py-0.5 bg-indigo-100/80 text-indigo-800 rounded">
                    {link.category}
                  </span>
                  {link.highlightBadge && (
                    <span className="text-[9px] font-semibold text-emerald-700 bg-emerald-100/60 px-1.5 py-0.2 rounded">
                      {link.highlightBadge}
                    </span>
                  )}
                </div>
                <h5 className="text-xs font-bold text-slate-900 mt-1.5 group-hover:text-indigo-600 transition-colors">
                  {link.title}
                </h5>
                <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5 leading-relaxed">
                  {link.description}
                </p>
                <div className="text-[10px] font-mono text-slate-400 mt-1 truncate">
                  {link.url}
                </div>
              </div>

              <div className="flex items-center gap-1.5 pt-1.5 border-t border-slate-200/50">
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-1 px-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors shadow-xs"
                >
                  <span>Open Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <button
                  onClick={() => handleCopy(link.url)}
                  title="Copy link address"
                  className="p-1.5 bg-white hover:bg-slate-200 text-slate-600 border border-slate-200 rounded-lg text-xs transition-colors shrink-0"
                >
                  {copiedUrl === link.url ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                  )}
                </button>

                {onSelectPrompt && (
                  <button
                    onClick={() => onSelectPrompt(`Tell me more details and user guidelines for ${link.title} (${link.url})`)}
                    title="Ask AI about this portal"
                    className="p-1.5 bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 rounded-lg text-xs transition-colors shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-6 text-center text-xs text-slate-400">
            No portals found matching "{searchTerm}". Try another search keyword!
          </div>
        )}
      </div>

      {onSelectPrompt && (
        <div className="pt-1 text-center">
          <button
            onClick={() => onSelectPrompt('Provide a complete breakdown of all IARE student portals, ERP logins, and syllabus links')}
            className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            Ask AI: Compare SAMVIDH, BuildIT, and Akanksha Portals →
          </button>
        </div>
      )}
    </div>
  );
};

export const ActionCards: React.FC<ActionCardsProps> = ({
  cards,
  onSelectPrompt,
  onCreateTicketModal,
  onRequestKnowledgeModal,
}) => {
  const [activePlacementModal, setActivePlacementModal] = useState<PlacementDrive | null>(null);
  const [activeGuidelineModal, setActiveGuidelineModal] = useState<CampusGuideline | null>(null);
  const [activeFacultyModal, setActiveFacultyModal] = useState<FacultyMember | null>(null);
  const [downloadedExam, setDownloadedExam] = useState<string | null>(null);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketDesc, setTicketDesc] = useState('');
  const [ticketSubmitted, setTicketSubmitted] = useState(false);

  const handleDownloadHallTicket = (exam: ExamScheduleItem) => {
    setDownloadedExam(exam.id);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
    });
    setTimeout(() => {
      setDownloadedExam(null);
    }, 4000);
  };

  if (!cards || cards.length === 0) return null;

  return (
    <div className="mt-4 space-y-4">
      {cards.map((card) => {
        // 1. Exam Schedule Card
        if (card.type === 'exam_schedule' && card.data?.exams) {
          const exams: ExamScheduleItem[] = card.data.exams;
          return (
            <div
              key={card.id}
              id={`card-${card.id}`}
              className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow transition-shadow"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">{card.title}</h4>
                    <p className="text-xs text-slate-500">{card.subtitle || 'Official Timetable'}</p>
                  </div>
                </div>
                <span className="text-xs font-medium bg-sky-50 text-sky-800 px-2.5 py-1 rounded-full">
                  Autumn 2026 (IARE)
                </span>
              </div>

              <div className="space-y-2.5">
                {exams.slice(0, 3).map((exam) => (
                  <div
                    key={exam.id}
                    className="p-3 rounded-lg bg-slate-50 border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-1.5 py-0.5 bg-indigo-100 text-indigo-800 rounded">
                          {exam.courseCode}
                        </span>
                        <span className="text-xs font-medium text-slate-900 line-clamp-1">{exam.courseName}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-slate-600">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          {exam.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {exam.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          {exam.venue}
                        </span>
                      </div>
                    </div>

                    <button
                      id={`btn-hallticket-${exam.id}`}
                      onClick={() => handleDownloadHallTicket(exam)}
                      className={`text-xs font-medium px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors flex items-center justify-center gap-1.5 ${
                        downloadedExam === exam.id
                          ? 'bg-emerald-600 text-white'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      }`}
                    >
                      {downloadedExam === exam.id ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Downloaded!
                        </>
                      ) : (
                        <>
                          <Ticket className="w-3.5 h-3.5" />
                          Get Hall Ticket
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>

              {onSelectPrompt && (
                <button
                  id="btn-view-all-exams"
                  onClick={() => onSelectPrompt('Show complete exam timetable for all semesters')}
                  className="w-full mt-3 text-xs text-center text-indigo-600 hover:text-indigo-800 font-medium py-1 flex items-center justify-center gap-1"
                >
                  View full departmental exam calendar <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          );
        }

        // 2. Placement Drive Card
        if (card.type === 'placement_drive' && card.data?.drives) {
          const drives: PlacementDrive[] = card.data.drives;
          return (
            <div
              key={card.id}
              id={`card-${card.id}`}
              className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">{card.title}</h4>
                    <p className="text-xs text-slate-500">{card.subtitle || 'Batch 2027 PAT Cell Portal'}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Day 1 Open
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {drives.slice(0, 4).map((drive) => (
                  <div
                    key={drive.id}
                    className="p-3 rounded-lg border border-slate-100 bg-slate-50/70 hover:bg-slate-50 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-slate-900">{drive.company}</span>
                        <span className="text-xs font-semibold text-emerald-700 bg-emerald-100/70 px-1.5 py-0.5 rounded">
                          {drive.ctc}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 font-medium line-clamp-1">{drive.role}</p>
                      <div className="mt-2 text-[11px] text-slate-500 space-y-0.5">
                        <p>Min CGPA: <span className="font-semibold text-slate-700">{drive.eligibility.minCgpa}+</span></p>
                        <p>Deadline: <span className="text-amber-700 font-medium">{drive.deadline}</span></p>
                      </div>
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center justify-between">
                      <span className="text-[11px] text-slate-400">{drive.openings} Openings</span>
                      <button
                        id={`btn-drive-${drive.id}`}
                        onClick={() => setActivePlacementModal(drive)}
                        className="text-xs text-emerald-700 hover:text-emerald-900 font-medium flex items-center gap-0.5"
                      >
                        Details <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        // 3. Hostel & Dining Card
        if (card.type === 'hostel_dining' && card.data) {
          const hostel: HostelInfo = card.data;
          return (
            <div
              key={card.id}
              id={`card-${card.id}`}
              className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                    <Utensils className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">{card.title}</h4>
                    <p className="text-xs text-slate-500">Live Campus Food & Accommodation</p>
                  </div>
                </div>
                <span className="text-xs bg-amber-50 text-amber-700 font-medium px-2 py-0.5 rounded-full">
                  Curfew: {hostel.curfewTime || '10:00 PM'}
                </span>
              </div>

              {/* Mess Menu Today */}
              {hostel.messToday && (
                <div className="bg-amber-50/50 border border-amber-100 rounded-lg p-3 mb-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 mb-2">
                    <Utensils className="w-3.5 h-3.5" /> Today's Scheduled Dining Menu
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="bg-white p-2 rounded border border-amber-100/80">
                      <span className="font-semibold text-amber-800 block text-[11px]">🍳 Breakfast (7:30 - 9:30 AM)</span>
                      <p className="text-slate-700 text-xs mt-0.5">{hostel.messToday.breakfast}</p>
                    </div>
                    <div className="bg-white p-2 rounded border border-amber-100/80">
                      <span className="font-semibold text-amber-800 block text-[11px]">🍛 Lunch (12:30 - 2:30 PM)</span>
                      <p className="text-slate-700 text-xs mt-0.5">{hostel.messToday.lunch}</p>
                    </div>
                    <div className="bg-white p-2 rounded border border-amber-100/80">
                      <span className="font-semibold text-amber-800 block text-[11px]">☕ Evening Snacks (5:00 - 6:30 PM)</span>
                      <p className="text-slate-700 text-xs mt-0.5">{hostel.messToday.snacks}</p>
                    </div>
                    <div className="bg-white p-2 rounded border border-amber-100/80">
                      <span className="font-semibold text-amber-800 block text-[11px]">🍲 Dinner (7:45 - 9:45 PM)</span>
                      <p className="text-slate-700 text-xs mt-0.5">{hostel.messToday.dinner}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Room Tariffs */}
              {hostel.roomTypes && (
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 rounded bg-slate-50 border border-slate-100">
                    <span className="text-[11px] text-slate-500 block">Single AC</span>
                    <span className="font-bold text-slate-800">{hostel.roomTypes.singleAc.feePerSem}</span>
                  </div>
                  <div className="p-2 rounded bg-slate-50 border border-slate-100">
                    <span className="text-[11px] text-slate-500 block">Double AC</span>
                    <span className="font-bold text-slate-800">{hostel.roomTypes.doubleAc.feePerSem}</span>
                  </div>
                  <div className="p-2 rounded bg-slate-50 border border-slate-100">
                    <span className="text-[11px] text-slate-500 block">Triple Non-AC</span>
                    <span className="font-bold text-slate-800">{hostel.roomTypes.tripleNonAc.feePerSem}</span>
                  </div>
                </div>
              )}
            </div>
          );
        }

        // 4. Admission Info Card
        if (card.type === 'admission_info') {
          return (
            <div
              key={card.id}
              id={`card-${card.id}`}
              className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">{card.title}</h4>
                    <p className="text-xs text-slate-500">Academic Year 2026-2027</p>
                  </div>
                </div>
                <span className="text-xs bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded-full">
                  Applications Open
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-lg bg-blue-50/50 border border-blue-100">
                  <span className="font-semibold text-blue-900 block mb-1">Key Application Milestones:</span>
                  <ul className="space-y-1 text-slate-700">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>TG EAPCET Code: <strong>IARE (Dundigal, Hyd)</strong></span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>Round 1 Counseling: <strong>June 30, 2026</strong></span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>Category-B Management Quota: <strong>August 25, 2026</strong></span>
                    </li>
                  </ul>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    id="btn-apply-admissions"
                    onClick={() => {
                      confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
                      if (onSelectPrompt) onSelectPrompt('What are the scholarship and ePASS criteria for IARE admissions?');
                    }}
                    className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-xs text-center transition-colors"
                  >
                    Check Scholarship & ePASS
                  </button>
                  <a
                    href="https://iare.ac.in"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-medium flex items-center gap-1"
                  >
                    IARE Portal <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          );
        }

        // 5. Navigation / Directory Card
        if (card.type === 'navigation_card' && card.data) {
          const dept: CampusDepartment = card.data;
          return (
            <div
              key={card.id}
              id={`card-${card.id}`}
              className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center font-bold">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">{card.title}</h4>
                    <p className="text-xs text-slate-500">{dept.name}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>HOD: <strong className="text-slate-900">{dept.hod}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>Location: <strong className="text-slate-900">{dept.building}, {dept.floor}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Office Hours: <strong>{dept.officeHours}</strong></span>
                </div>
                <div className="flex items-center gap-4 pt-1">
                  <a
                    href={`mailto:${dept.email}`}
                    className="flex items-center gap-1 text-violet-700 hover:text-violet-900 font-medium"
                  >
                    <Mail className="w-3 h-3" /> {dept.email}
                  </a>
                  <a
                    href={`tel:${dept.phone}`}
                    className="flex items-center gap-1 text-slate-600 hover:text-slate-900 font-medium"
                  >
                    <Phone className="w-3 h-3" /> {dept.phone}
                  </a>
                </div>
              </div>
            </div>
          );
        }

        // 6. Events Card
        if (card.type === 'events_card' && card.data?.events) {
          const events: CampusEvent[] = card.data.events;
          return (
            <div
              key={card.id}
              id={`card-${card.id}`}
              className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-pink-50 text-pink-600 flex items-center justify-center font-bold">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">{card.title}</h4>
                    <p className="text-xs text-slate-500">Upcoming Fests & Hackathons</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                {events.slice(0, 2).map((evt) => (
                  <div key={evt.id} className="p-3 rounded-lg border border-slate-100 bg-slate-50">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">{evt.title}</span>
                      <span className="text-[11px] font-medium px-2 py-0.5 bg-pink-100 text-pink-800 rounded">
                        {evt.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{evt.description}</p>
                    <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {evt.date}
                      </span>
                      <span className="font-semibold text-slate-700">{evt.registrationFee}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        // 7. Ticket Escalation Card
        if (card.type === 'ticket_card') {
          return (
            <div
              key={card.id}
              id={`card-${card.id}`}
              className="bg-white border border-amber-200 rounded-xl p-4 shadow-sm"
            >
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                  <Ticket className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">{card.title}</h4>
                  <p className="text-xs text-slate-500">Need direct human resolution from campus officers?</p>
                </div>
              </div>

              {ticketSubmitted ? (
                <div className="p-3 rounded-lg bg-emerald-50 text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Support Ticket has been generated! Helpdesk will reply within 4 business hours.</span>
                </div>
              ) : (
                <div className="space-y-2.5 text-xs">
                  <input
                    type="text"
                    placeholder="Brief issue subject (e.g. CS601 Hall Ticket Hall Error)"
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-800"
                  />
                  <textarea
                    rows={2}
                    placeholder="Details about what you need assistance with..."
                    value={ticketDesc}
                    onChange={(e) => setTicketDesc(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-800 resize-none"
                  />
                  <button
                    id="btn-submit-quick-ticket"
                    disabled={!ticketSubject.trim() || !ticketDesc.trim()}
                    onClick={() => {
                      setTicketSubmitted(true);
                      if (onCreateTicketModal) {
                        onCreateTicketModal({
                          category: 'general',
                          subject: ticketSubject,
                          description: ticketDesc,
                        });
                      }
                    }}
                    className="w-full py-2 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white rounded-lg font-medium flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" /> Submit to Department Helpdesk
                  </button>
                </div>
              )}
            </div>
          );
        }

        // 8. Quick Links Card
        if (card.type === 'quick_links' && card.data?.links) {
          return (
            <QuickLinksActionCard
              key={card.id}
              card={card}
              onSelectPrompt={onSelectPrompt}
            />
          );
        }

        // 9. Official Guidelines & Academic Regulations Card
        if (card.type === 'guideline_card' && card.data?.guidelines) {
          const guidelines: CampusGuideline[] = card.data.guidelines;
          return (
            <div
              key={card.id}
              id={`card-${card.id}`}
              className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">{card.title}</h4>
                    <p className="text-xs text-slate-500">{card.subtitle || 'Official Regulations & Policies'}</p>
                  </div>
                </div>
                <span className="text-xs font-medium bg-indigo-50 text-indigo-800 px-2.5 py-1 rounded-full">
                  Autonomous Rules
                </span>
              </div>

              <div className="space-y-2.5">
                {guidelines.slice(0, 3).map((g) => (
                  <div
                    key={g.id}
                    className="p-3 rounded-lg bg-slate-50 border border-slate-100 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-bold px-1.5 py-0.5 bg-sky-100 text-sky-800 rounded">
                            {g.category}
                          </span>
                          <span className="text-xs font-bold text-slate-900">{g.title}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2">{g.summary}</p>
                      </div>
                      <button
                        onClick={() => setActiveGuidelineModal(g)}
                        className="text-xs font-semibold px-2.5 py-1 bg-white hover:bg-slate-100 text-sky-700 border border-slate-200 rounded-lg whitespace-nowrap transition-colors flex items-center gap-1 shrink-0"
                      >
                        Read Full <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-200/60 text-[11px] text-slate-500">
                      <span>{g.department} • Batch {g.effectiveYear}</span>
                      <a
                        href={g.pdfUrl || 'https://iare.ac.in'}
                        target="_blank"
                        rel="noreferrer"
                        className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1 font-medium"
                      >
                        <Download className="w-3 h-3" /> Official PDF
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <button
                  id="btn-request-missing-guideline"
                  onClick={() => {
                    if (onRequestKnowledgeModal) {
                      onRequestKnowledgeModal('guideline', 'New Guideline / Regulation');
                    } else if (onSelectPrompt) {
                      onSelectPrompt('I want to request the admin to upload a new guideline or timetable');
                    }
                  }}
                  className="flex-1 py-2 px-3 bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <FileQuestion className="w-3.5 h-3.5 text-sky-600" />
                  Request Missing Guideline or Timetable
                </button>
                {onSelectPrompt && (
                  <button
                    onClick={() => onSelectPrompt('Show all official IARE academic regulations and attendance rules')}
                    className="py-2 px-3 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold transition-colors"
                  >
                    View All in Hub
                  </button>
                )}
              </div>
            </div>
          );
        }

        // 10. Faculty Profile Card
        if (card.type === 'faculty_card' && (card.data?.faculty || card.data?.facultyMembers)) {
          const facultyList: FacultyMember[] = card.data.facultyMembers || [card.data.faculty];
          
          return (
            <div
              key={card.id}
              id={`card-${card.id}`}
              className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{card.title || 'IARE Faculty Directory Profile'}</h4>
                    <p className="text-xs text-slate-500">{card.subtitle || 'Verified Academic Dossier & Contacts'}</p>
                  </div>
                </div>
                <span className="text-xs font-bold bg-indigo-50 text-indigo-800 border border-indigo-200 px-2.5 py-1 rounded-full">
                  {facultyList.length} Profile{facultyList.length > 1 ? 's' : ''}
                </span>
              </div>

              <div className="space-y-4">
                {facultyList.map((f) => (
                  <div
                    key={f.id}
                    className="p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-indigo-50/30 border border-slate-200/80 shadow-2xs space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row items-start gap-4">
                      {/* Photo Container */}
                      <div className="relative shrink-0 self-center sm:self-start">
                        <img
                          src={f.photo}
                          alt={f.name}
                          className="w-24 h-28 sm:w-28 sm:h-32 object-cover rounded-xl border-2 border-white shadow-md"
                        />
                        <span className="absolute -bottom-2 -right-1 bg-amber-500 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-full shadow-xs flex items-center gap-0.5">
                          ⭐ {f.rating || 4.9}
                        </span>
                      </div>

                      {/* Details Column */}
                      <div className="space-y-2 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h4 className="text-base font-bold text-slate-900 leading-tight">{f.name}</h4>
                            <p className="text-xs font-semibold text-indigo-700">{f.designation}</p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-mono font-bold bg-slate-900 text-white px-2 py-0.5 rounded-md">
                              ID: {f.employeeId}
                            </span>
                            <span className="text-[11px] font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                              {f.departmentCode}
                            </span>
                          </div>
                        </div>

                        <p className="text-xs text-slate-600 font-medium">
                          {f.department}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 bg-white/80 p-2.5 rounded-xl border border-slate-200/60">
                          <div className="flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                            <span className="truncate"><strong>Cabin:</strong> {f.cabin}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <GraduationCap className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                            <span className="truncate"><strong>Qual:</strong> {f.qualification}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                            <a href={`mailto:${f.email}`} className="text-indigo-600 hover:underline font-mono truncate">{f.email}</a>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                            <span className="font-mono truncate">{f.phone} ({f.extension})</span>
                          </div>
                        </div>

                        {/* Subjects Handled */}
                        {f.subjectsHandled && f.subjectsHandled.length > 0 && (
                          <div className="space-y-1">
                            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Subjects Handled:</span>
                            <div className="flex flex-wrap gap-1">
                              {f.subjectsHandled.map((sub, idx) => (
                                <span key={idx} className="text-[11px] font-medium bg-slate-100 text-slate-800 px-2 py-0.5 rounded-md border border-slate-200">
                                  {sub}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Research Interests */}
                        {f.researchInterests && f.researchInterests.length > 0 && (
                          <div className="space-y-1">
                            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Research Focus:</span>
                            <div className="flex flex-wrap gap-1">
                              {f.researchInterests.map((res, idx) => (
                                <span key={idx} className="text-[11px] font-semibold bg-indigo-50 text-indigo-800 px-2 py-0.5 rounded-md border border-indigo-100">
                                  {res}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="pt-2 border-t border-slate-200/60 flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => setActiveFacultyModal(f)}
                        className="flex-1 py-2 px-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-colors shadow-xs flex items-center justify-center gap-1.5"
                      >
                        <User className="w-3.5 h-3.5" />
                        View Full Dossier & Bio
                      </button>
                      <a
                        href={`mailto:${f.email}`}
                        className="py-2 px-3 bg-white hover:bg-slate-100 text-slate-800 font-semibold text-xs rounded-xl border border-slate-200 transition-colors flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5 text-indigo-600" />
                        Email Faculty
                      </a>
                      {onSelectPrompt && (
                        <button
                          onClick={() => onSelectPrompt(`How do I book an office consultation with ${f.name} (${f.employeeId}) in ${f.cabin}?`)}
                          className="py-2 px-3 bg-sky-50 hover:bg-sky-100 text-sky-800 font-bold text-xs rounded-xl border border-sky-200 transition-colors"
                        >
                          Book Office Hours
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        return null;
      })}

      {/* Faculty Profile Modal */}
      {activeFacultyModal && (
        <div
          id="modal-faculty-details"
          className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in"
        >
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={activeFacultyModal.photo}
                  alt={activeFacultyModal.name}
                  className="w-16 h-20 object-cover rounded-xl border-2 border-indigo-500 shadow-sm shrink-0"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-100 text-indigo-800 rounded">
                      ID: {activeFacultyModal.employeeId}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded">
                      {activeFacultyModal.departmentCode}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mt-1">{activeFacultyModal.name}</h3>
                  <p className="text-xs font-semibold text-indigo-700">{activeFacultyModal.designation}</p>
                </div>
              </div>
              <button
                onClick={() => setActiveFacultyModal(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center shrink-0"
              >
                ✕
              </button>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                <p>📍 <strong>Cabin:</strong> {activeFacultyModal.cabin}</p>
                <p>🕒 <strong>Office Hours:</strong> {activeFacultyModal.officeHours}</p>
                <p>🎓 <strong>Qualification:</strong> {activeFacultyModal.qualification}</p>
                <p>💼 <strong>Experience:</strong> {activeFacultyModal.experience}</p>
                <p>✉️ <strong>Email:</strong> <a href={`mailto:${activeFacultyModal.email}`} className="text-indigo-600 hover:underline font-mono">{activeFacultyModal.email}</a></p>
                <p>📞 <strong>Phone:</strong> {activeFacultyModal.phone} ({activeFacultyModal.extension})</p>
              </div>
            </div>

            {activeFacultyModal.bio && (
              <div className="space-y-1">
                <h5 className="text-xs font-bold text-slate-900">Academic & Faculty Biography:</h5>
                <p className="text-xs text-slate-600 bg-indigo-50/50 p-3 rounded-xl border border-indigo-100 leading-relaxed">
                  {activeFacultyModal.bio}
                </p>
              </div>
            )}

            {/* Subjects & Research */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 bg-slate-50 rounded-xl space-y-1.5">
                <h5 className="text-xs font-bold text-slate-900">Subjects Handled:</h5>
                <div className="flex flex-wrap gap-1">
                  {activeFacultyModal.subjectsHandled.map((s, idx) => (
                    <span key={idx} className="text-[11px] bg-white text-slate-800 px-2 py-0.5 rounded border border-slate-200">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-3 bg-indigo-50/40 rounded-xl space-y-1.5">
                <h5 className="text-xs font-bold text-slate-900">Research Focus:</h5>
                <div className="flex flex-wrap gap-1">
                  {activeFacultyModal.researchInterests.map((r, idx) => (
                    <span key={idx} className="text-[11px] bg-indigo-100/80 text-indigo-900 px-2 py-0.5 rounded font-medium">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Research Impact Metrics */}
            <div className="flex items-center justify-around p-3 bg-slate-900 text-white rounded-2xl text-center text-xs">
              <div>
                <p className="text-lg font-extrabold text-indigo-400">{activeFacultyModal.publicationsCount}</p>
                <p className="text-[10px] text-slate-400">Publications</p>
              </div>
              <div className="w-px h-8 bg-slate-800" />
              <div>
                <p className="text-lg font-extrabold text-emerald-400">{activeFacultyModal.citationsCount || 500}</p>
                <p className="text-[10px] text-slate-400">Citations</p>
              </div>
              <div className="w-px h-8 bg-slate-800" />
              <div>
                <p className="text-lg font-extrabold text-amber-400">{activeFacultyModal.scopusHIndex || 12}</p>
                <p className="text-[10px] text-slate-400">Scopus h-Index</p>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => setActiveFacultyModal(null)}
                className="flex-1 py-2.5 border border-slate-200 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-colors"
              >
                Close Profile
              </button>
              <a
                href={`mailto:${activeFacultyModal.email}`}
                className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
              >
                <Mail className="w-3.5 h-3.5" /> Send Direct Email
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Guideline Details Modal */}
      {activeGuidelineModal && (
        <div
          id="modal-guideline-details"
          className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in"
        >
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2 py-0.5 bg-sky-100 text-sky-800 rounded">
                    {activeGuidelineModal.category}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">{activeGuidelineModal.code || 'IARE'}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mt-1">{activeGuidelineModal.title}</h3>
                <p className="text-xs text-slate-500">{activeGuidelineModal.department} • Effective: {activeGuidelineModal.effectiveYear}</p>
              </div>
              <button
                onClick={() => setActiveGuidelineModal(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center shrink-0"
              >
                ✕
              </button>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
              <h5 className="text-xs font-bold text-slate-900 mb-1">Executive Summary:</h5>
              <p className="text-xs text-slate-700 leading-relaxed">{activeGuidelineModal.summary}</p>
            </div>

            {activeGuidelineModal.keyPoints && activeGuidelineModal.keyPoints.length > 0 && (
              <div className="space-y-2">
                <h5 className="text-xs font-bold text-slate-900">Key Regulatory Guidelines:</h5>
                <div className="space-y-1.5">
                  {activeGuidelineModal.keyPoints.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 p-2 rounded-xl bg-slate-50/70 border border-slate-100">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeGuidelineModal.fullText && (
              <div className="space-y-1.5">
                <h5 className="text-xs font-bold text-slate-900">Detailed Institutional Policy:</h5>
                <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 whitespace-pre-wrap leading-relaxed">
                  {activeGuidelineModal.fullText}
                </p>
              </div>
            )}

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => setActiveGuidelineModal(null)}
                className="flex-1 py-2.5 border border-slate-200 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
              <a
                href={activeGuidelineModal.pdfUrl || 'https://iare.ac.in'}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
              >
                <Download className="w-3.5 h-3.5" /> Download Verified PDF
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Placement Details Modal */}
      {activePlacementModal && (
        <div
          id="modal-placement-details"
          className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded">
                  {activePlacementModal.status.replace('_', ' ').toUpperCase()}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">{activePlacementModal.company}</h3>
                <p className="text-sm font-medium text-slate-600">{activePlacementModal.role}</p>
              </div>
              <span className="text-base font-extrabold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-xl">
                {activePlacementModal.ctc}
              </span>
            </div>

            <div className="mt-4 space-y-3 text-xs text-slate-700">
              <p className="text-slate-600">{activePlacementModal.description}</p>
              
              <div className="p-3 bg-slate-50 rounded-xl space-y-1.5">
                <div className="font-semibold text-slate-900">Eligibility Criteria:</div>
                <p>• Minimum CGPA: <strong className="text-slate-900">{activePlacementModal.eligibility.minCgpa}</strong> (No active backlogs)</p>
                <p>• Eligible Branches: <strong className="text-slate-900">{activePlacementModal.eligibility.eligibleBranches.join(', ')}</strong></p>
                <p>• Graduating Batch: <strong className="text-slate-900">{activePlacementModal.eligibility.batch}</strong></p>
                <p>• Application Deadline: <strong className="text-amber-700">{activePlacementModal.deadline}</strong></p>
              </div>

              <div>
                <div className="font-semibold text-slate-900 mb-1.5">Selection Rounds:</div>
                <div className="space-y-1">
                  {activePlacementModal.rounds.map((round, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-1.5 rounded bg-slate-50/80 border border-slate-100">
                      <span className="w-4 h-4 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-[10px]">
                        {idx + 1}
                      </span>
                      <span>{round}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                id="btn-close-placement-modal"
                onClick={() => setActivePlacementModal(null)}
                className="flex-1 py-2.5 border border-slate-200 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
              <button
                id="btn-apply-placement-drive"
                onClick={() => {
                  confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
                  setActivePlacementModal(null);
                  if (onSelectPrompt) onSelectPrompt(`How do I prepare for the ${activePlacementModal.company} recruitment rounds on IARE PAT Cell?`);
                }}
                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition-colors"
              >
                Apply on PAT Portal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
