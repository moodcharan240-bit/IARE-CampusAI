import {
  INITIAL_FAQS,
  PLACEMENT_DRIVES,
  EXAM_SCHEDULES,
  CAMPUS_EVENTS,
  HOSTEL_DATA,
  DEPARTMENTS,
  OFFICIAL_CIRCULARS,
  INITIAL_TICKETS,
  INITIAL_ANALYTICS,
  INITIAL_GUIDELINES,
  INITIAL_KNOWLEDGE_REQUESTS,
  IARE_OFFICIAL_LINKS,
  FACULTY_DIRECTORY
} from '../src/data/mockCampusData';

export interface CampusServerStore {
  faqs: typeof INITIAL_FAQS;
  placements: typeof PLACEMENT_DRIVES;
  exams: typeof EXAM_SCHEDULES;
  events: typeof CAMPUS_EVENTS;
  hostels: typeof HOSTEL_DATA;
  departments: typeof DEPARTMENTS;
  circulars: typeof OFFICIAL_CIRCULARS;
  tickets: typeof INITIAL_TICKETS;
  analytics: typeof INITIAL_ANALYTICS;
  guidelines: typeof INITIAL_GUIDELINES;
  knowledgeRequests: typeof INITIAL_KNOWLEDGE_REQUESTS;
  links: typeof IARE_OFFICIAL_LINKS;
  faculty: typeof FACULTY_DIRECTORY;
}

export const serverStore: CampusServerStore = {
  faqs: [...INITIAL_FAQS],
  placements: [...PLACEMENT_DRIVES],
  exams: [...EXAM_SCHEDULES],
  events: [...CAMPUS_EVENTS],
  hostels: [...HOSTEL_DATA],
  departments: [...DEPARTMENTS],
  circulars: [...OFFICIAL_CIRCULARS],
  tickets: [...INITIAL_TICKETS],
  analytics: { ...INITIAL_ANALYTICS },
  guidelines: [...INITIAL_GUIDELINES],
  knowledgeRequests: [...INITIAL_KNOWLEDGE_REQUESTS],
  links: [...IARE_OFFICIAL_LINKS],
  faculty: [...FACULTY_DIRECTORY],
};

