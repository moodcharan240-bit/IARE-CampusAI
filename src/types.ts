export type UserRole = 'student' | 'parent' | 'admin' | 'faculty' | 'prospective' | 'visitor' | 'recruiter';

export type AuthType = 'student_samvidh' | 'parent_google' | 'parent_phone' | 'admin_secure' | 'guest';

export interface StudentAuthData {
  rollNo: string;
  name: string;
  department: string;
  semester: number;
  section: string;
  cgpa: number;
  attendancePct: number;
  mentorName: string;
  mentorPhone: string;
  mentorEmail: string;
  hosteler: boolean;
  hostelRoom?: string;
  busRoute?: string;
  feeStatus: 'Paid' | 'Partial Due' | 'Pending';
  feeDueAmount: string;
  examEligibility: 'Eligible' | 'Condonation Required' | 'Detained';
  buildItScore: number;
  buildItRank: number;
  cieMarksSummary: Array<{
    subject: string;
    code: string;
    cie1: number;
    cie2: number;
    assignment: number;
    totalCie: number;
    maxCie: number;
    attendance: number;
  }>;
}

export interface ParentAuthData {
  parentName: string;
  loginMethod: 'google' | 'phone';
  email?: string;
  phoneNumber?: string;
  wardRollNo: string;
  wardName: string;
  wardDepartment: string;
  wardSemester: number;
  wardAttendancePct: number;
  wardCgpa: number;
  wardFeeDue: string;
  wardMentorName: string;
  wardMentorPhone: string;
  wardMentorEmail: string;
  wardBusRoute?: string;
  wardHostelBlock?: string;
  recentAlerts: string[];
}

export interface AdminAuthData {
  adminId: string;
  name: string;
  designation: string; // e.g. 'Controller of Examinations (COE)' | 'Dean of Academics' | 'PAT Placement Director' | 'Hostel Chief Warden' | 'System Super Admin'
  department: string;
  accessLevel: 'super_admin' | 'exam_controller' | 'placement_officer' | 'dean_academics' | 'warden';
  twoFactorVerified: boolean;
  lastLoginTime: string;
  sessionToken: string;
  ipAddress: string;
  permissions: string[];
}

export interface AuthUser {
  id: string;
  role: UserRole;
  authType: AuthType;
  displayName: string;
  emailOrIdentifier: string;
  avatarUrl?: string;
  isLoggedIn: boolean;
  studentData?: StudentAuthData;
  parentData?: ParentAuthData;
  adminData?: AdminAuthData;
}

export interface CondonationRecord {
  id: string;
  rollNo: string;
  studentName: string;
  department: string;
  semester: number;
  attendancePct: number;
  actualAttendance?: number;
  category: 'medical' | 'sports' | 'national_event' | 'extenuating';
  medicalCertSubmitted?: boolean;
  medicalCertificateNo?: string;
  reason: string;
  fineAmount: number;
  finePaid?: boolean;
  status: 'approved' | 'rejected' | 'pending';
  approvedBy?: string;
  officialMemoNo?: string;
  memoNumber?: string;
  approvedAt?: string;
}

export interface EmergencyBroadcast {
  id: string;
  title: string;
  message: string;
  urgency?: 'critical' | 'important' | 'info';
  priority?: 'normal' | 'high' | 'emergency';
  targetAudience: 'all' | 'students' | 'parents' | 'faculty';
  sender?: string;
  sentBy?: string;
  timestamp: string;
  active?: boolean;
  smsDeliveredCount?: number;
}

export type IntentType = 
  | 'admissions' 
  | 'academics' 
  | 'exams' 
  | 'placements' 
  | 'hostels' 
  | 'facilities' 
  | 'events' 
  | 'fees_scholarships' 
  | 'faculty_contact' 
  | 'navigation' 
  | 'ticket_escalation' 
  | 'circular_query'
  | 'general';

export interface ExtractedEntities {
  department?: string;
  semester?: string;
  courseCode?: string;
  company?: string;
  building?: string;
  room?: string;
  date?: string;
  hostelBlock?: string;
  personName?: string;
  degree?: string;
  topic?: string;
  [key: string]: string | undefined;
}

export interface NluResult {
  intent: IntentType;
  intentLabel: string;
  confidence: number;
  entities: ExtractedEntities;
  sentiment?: 'positive' | 'neutral' | 'curious' | 'frustrated';
  suggestedActions?: string[];
}

export interface CampusGuideline {
  id: string;
  title: string;
  code?: string;
  category: 
    | 'Academic Regulations'
    | 'Attendance & Condonation'
    | 'Examination & Grading'
    | 'Hostel & Discipline'
    | 'Placements & Internships'
    | 'Anti-Ragging'
    | 'Fee & Scholarships'
    | 'Library & Labs'
    | 'General';
  effectiveYear: string;
  department: string;
  summary: string;
  keyPoints: string[];
  fullText: string;
  pdfUrl?: string;
  uploadedBy?: string;
  updatedAt: string;
  verified: boolean;
  tags: string[];
}

export interface KnowledgeRequest {
  id: string;
  studentName?: string;
  rollNo?: string;
  requestedType: 'timetable' | 'guideline' | 'circular' | 'placement' | 'general_doc';
  topic: string;
  department?: string;
  notes?: string;
  status: 'pending' | 'uploaded' | 'rejected';
  requestedAt: string;
  resolvedByDocId?: string;
}