export function getCampusKnowledgeSummary(): string {
  return `
CAMPUS IDENTITY & OVERVIEW:
Institute of Aeronautical Engineering (IARE), Hyderabad (Academic Year 2026-2027).
Location: Dundigal, Hyderabad - 500043, Telangana, India.
Institutional Profile: Autonomous Engineering Institution approved by AICTE, Affiliated to Jawaharlal Nehru Technological University Hyderabad (JNTUH), Accredited by NAAC with 'A++' Grade, NBA Accredited B.Tech programs, NIRF Engineering Ranked.
TG EAPCET / EAMCET Counseling Code: IARE | ECET Code: IARE | ICET Code: IARE.
Official Web Portals:
- Main Website: https://www.iare.ac.in
- SAMVIDH Campus ERP: https://samvidh.iare.ac.in
- BuildIT Coding & Practice Platform: https://buildit.iare.ac.in
- Akanksha Digital Courseware: https://akanksha.iare.ac.in

1. ADMISSIONS & ELIGIBILITY (2026-2027):
- Undergraduate Programs (B.Tech):
  * Aeronautical Engineering (AE) - Flagship Department with Subsonic/Supersonic Wind Tunnel Labs & Flight Simulator
  * Computer Science and Engineering (CSE)
  * CSE (Artificial Intelligence and Machine Learning)
  * CSE (Data Science)
  * Computer Science and Information Technology (CSIT)
  * Information Technology (IT)
  * Electronics and Communication Engineering (ECE)
  * Electrical and Electronics Engineering (EEE)
  * Mechanical Engineering (ME)
  * Civil Engineering (CE)
- Postgraduate Programs: M.Tech (Aerospace, CSE, Embedded Systems, CAD/CAM, Structural), MBA Dual Specialization.
- Quotas:
  * Category-A (Convener Quota): 70% seats allocated through TG EAPCET web counseling (Code: IARE).
  * Category-B (Management / NRI Quota): 30% seats based on 10+2 PCM merit / JEE Main score.
  * Lateral Entry (ECET): 10% supernumerary seats in 2nd year.
- Eligibility: Minimum 45% aggregate in 10+2 with PCM (40% for reserved categories).

2. DIGITAL ECOSYSTEM & PLATFORMS:
- SAMVIDH (https://samvidh.iare.ac.in): Centralized student ERP for checking daily attendance, CIE internal test marks, semester timetables, fee payment receipts, subject assignments, and SEE hall ticket generation.
- BuildIT (https://buildit.iare.ac.in): Autonomous automated coding evaluation engine. All students must complete mandatory weekly programming challenges in C, Data Structures, Python, and Java. 85%+ completion is mandatory for placement eligibility and lab internals.
- Akanksha (https://akanksha.iare.ac.in): Digital library repository with subject courseware, lecture videos, question banks, and syllabus books.

3. ACADEMICS & EXAMINATIONS (AUTONOMOUS REGULATIONS UG-20/UG-22/UG-24):
- Evaluation Scheme: Continuous Internal Evaluation (CIE: 40 marks) + Semester End Examination (SEE: 60 marks).
- Midterm Exams (CIE-1 & CIE-2): Fall 2026 CIE Midterm-1 is from October 12 to October 20, 2026.
- Semester End Examinations (SEE): Commences December 05, 2026.
- Attendance Policy: Minimum 75% aggregate attendance is compulsory. Condonation of shortage (65% - 74.9%) on genuine medical grounds upon submission of certificates to HOD and payment of ₹1,000 condonation fee approved by Dean of Academics. < 65% results in semester detention.

4. PLACEMENTS & PAT CELL:
- Placement and Training (PAT) Cell is located in Sarvepalli Radhakrishnan Block (1st Floor).
- Top Visiting Companies & CTC:
  * Amazon: SDE-1 (₹45.5 LPA Super Dream Offer)
  * Qualcomm: Hardware/Software Engineer (₹32.0 LPA)
  * Collins Aerospace (Raytheon Technologies): Avionics Engineer (₹18.5 LPA)
  * Boeing / Cyient: Flight Systems Design Engineer (₹14.0 LPA)
  * Tata Advanced Systems Limited (TASL): Defense Aerostructures (₹12.0 LPA)
  * TCS Digital & Prime: (₹9.0 LPA / ₹11.5 LPA)
  * Cognizant GenC Elevate, Wipro Turbo, Infosys SP, Capgemini, Accenture.
- Placement Policy: Students with Regular Offers (<= ₹7 LPA) can contest for Dream (₹7-15 LPA) and Super Dream (> ₹15 LPA). Once a Super Dream offer is secured, the student is placed out to enable peer placements.

5. HOSTELS & DINING (DUNDIGAL CAMPUS):
- Hostels: Bharadwaja Residency (Boys Hostel) & Kalpana Chawla Hall (Girls Hostel) at Dundigal.
- Room Options: Single AC (₹96k/yr), Double AC (₹80k/yr), Triple Non-AC (₹65k/yr).
- Amenities: 1Gbps Wi-Fi, 24x7 power backup, RO drinking water, solar hot water, gym, biometric turnstiles, CCTV security.
- Curfew: 08:30 PM for Boys; 07:30 PM for Girls (e-pass on SAMVIDH with parent approval).
- Mess Menu: Authentic Hyderabadi Dum Biryani (Sundays & Wednesdays), Idli Sambar, Medu Vada, Masala Dosa, Poori Bhaji, Dal Tadka, Paneer Butter Masala, Curd, Snacks & Tea.

6. CAMPUS BLOCKS & FACILITIES:
- Bharadwaja Block: Department of Aeronautical Engineering, Subsonic/Supersonic Wind Tunnel Labs, Cessna Flight Simulator, Aeromodelling Arena.
- APJ Abdul Kalam Block: CSE, IT, CSE (AI & ML), CSE (Data Science), BuildIT Coding Centers, Central Innovation Hub.
- Sarvepalli Radhakrishnan Block: Administrative Office, Principal Cabin, Controller of Examinations (CoE), PAT Cell, ECE Department.
- Sir Visvesvaraya Block: Mechanical, Civil, EEE Departments, Heavy Machine Labs, EV Research Center.
- Kautilya Block: MBA & Management Studies, Executive Classrooms.
- Central Library (Kalam Block): 8:00 AM - 08:00 PM with IEEE Xplore, DELNET, and NPTEL Local Chapter.
- Transport Fleet: 55+ college buses running across Kukatpally, KPHB, Secunderabad, Miyapur, ECIL, Mehdipatnam, Dilsukhnagar, Uppal, Lingampally, LB Nagar.

7. CAMPUS EVENTS:
- Consortia 2026: Annual National Technical Symposium (Oct 28-30, 2026).
- AeroFest 2026: National UAV & Drone Championship with RC Plane acrobatics (Nov 06-07, 2026).
- BuildIT 36-Hour National AI & Coding Hackathon (Sep 25-27, 2026).
- Prajwalan 2026: Annual Cultural & Musical Extravaganza (Dec 18-19, 2026).

8. OFFICIAL ACADEMIC GUIDELINES & REGULATIONS:
${serverStore.guidelines.map(g => `- [${g.category}] ${g.title} (${g.code || 'IARE'}): ${g.summary}`).join('\n')}

9. TIMETABLES & EXAMS CURRENTLY PUBLISHED:
${serverStore.exams.map(e => `- ${e.courseCode} ${e.courseName} (${e.department}, Sem ${e.semester}): ${e.examType} on ${e.date} (${e.time}) at ${e.venue}`).join('\n')}

10. MASTER DIRECTORY OF ALL OFFICIAL IARE LINKS & WEB PORTALS:
${serverStore.links.map(l => `- [${l.category}] ${l.title}: ${l.url} (${l.description})`).join('\n')}

11. MASTER FACULTY DIRECTORY (FULL DETAILS WITH PHOTOS & EMPLOYEE IDs):
${serverStore.faculty.map(f => `- Faculty Name: ${f.name} | Employee ID: ${f.employeeId} | Designation: ${f.designation} | Dept: ${f.department} (${f.departmentCode}) | Cabin: ${f.cabin} | Photo Image URL: ${f.photo} | Email: ${f.email} | Phone: ${f.phone} (${f.extension}) | Qualification: ${f.qualification} | Experience: ${f.experience} | Office Hours: ${f.officeHours} | Subjects: ${f.subjectsHandled.join(', ')} | Research: ${f.researchInterests.join(', ')} | Publications: ${f.publicationsCount}`).join('\n')}
`;
}

export interface FallbackNluResult {
  intent: string;
  intentLabel: string;
  confidence: number;
  entities: Record<string, string>;
  replyMarkdown: string;
  actionCards?: any[];
  suggestedQuestions: string[];
}

export function generateDeterministicFallbackResponse(
  query: string,
  userRole: string = 'student',
  language: string = 'English'
): FallbackNluResult {
  const q = query.toLowerCase().trim();

  // 00. Faculty Search by Name or Employee ID or Keyword
  const matchedFaculty = serverStore.faculty.filter(f => {
    const nameMatch = f.name.toLowerCase().includes(q) || q.includes(f.name.toLowerCase().replace('dr.', '').replace('prof.', '').trim());
    const empIdMatch = f.employeeId.toLowerCase() === q || q.includes(f.employeeId.toLowerCase()) || f.id.toLowerCase() === q || (f.samvidhId && f.samvidhId.toLowerCase() === q);
    const searchTokens = q.split(/[\s,]+/).filter(t => t.length > 2 && !['who', 'is', 'the', 'faculty', 'professor', 'hod', 'dr', 'prof', 'details', 'photo', 'picture', 'image', 'contact', 'email', 'phone', 'cabin', 'id', 'search', 'find', 'show', 'give', 'about', 'tell', 'me', 'where', 'room', 'block'].includes(t));
    const tokenMatch = searchTokens.length > 0 && searchTokens.some(token => 
      f.name.toLowerCase().includes(token) || 
      f.employeeId.toLowerCase().includes(token) ||
      f.department.toLowerCase().includes(token) ||
      f.departmentCode.toLowerCase() === token
    );
    return empIdMatch || nameMatch || tokenMatch;
  });

  if (matchedFaculty.length > 0 || q.includes('faculty') || q.includes('professor') || q.includes('hod') || q.includes('teacher') || q.includes('emp10') || q.includes('emp11') || q.includes('employee id')) {
    const list = matchedFaculty.length > 0 ? matchedFaculty : serverStore.faculty;
    const primary = list[0];
    
    let replyMarkdown = `### 👨‍🏫 IARE Official Faculty Directory Details\n\n`;
    
    list.slice(0, 3).forEach(f => {
      replyMarkdown += `#### **${f.name}** (${f.designation})\n`;
      replyMarkdown += `![${f.name}](${f.photo})\n\n`;
      replyMarkdown += `- **Employee ID:** \`${f.employeeId}\` | **SAMVIDH Portal ID:** \`${f.samvidhId || 'IARE-FAC'}\`\n`;
      replyMarkdown += `- **Department:** ${f.department} (${f.departmentCode})\n`;
      replyMarkdown += `- **Qualification:** ${f.qualification}\n`;
      replyMarkdown += `- **Experience:** ${f.experience} (Joined IARE in ${f.joiningYear || 2010})\n`;
      replyMarkdown += `- **Cabin Location:** 📍 **${f.cabin}**\n`;
      replyMarkdown += `- **Office Hours:** 🕒 ${f.officeHours}\n`;
      replyMarkdown += `- **Official Email:** ✉️ [${f.email}](mailto:${f.email})\n`;
      replyMarkdown += `- **Phone & Extension:** 📞 ${f.phone} (${f.extension})\n`;
      replyMarkdown += `- **Subjects Handled:** ${f.subjectsHandled.map(s => `\`${s}\``).join(', ')}\n`;
      replyMarkdown += `- **Research Interests:** ${f.researchInterests.join(', ')}\n`;
      replyMarkdown += `- **Research Impact:** 📄 ${f.publicationsCount} Publications • 📊 Scopus h-Index: ${f.scopusHIndex || 12} • Citations: ${f.citationsCount || 500}\n`;
      if (f.bio) replyMarkdown += `- **Profile Summary:** *${f.bio}*\n`;
      replyMarkdown += `\n---\n\n`;
    });

    replyMarkdown += `💡 *Tip: Students and parents can schedule a face-to-face consultation with faculty during their posted office hours in their respective campus blocks.*`;

    return {
      intent: 'faculty_contact',
      intentLabel: 'IARE Faculty Directory & Profile Details',
      confidence: 0.99,
      entities: {
        facultyName: primary.name,
        employeeId: primary.employeeId,
        department: primary.department,
        cabin: primary.cabin,
        email: primary.email
      },
      replyMarkdown,
      actionCards: [
        {
          id: `card-fac-${Date.now()}`,
          type: 'faculty_card',
          title: `Faculty Profile: ${primary.name} (${primary.employeeId})`,
          subtitle: `${primary.designation} • ${primary.departmentCode}`,
          data: {
            faculty: primary,
            facultyMembers: list
          }
        }
      ],
      suggestedQuestions: [
        `How do I contact ${primary.name} for project guidance?`,
        `Where is ${primary.cabin} located on the campus map?`,
        `Show faculty list for ${primary.departmentCode} department`
      ]
    };
  }

  // 0. Check for "All Links", "Links", "Websites", "Portals at one place", "IARE Links Directory"
  if (
    q.includes('all the link') ||
    q.includes('all links') ||
    q.includes('links related') ||
    q.includes('links of iare') ||
    q.includes('iare links') ||
    q.includes('links at one place') ||
    q.includes('all portals') ||
    q.includes('portal directory') ||
    q.includes('website list') ||
    q.includes('important links') ||
    q.includes('quick links') ||
    (q.includes('link') && (q.includes('all') || q.includes('list') || q.includes('every') || q.includes('portal') || q.includes('iare') || q.includes('website') || q.includes('place')))
  ) {
    const categorized = {
      'Core ERP & Portals': serverStore.links.filter(l => l.category === 'Core ERP & Portals'),
      'Examinations & Results': serverStore.links.filter(l => l.category === 'Examinations & Results'),
      'Placements & Careers': serverStore.links.filter(l => l.category === 'Placements & Careers'),
      'Admissions & Scholarships': serverStore.links.filter(l => l.category === 'Admissions & Scholarships'),
      'Digital Library & Research': serverStore.links.filter(l => l.category === 'Digital Library & Research'),
      'Hostels, Bus & Campus Life': serverStore.links.filter(l => l.category === 'Hostels, Bus & Campus Life'),
      'Student Support & Governance': serverStore.links.filter(l => l.category === 'Student Support & Governance'),
    };

    let reply = `### 🔗 Master Directory: All Official IARE Links & Digital Portals at One Place\n\nWelcome to the unified link repository for **Institute of Aeronautical Engineering (IARE), Hyderabad** (Autonomous • NAAC 'A++' • TG EAPCET Code: **IARE**). Below is the complete collection of all verified official URLs categorized by department and service:\n\n`;

    for (const [category, items] of Object.entries(categorized)) {
      reply += `#### 📌 ${category}\n`;
      items.forEach(item => {
        reply += `- **[${item.title}](${item.url})**  \n  *${item.description}*  \n  🔗 \`${item.url}\`\n\n`;
      });
    }

    reply += `\n💡 **Tip:** You can also explore and filter all these portals directly in the **Campus Hub > Official Links Directory** tab with instant one-click copy and search!`;

    return {
      intent: 'general',
      intentLabel: 'IARE Official Links & Portals Directory',
      confidence: 0.99,
      entities: {
        totalLinks: `${serverStore.links.length} Official Portals`,
        collegeCode: 'IARE',
        mainDomain: 'https://www.iare.ac.in'
      },
      replyMarkdown: reply,
      actionCards: [
        {
          id: `card-links-master-${Date.now()}`,
          type: 'quick_links',
          title: 'IARE Official Links Directory (All Portals)',
          subtitle: `${serverStore.links.length} Verified Portals Across 7 Categories`,
          data: {
            links: serverStore.links,
            categorized
          }
        }
      ],
      suggestedQuestions: [
        'How do I log into the SAMVIDH ERP portal?',
        'What are the mandatory BuildIT coding requirements?',
        'Where can I check the latest Autonomous exam results?',
        'How to contact the Anti-Ragging squad or Grievance cell?'
      ]
    };
  }

  // 1. Check for SAMVIDH or ERP
  if (q.includes('samvidh') || q.includes('erp') || q.includes('login') || q.includes('portal') || q.includes('internal marks') || q.includes('cie marks')) {
    return {
      intent: 'academics',
      intentLabel: 'SAMVIDH ERP & Student Portal',
      confidence: 0.98,
      entities: { portal: 'SAMVIDH Campus ERP', url: 'https://samvidh.iare.ac.in' },
      replyMarkdown: `### 💻 SAMVIDH Campus ERP Portal (IARE)\n\n**SAMVIDH** ([https://samvidh.iare.ac.in](https://samvidh.iare.ac.in)) is IARE's central digital campus management portal for all academic services.\n\n- **Login ID:** Your 10-digit Roll Number (e.g. \`23951A0589\`)\n- **Key Features on SAMVIDH:**\n  * **Attendance Monitoring:** Live subject-wise hourly attendance and aggregate percentage.\n  * **CIE Internal Test Scores:** Marks for CIE-1, CIE-2, continuous assignments, and lab records.\n  * **Exam Branch:** Download digital SEE Hall Tickets with QR security verification.\n  * **Accounts & Fee Payments:** Online payment of tuition fee, transport pass, and hostel fees with instant downloadable receipts.\n  * **Parent Portal:** Dedicated parent login for monitoring ward academic performance.`,
      actionCards: [
        {
          id: 'card-samvidh-1',
          type: 'quick_links',
          title: 'IARE Digital Portals',
          subtitle: 'Official Autonomous Services',
          data: {
            links: [
              { label: 'SAMVIDH ERP Portal', url: 'https://samvidh.iare.ac.in', icon: 'GraduationCap' },
              { label: 'BuildIT Coding Platform', url: 'https://buildit.iare.ac.in', icon: 'Code' },
              { label: 'Akanksha Courseware', url: 'https://akanksha.iare.ac.in', icon: 'BookOpen' },
              { label: 'IARE Official Website', url: 'https://www.iare.ac.in', icon: 'Globe' }
            ]
          }
        }
      ],
      suggestedQuestions: [
        'How do I check my aggregate attendance on SAMVIDH?',
        'How to resolve a CIE marks mismatch on SAMVIDH?',
        'How can I download my SEE exam hall ticket?'
      ]
    };
  }

  // 2. Check for BuildIT Coding Platform
  if (q.includes('buildit') || q.includes('coding') || q.includes('problem') || q.includes('python') || q.includes('dsa') || q.includes('hackathon')) {
    return {
      intent: 'academics',
      intentLabel: 'BuildIT Coding Platform',
      confidence: 0.97,
      entities: { platform: 'BuildIT', url: 'https://buildit.iare.ac.in' },
      replyMarkdown: `### ⚡ BuildIT Coding & Career Acceleration (IARE)\n\n**BuildIT** ([https://buildit.iare.ac.in](https://buildit.iare.ac.in)) is IARE's flagship coding and algorithmic mastery platform designed to prepare students for Tier-1 product roles.\n\n- **Weekly Practice Modules:** Mandatory problem tracks in C, Python, Java, Data Structures, and Dynamic Programming.\n- **Placement Eligibility Criteria:** A minimum **85% completion** in the BuildIT 100-Day Problem Solving Marathon is mandatory to appear for Super Dream drives (Amazon, Qualcomm, Microsoft, Collins Aerospace).\n- **Lab Internal Weightage:** Continuous lab evaluations synchronize test case scores directly from BuildIT into SAMVIDH.`,
      actionCards: [
        {
          id: 'card-buildit-1',
          type: 'quick_links',
          title: 'BuildIT Coding Hub',
          subtitle: 'Center for Career Acceleration',
          data: {
            links: [
              { label: 'BuildIT Login', url: 'https://buildit.iare.ac.in', icon: 'Code' },
              { label: 'BuildIT 36H Hackathon', url: 'https://consortia.iare.ac.in', icon: 'Sparkles' }
            ]
          }
        }
      ],
      suggestedQuestions: [
        'What are the mandatory BuildIT milestones for 3rd year students?',
        'How do BuildIT scores sync with the Placement Cell?',
        'When is the BuildIT 36-Hour Hackathon?'
      ]
    };
  }

  // 3. Check for Guidelines, Academic Regulations, Code of Conduct, Rules
  if (q.includes('guideline') || q.includes('regulation') || q.includes('rule') || q.includes('anti-ragging') || q.includes('ragging') || q.includes('conduct') || q.includes('credit') || q.includes('honors') || q.includes('safety') || q.includes('detention') || q.includes('condonation')) {
    const matchedGuideline = serverStore.guidelines.find(g => 
      q.includes('attend') || q.includes('condon') ? g.category.includes('Attendance') :
      q.includes('ragging') ? g.category.includes('Anti-Ragging') :
      q.includes('hostel') ? g.category.includes('Hostel') :
      q.includes('placement') ? g.category.includes('Placements') :
      q.includes('aero') || q.includes('wind tunnel') || q.includes('lab') ? g.category.includes('Library & Labs') :
      true
    ) || serverStore.guidelines[0];

    return {
      intent: 'guidelines',
      intentLabel: 'Official IARE Regulations & Guidelines',
      confidence: 0.97,
      entities: {
        category: matchedGuideline.category,
        title: matchedGuideline.title
      },
      replyMarkdown: `### 📜 IARE Official Academic Regulations & Guidelines\n\n**${matchedGuideline.title}** (${matchedGuideline.code || 'IARE Autonomous'})\n*Published by: ${matchedGuideline.department} • Effective: ${matchedGuideline.effectiveYear}*\n\n**Summary:**\n${matchedGuideline.summary}\n\n**Key Regulatory Points:**\n${matchedGuideline.keyPoints.map(p => `• ${p}`).join('\n')}\n\n*Official PDF:* [Download Verified Document](${matchedGuideline.pdfUrl || 'https://iare.ac.in'})\n\n💡 *Note:* If you need an unlisted guideline or customized department manual, administrators can upload it via the **Admin Knowledge Studio** or you can submit an instant **Knowledge Request**.`,
      actionCards: [
        {
          id: `card-gdl-${Date.now()}`,
          type: 'guideline_card',
          title: 'IARE Official Guidelines & Regulations',
          subtitle: 'Autonomous Academic & Institutional Policies',
          data: {
            guidelines: serverStore.guidelines,
            selectedGuidelineId: matchedGuideline.id
          }
        }
      ],
      suggestedQuestions: [
        'What is the attendance condonation percentage at IARE?',
        'How many credits are needed for B.Tech Honors degree?',
        'What is the anti-ragging squad emergency helpline?',
        'How do admins upload new guidelines or timetables?'
      ]
    };
  }

  // 3b. Check for Upload / Request Timetable / Request Guideline / Missing Document
  if (q.includes('upload') || q.includes('missing') || q.includes('add timetable') || q.includes('new timetable') || q.includes('upload guideline') || q.includes('request timetable') || q.includes('submit timetable')) {
    return {
      intent: 'knowledge_request',
      intentLabel: 'Upload & Request Campus Documents',
      confidence: 0.98,
      entities: {
        action: 'Admin Document Uploader & Student Knowledge Request'
      },
      replyMarkdown: `### 📤 Campus Document & Timetable Upload System\n\nWhether you are an **Administrator** publishing a new exam timetable/guideline, or a **Student** requesting an unlisted department circular, our unified knowledge system handles it seamlessly:\n\n1. **For Administrators:** Use the **Admin Knowledge Uploader** to publish new Timetables, Academic Guidelines, Circulars, or Placement Drives with instant AI parsing and verification.\n2. **For Students / Faculty:** If a specific timetable or branch guideline is not yet available, submit a **Knowledge Request** below. The department coordinator/admin will be notified immediately to upload it!`,
      actionCards: [
        {
          id: `card-req-${Date.now()}`,
          type: 'guideline_card',
          title: 'Admin Document Uploader & Knowledge Hub',
          subtitle: 'Upload New Timetables, Regulations & Circulars',
          data: {
            guidelines: serverStore.guidelines,
            knowledgeRequests: serverStore.knowledgeRequests
          }
        }
      ],
      suggestedQuestions: [
        'How can an admin upload a new CIE exam schedule?',
        'Submit a request for 4th year Aeronautical timetable',
        'Show all official Autonomous academic regulations'
      ]
    };
  }

  // 4. Check for Exam Timetables / Schedules / CIE / SEE
  if (q.includes('exam') || q.includes('cie') || q.includes('see') || q.includes('midterm') || q.includes('schedule') || q.includes('timetable') || q.includes('hall ticket') || q.includes('autonomous')) {
    return {
      intent: 'exams',
      intentLabel: 'Examinations & Timetable (Autonomous)',
      confidence: 0.96,
      entities: {
        regulation: 'UG-20 / UG-22 / UG-24 Regulations',
        topic: 'Autumn 2026 CIE & SEE Timetable'
      },
      replyMarkdown: `### 📅 IARE Autumn 2026 Examination Schedule (Autonomous Regulations)\n\n- **CIE Midterm-1 Dates:** October 12 – October 20, 2026\n- **Morning Shift:** 09:30 AM – 12:30 PM\n- **Afternoon Shift:** 02:00 PM – 05:00 PM\n- **Semester End Examinations (SEE):** Commences **December 05, 2026**\n- **Hall Tickets:** Download starts on **October 01, 2026** via [SAMVIDH Portal](https://samvidh.iare.ac.in).\n- **Mandatory Attendance:** Minimum **75% aggregate attendance** is strictly enforced. Students between 65%-74.9% must submit medical condonation forms before August 28, 2026.`,
      actionCards: [
        {
          id: 'card-exam-1',
          type: 'exam_schedule',
          title: 'IARE CIE Midterm Timetable',
          subtitle: 'Autonomous Autumn 2026 Official Dates',
          data: {
            exams: serverStore.exams
          }
        }
      ],
      suggestedQuestions: [
        'How do I download my SEE hall ticket with QR code from SAMVIDH?',
        'What is the attendance condonation policy under IARE Autonomous rules?',
        'When are B.Tech 6th sem aeronautical and CSE practicals scheduled?'
      ]
    };
  }

  // 4. Check for Placement Drives / Companies / CTC / PAT
  if (q.includes('placement') || q.includes('pat') || q.includes('amazon') || q.includes('qualcomm') || q.includes('collins') || q.includes('tasl') || q.includes('tcs') || q.includes('package') || q.includes('ctc') || q.includes('salary') || q.includes('boeing')) {
    return {
      intent: 'placements',
      intentLabel: 'IARE Placement and Training (PAT) Cell',
      confidence: 0.98,
      entities: {
        company: q.includes('amazon') ? 'Amazon' : q.includes('qualcomm') ? 'Qualcomm' : q.includes('collins') ? 'Collins Aerospace' : 'Top Recruiters',
        batch: '2027 Graduating Batch'
      },
      replyMarkdown: `### 💼 IARE Placement Season 2026-27 Highlights\n\nCampus recruitment is actively underway for the 2027 batch through the **Placement and Training (PAT) Cell** (Sarvepalli Radhakrishnan Block, 1st Floor)!\n\n- **Amazon:** SDE-1 (₹45.5 LPA Super Dream) — Min 8.0 CGPA, Reg deadline **Aug 30**\n- **Qualcomm:** Associate Hardware/Firmware Engineer (₹32.0 LPA) — Min 7.8 CGPA, Reg deadline **Sep 08**\n- **Collins Aerospace:** Avionics & Flight Systems (₹18.5 LPA) — Min 7.2 CGPA (Aero, Mech, ECE, CSE)\n- **Tata Advanced Systems (TASL):** Aerostructures & Defense UAVs (₹12.0 LPA) — Min 6.8 CGPA\n- **TCS Digital / Prime:** Systems Developer (₹9.0 LPA / ₹11.5 LPA) — Min 6.5 CGPA\n\n*Placement Rule:* Securing a Super Dream Offer (> ₹15 LPA) automatically places out a candidate to ensure maximum placement opportunities for peers.`,
      actionCards: [
        {
          id: 'card-plc-1',
          type: 'placement_drive',
          title: 'Active Placement Drives (2026-27)',
          subtitle: 'Placement and Training (PAT) Cell - IARE',
          data: {
            drives: serverStore.placements
          }
        }
      ],
      suggestedQuestions: [
        'What are the eligibility criteria for Amazon SDE at IARE?',
        'How many core aerospace companies visit IARE for placements?',
        'What is the Dream vs Super Dream placement policy?'
      ]
    };
  }

  // 5. Check for Admissions & TG EAPCET / EAMCET
  if (q.includes('admission') || q.includes('eamcet') || q.includes('eapcet') || q.includes('code') || q.includes('cutoff') || q.includes('btech') || q.includes('management quota') || q.includes('category b') || q.includes('fee')) {
    return {
      intent: 'admissions',
      intentLabel: 'IARE Admissions (TG EAPCET Code: IARE)',
      confidence: 0.95,
      entities: {
        collegeCode: 'IARE',
        degree: 'B.Tech / M.Tech / MBA',
        session: '2026-2027'
      },
      replyMarkdown: `### 🎓 IARE Admissions 2026-2027 Guide\n\nInstitute of Aeronautical Engineering (Autonomous), Dundigal, Hyderabad.\n\n1. **TG EAPCET / EAMCET Counseling Code:** **\`IARE\`**\n2. **Convener Quota (Category-A - 70% seats):** Admissions through TG EAPCET online counseling based on state rank.\n3. **Management / NRI Quota (Category-B - 30% seats):** Direct merit admissions based on 10+2 PCM aggregate (minimum 45%) / JEE Main percentile.\n4. **Offered B.Tech Specializations:** Aeronautical (AE), CSE, CSE (AI & ML), CSE (Data Science), CSIT, IT, ECE, EEE, Mechanical, and Civil.\n5. **Admissions Portal:** [https://www.iare.ac.in/?q=pages/admissions-procedure](https://www.iare.ac.in/?q=pages/admissions-procedure) | Phone: **040-29705852 / admissions@iare.ac.in**.`,
      actionCards: [
        {
          id: 'card-adm-1',
          type: 'admission_info',
          title: 'IARE Admissions & Counseling 2026',
          subtitle: 'TG EAPCET / EAMCET Code: IARE',
          data: {
            deadline: 'Round 1 Counseling August 2026 / Spot Round August 28',
            programs: ['B.Tech Aeronautical (AE)', 'B.Tech CSE', 'B.Tech CSE (AI & ML)', 'B.Tech CSE (Data Science)', 'B.Tech ECE', 'MBA']
          }
        }
      ],
      suggestedQuestions: [
        'What was last year\'s closing cutoff rank for CSE at IARE?',
        'How to apply for Category-B Management Quota seats?',
        'What are the hostel and transport fees for freshmen?'
      ]
    };
  }

  // 6. Check for Aeronautical Labs & Wind Tunnels
  if (q.includes('aero') || q.includes('wind tunnel') || q.includes('flight') || q.includes('cessna') || q.includes('hangar') || q.includes('propulsion') || q.includes('aerospace') || q.includes('bharadwaja')) {
    const aeroDept = serverStore.departments[0];
    return {
      intent: 'facilities',
      intentLabel: 'Aeronautical Engineering & Flight Labs',
      confidence: 0.97,
      entities: {
        department: 'Department of Aeronautical Engineering',
        building: 'Bharadwaja Block'
      },
      replyMarkdown: `### ✈️ IARE Department of Aeronautical Engineering (Bharadwaja Block)\n\nIARE is renowned as Telangana's premier center for aeronautical and aerospace engineering education, featuring specialized infrastructure:\n\n- **Subsonic & Supersonic Wind Tunnel Labs:** Calibrated wind tunnels for boundary layer, aerodynamic drag, and airfoil pressure distribution experiments.\n- **Flight Simulation Cockpit Lab:** Real-time Cessna 172 flight simulator with 180° visual avionics display.\n- **Aircraft Propulsion & Rocket Test Cell:** Gas turbine test rig, pulsejet engine, and rocket motor thrust measuring testbeds.\n- **Aircraft Structures & CAD Hangar:** Composite fabrication autoclave, fuselage frames, and ANSYS/CATIA computational labs.\n- **HOD Cabin:** Dr. C. H. Raghu Vamshi (Bharadwaja Block, Room 101, \`hod-ae@iare.ac.in\`).`,
      actionCards: [
        {
          id: 'card-aero-1',
          type: 'navigation_card',
          title: 'Bharadwaja Block (Aero Pavilion)',
          subtitle: 'Subsonic Wind Tunnel & Flight Simulator',
          data: aeroDept
        }
      ],
      suggestedQuestions: [
        'Can students from other branches use the Flight Simulator?',
        'How to participate in the National AeroFest Drone competition?',
        'What core aerospace companies recruit from IARE?'
      ]
    };
  }

  // 7. Check for Hostel & Mess Menu
  if (q.includes('hostel') || q.includes('mess') || q.includes('food') || q.includes('menu') || q.includes('room') || q.includes('curfew') || q.includes('biryani') || q.includes('boys hostel') || q.includes('girls hostel') || q.includes('dinner')) {
    const hostel = serverStore.hostels[0];
    return {
      intent: 'hostels',
      intentLabel: 'IARE Hostels & Dining Mess',
      confidence: 0.97,
      entities: {
        facility: 'Bharadwaja Boys Residency & Kalpana Chawla Girls Hall'
      },
      replyMarkdown: `### 🏠 IARE Hostels & Dining Facilities (Dundigal Campus)\n\n- **Hostel Blocks:** Bharadwaja Residency (Boys) & Kalpana Chawla Hall (Girls).\n- **Annual Fees:** Single AC (₹96,000/yr), Double AC (₹80,000/yr), Triple Non-AC (₹65,000/yr).\n- **Curfew:** 08:30 PM (Boys) / 07:30 PM (Girls) via SAMVIDH biometric punch.\n- **Today\'s Mess Menu Highlights:**\n  * **Breakfast:** Steamed Idli with Peanut & Ginger Chutney, Medu Vada, Sambar, Upma, Coffee/Tea.\n  * **Lunch:** Hyderabadi Veg Biryani / Steamed Rice, Palak Dal, Paneer Butter Masala, Sambar, Curd, Gulab Jamun.\n  * **Snacks:** Mirchi Bajji / Onion Pakoda with Masala Chai.\n  * **Dinner:** Authentic Hyderabadi Dum Biryani (Chicken / Paneer), Mirchi Ka Salan, Onion Raita, Phulkas, Mixed Veg Curry, Ice Cream.\n  * **Special:** Sunday Chef Special Chicken Biryani & Double Ka Meetha.`,
      actionCards: [
        {
          id: 'card-hst-1',
          type: 'hostel_dining',
          title: "Today's Mess Menu & Hostel Details",
          subtitle: 'Bharadwaja Residency & Kalpana Chawla Hall',
          data: hostel
        }
      ],
      suggestedQuestions: [
        'How to apply for late curfew entry pass on SAMVIDH?',
        'What are the laundry and Wi-Fi facilities in IARE Hostels?',
        'How to contact the Hostel Wardens?'
      ]
    };
  }

  // 8. Check for College Buses / Transport
  if (q.includes('bus') || q.includes('transport') || q.includes('route') || q.includes('kukatpally') || q.includes('kphb') || q.includes('secunderabad') || q.includes('dundigal') || q.includes('pass')) {
    return {
      intent: 'facilities',
      intentLabel: 'IARE Campus Bus Routes & Transport',
      confidence: 0.95,
      entities: {
        facility: 'IARE Transport Fleet (55+ Buses)'
      },
      replyMarkdown: `### 🚌 IARE College Bus & Transport Services\n\nIARE operates an extensive fleet of **55+ dedicated college buses** connecting Dundigal campus with all major locations across Hyderabad and Secunderabad.\n\n- **Major Routes:**\n  * **Route 1 to 10:** Kukatpally, KPHB Colony, JNTU, Nizampet, Pragathi Nagar.\n  * **Route 11 to 20:** Miyapur, Chandanagar, BHEL, Lingampally, Patancheru.\n  * **Route 21 to 30:** Secunderabad Station, Paradise, Bowenpally, Suchitra, Kompally, Medchal.\n  * **Route 31 to 40:** ECIL, Malkajgiri, Tarnaka, Uppal, Habsiguda.\n  * **Route 41 to 50:** Mehdipatnam, SR Nagar, Ameerpet, Punjagutta, Dilsukhnagar, LB Nagar.\n- **Pass Renewal:** Transport fee passes can be renewed online via [SAMVIDH](https://samvidh.iare.ac.in). Buses arrive at campus by 08:45 AM daily.`,
      actionCards: [
        {
          id: 'card-bus-1',
          type: 'quick_links',
          title: 'IARE Transport Fleet',
          subtitle: '55+ Routes Covering Twin Cities',
          data: {
            links: [
              { label: 'Bus Route Map on SAMVIDH', url: 'https://samvidh.iare.ac.in', icon: 'Compass' },
              { label: 'Transport In-charge Contact', url: 'https://www.iare.ac.in', icon: 'Phone' }
            ]
          }
        }
      ],
      suggestedQuestions: [
        'What time does the Kukatpally bus leave for IARE in the morning?',
        'How to pay annual transport fee on SAMVIDH?',
        'What is the route number for Secunderabad / Suchitra?'
      ]
    };
  }

  // 9. Check for Department Locations / HODs / Kalam Block
  if (q.includes('where') || q.includes('location') || q.includes('building') || q.includes('block') || q.includes('kalam') || q.includes('radhakrishnan') || q.includes('visvesvaraya') || q.includes('hod') || q.includes('cse') || q.includes('ece')) {
    const cseDept = serverStore.departments[1];
    return {
      intent: 'navigation',
      intentLabel: 'IARE Campus Navigation & Department Directory',
      confidence: 0.94,
      entities: {
        department: 'Computer Science & Engineering',
        building: 'APJ Abdul Kalam Block'
      },
      replyMarkdown: `### 📍 IARE Campus Navigation: APJ Abdul Kalam Block (CSE & IT)\n\n- **Building:** APJ Abdul Kalam Block (3rd & 4th Floors)\n- **HOD (CSE):** Dr. B. Padmaja, Ph.D. (Cabin: Room 301)\n- **HOD (IT):** Dr. I. Surya Prabha (Cabin: Room 205)\n- **Office Hours:** Monday to Saturday, 09:30 AM – 04:30 PM\n- **Email:** \`hod-cse@iare.ac.in\` | **Phone:** 040-29705852 Ext 301\n\n**Campus Blocks Summary:**\n- **Bharadwaja Block:** Aeronautical Engineering, Wind Tunnels, Flight Simulator.\n- **APJ Abdul Kalam Block:** CSE, IT, CSE (AI&ML), Data Science, BuildIT Innovation Labs.\n- **Sarvepalli Radhakrishnan Block:** Principal Office, Controller of Examinations (CoE), PAT Placement Cell, ECE.\n- **Sir Visvesvaraya Block:** Mechanical, Civil, EEE Departments.\n- **Kautilya Block:** Department of Management Studies (MBA).`,
      actionCards: [
        {
          id: 'card-nav-1',
          type: 'navigation_card',
          title: 'APJ Abdul Kalam Block (CSE Dept)',
          subtitle: 'Rooms 301-308, 3rd Floor',
          data: cseDept
        }
      ],
      suggestedQuestions: [
        'Where is the Controller of Examinations (CoE) office in Radhakrishnan block?',
        'Where is the BuildIT coding lab in Kalam block?',
        'How to reach Bharadwaja Block from the main entrance?'
      ]
    };
  }

  // 10. Check for Events, Consortia, AeroFest, Hackathon
  if (q.includes('event') || q.includes('fest') || q.includes('consortia') || q.includes('aerofest') || q.includes('prajwalan') || q.includes('hackathon')) {
    return {
      intent: 'events',
      intentLabel: 'IARE Campus Events & Technical Fests',
      confidence: 0.95,
      entities: {
        topic: 'Consortia 2026 & AeroFest'
      },
      replyMarkdown: `### 🎉 Upcoming IARE Campus Events & Fests\n\n1. **BuildIT 36-Hour National AI & Coding Hackathon (Sep 25–27, 2026):** Non-stop coding sprint at Kalam Innovation Center with prizes over ₹3 Lakhs.\n2. **Consortia 2026 (Oct 28–30, 2026):** IARE's annual National Technical Symposium with AI expo, project displays evaluated by DRDO/ISRO scientists, and Robo-Wars.\n3. **AeroFest 2026 & National UAV Drone Championship (Nov 06–07, 2026):** RC Plane acrobatics, drone obstacle race, and water rocket launch at Bharadwaja Flight Arena.\n4. **Prajwalan 2026 (Dec 18–19, 2026):** Annual Cultural Extravaganza with celebrity pro-nights, battle of the bands, and food carnival.`,
      actionCards: [
        {
          id: 'card-evt-1',
          type: 'events_card',
          title: 'IARE Campus Fests 2026',
          subtitle: 'Registrations Open on consortia.iare.ac.in',
          data: {
            events: serverStore.events
          }
        }
      ],
      suggestedQuestions: [
        'How do I register a team for the AeroFest Drone race?',
        'What are the tracks for Consortia 2026 project presentation?',
        'Do student fest coordinators get attendance duty leaves?'
      ]
    };
  }

  // 11. Support / Ticket Escalation
  if (q.includes('ticket') || q.includes('helpdesk') || q.includes('complaint') || q.includes('escalate') || q.includes('human') || q.includes('mismatch') || q.includes('error') || q.includes('discrepancy')) {
    return {
      intent: 'ticket_escalation',
      intentLabel: 'IARE Helpdesk & Ticket Escalation',
      confidence: 0.93,
      entities: {
        action: 'Create or Check Support Ticket'
      },
      replyMarkdown: `### 🎫 IARE Campus Helpdesk & Ticket Escalation\n\nIf you have a discrepancy in your CIE internal marks on SAMVIDH, fee receipt reconciliation, hostel room maintenance, or SEE hall ticket issue, submit a formal support ticket directly to college administrators.\n\n- **Response SLA:** Under 24 business hours\n- **Assigned Departments:** Examination Branch (CoE), Accounts Section, PAT Placement Cell, BuildIT Support, or Hostel Warden.`,
      actionCards: [
        {
          id: 'card-tkt-1',
          type: 'ticket_card',
          title: 'IARE Helpdesk Ticket Dispatch',
          subtitle: 'Direct Escalation to Department Officers',
          data: {
            openTickets: serverStore.tickets
          }
        }
      ],
      suggestedQuestions: [
        'Check status of my existing IARE support ticket',
        'How to raise a CIE marks recalculation request?',
        'Contact phone numbers for IARE Accounts Office'
      ]
    };
  }

  // Default General FAQ / Campus Assistance
  return {
    intent: 'general',
    intentLabel: 'IARE Campus Assistance',
    confidence: 0.90,
    entities: {},
    replyMarkdown: `Hello! I am **CampusAI**, the official intelligent AI Assistant for **Institute of Aeronautical Engineering (IARE), Hyderabad** (Autonomous • NAAC 'A++' • TG EAPCET Code: **IARE**).\n\nI am here 24/7 to provide instantaneous help with:\n\n- **SAMVIDH ERP & BuildIT:** Attendance check, CIE marks, digital hall tickets, coding track progress.\n- **Autonomous Examinations & Timetables:** Autumn 2026 CIE & SEE schedules, UG regulations, condonation rules.\n- **PAT Placements & Recruiters:** Amazon (₹45.5 LPA), Qualcomm, Collins Aerospace, TASL, TCS Digital, criteria.\n- **Aeronautical Labs & Aeromodelling:** Wind tunnel facilities, flight simulator in Bharadwaja Block, AeroFest.\n- **Hostel Mess & Dundigal Bus Routes:** Daily mess menus (Hyderabadi Dum Biryani), hostel curfew, 55+ bus routes.\n- **Circular Summaries & Helpdesk Tickets:** AI circular breakdown and ticket escalation to IARE branch officers.\n\n*How can I assist you today? Feel free to ask any query below!*`,
    actionCards: [
      {
        id: 'card-links-1',
        type: 'quick_links',
        title: 'Official IARE Portals',
        subtitle: 'Institute of Aeronautical Engineering',
        data: {
          links: [
            { label: 'SAMVIDH ERP Portal', url: 'https://samvidh.iare.ac.in', icon: 'GraduationCap' },
            { label: 'BuildIT Coding Platform', url: 'https://buildit.iare.ac.in', icon: 'Code' },
            { label: 'PAT Placement Cell', url: 'https://samvidh.iare.ac.in/pat', icon: 'Briefcase' },
            { label: 'Akanksha Courseware', url: 'https://akanksha.iare.ac.in', icon: 'BookOpen' }
          ]
        }
      }
    ],
    suggestedQuestions: [
      'How to check my CIE marks and attendance on SAMVIDH?',
      'What are the placement eligibility criteria for Amazon & Qualcomm?',
      'When are B.Tech 6th sem Autumn 2026 CIE midterm exams?',
      'What is today\'s hostel mess menu at Bharadwaja Residency?'
    ]
  };
}