export interface IarePortalLink {
  id: string;
  title: string;
  url: string;
  category: 
    | 'Core ERP & Portals'
    | 'Examinations & Results'
    | 'Placements & Careers'
    | 'Admissions & Scholarships'
    | 'Digital Library & Research'
    | 'Hostels, Bus & Campus Life'
    | 'Student Support & Governance';
  description: string;
  iconName?: string;
  highlightBadge?: string;
  popular?: boolean;
}

export type ActionCardType = 
  | 'exam_schedule' 
  | 'placement_drive' 
  | 'admission_info' 
  | 'hostel_dining' 
  | 'navigation_card' 
  | 'contact_card' 
  | 'ticket_card' 
  | 'quick_links'
  | 'events_card'
  | 'circular_card'
  | 'guideline_card'
  | 'faculty_card';

export interface FacultyMember {
  id: string;
  employeeId: string;
  name: string;
  designation: string;
  department: string;
  departmentCode: string;
  qualification: string;
  experience: string;
  photo: string;
  email: string;
  phone: string;
  extension: string;
  cabin: string;
  officeHours: string;
  subjectsHandled: string[];
  researchInterests: string[];
  publicationsCount: number;
  citationsCount?: number;
  scopusHIndex?: number;
  rating?: number;
  joiningYear?: number;
  bio?: string;
  googleScholarUrl?: string;
  samvidhId?: string;
}

export interface ActionCard {
  id: string;
  type: ActionCardType;
  title: string;
  subtitle?: string;
  data: any;
}

export interface MessageFeedback {
  rating: 'like' | 'dislike';
  tags?: string[];
  comment?: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot' | 'system';
  text: string;
  timestamp: string;
  nluResult?: NluResult;
  actionCards?: ActionCard[];
  feedback?: MessageFeedback;
  language?: string;
  isStreaming?: boolean;
}

export interface CampusFAQ {
  id: string;
  question: string;
  answer: string;
  category: IntentType;
  keywords: string[];
  popularity: number;
  lastUpdated: string;
  department: string;
  verified: boolean;
}

export interface PlacementDrive {
  id: string;
  company: string;
  logo: string;
  role: string;
  ctc: string;
  eligibility: {
    minCgpa: number;
    eligibleBranches: string[];
    batch: string;
    maxBacklogs: number;
  };
  rounds: string[];
  driveDate: string;
  deadline: string;
  location: string;
  status: 'upcoming' | 'ongoing' | 'completed' | 'registration_open';
  description: string;
  openings: number;
  portalLink: string;
}

export interface ExamScheduleItem {
  id: string;
  courseCode: string;
  courseName: string;
  department: string;
  semester: number;
  examType: 'Midterm' | 'Final Term' | 'Lab Practical' | 'Supplementary';
  date: string;
  time: string;
  duration: string;
  venue: string;
  facultyInCharge: string;
  hallTicketStatus: 'Available' | 'Pending' | 'Closed';
}

export interface CampusEvent {
  id: string;
  title: string;
  category: 'Cultural' | 'Technical' | 'Sports' | 'Workshop' | 'Seminar' | 'Placement Prep';
  date: string;
  time: string;
  venue: string;
  organizer: string;
  registrationOpen: boolean;
  registrationFee: string;
  bannerColor: string;
  description: string;
  highlights: string[];
}

export interface HostelInfo {
  id: string;
  blockName: string;
  gender: 'Boys' | 'Girls' | 'Co-ed / International';
  roomTypes: {
    singleAc: { available: number; feePerSem: string };
    doubleAc: { available: number; feePerSem: string };
    tripleNonAc: { available: number; feePerSem: string };
  };
  warden: string;
  wardenContact: string;
  wardenEmail: string;
  amenities: string[];
  curfewTime: string;
  messToday: {
    breakfast: string;
    lunch: string;
    snacks: string;
    dinner: string;
    specialItem: string;
  };
}

export interface CampusDepartment {
  id: string;
  name: string;
  code: string;
  hod: string;
  email: string;
  phone: string;
  building: string;
  floor: string;
  officeHours: string;
  programmes: string[];
}

export interface SupportTicket {
  id: string;
  studentName: string;
  rollNo: string;
  email: string;
  category: IntentType | 'other';
  subject: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'resolved';
  createdAt: string;
  updatedAt: string;
  assignedDepartment: string;
  source: 'chatbot_escalation' | 'direct_portal';
  messages: Array<{
    id: string;
    sender: 'student' | 'support_agent' | 'bot';
    senderName: string;
    text: string;
    timestamp: string;
  }>;
}

export interface CircularNotice {
  id: string;
  circularNo: string;
  title: string;
  date: string;
  department: string;
  urgency: 'high' | 'normal' | 'urgent';
  targetAudience: string;
  rawContent: string;
  summary?: {
    overview: string;
    keyDeadlines: string[];
    actionItems: string[];
    contactPerson: string;
  };
  attachmentUrl?: string;
}

export interface ChatbotAnalytics {
  totalQueries: number;
  resolvedCount: number;
  resolutionRate: number;
  avgResponseTimeMs: number;
  satisfactionScore: number; // e.g. 4.8 / 5
  totalFeedbackCount: number;
  positiveFeedbackCount: number;
  intentBreakdown: Array<{ name: string; intent: string; count: number; percentage: number; color: string }>;
  dailyQueryTrend: Array<{ date: string; queries: number; resolved: number; escalated: number }>;
  personaBreakdown: Array<{ persona: string; label: string; count: number; percentage: number }>;
  hourlyDistribution: Array<{ hour: string; queries: number }>;
  unresolvedQuestions: Array<{
    id: string;
    query: string;
    timestamp: string;
    userRole: string;
    timesAsked: number;
    status: 'pending' | 'resolved_in_kb' | 'ignored';
  }>;
}
