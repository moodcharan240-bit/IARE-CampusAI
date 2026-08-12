import {
  CampusFAQ,
  PlacementDrive,
  ExamScheduleItem,
  CampusEvent,
  HostelInfo,
  CampusDepartment,
  SupportTicket,
  CircularNotice,
  ChatbotAnalytics,
  CampusGuideline,
  KnowledgeRequest,
  IarePortalLink,
  StudentAuthData,
  ParentAuthData,
  AdminAuthData,
  AuthUser,
  CondonationRecord,
  EmergencyBroadcast,
  FacultyMember
} from '../types';

export const INITIAL_FAQS: CampusFAQ[] = [
  {
    id: 'faq-1',
    question: 'How can I apply for B.Tech admissions at IARE Hyderabad (TG EAPCET / EAMCET Code: IARE)?',
    answer: 'Admissions for B.Tech at Institute of Aeronautical Engineering (IARE) are conducted through Convener Quota (Category-A: 70% seats) via TG EAPCET counseling (College Code: IARE). Category-B (Management / NRI Quota: 30% seats) and Lateral Entry (ECET) admissions are open online at https://www.iare.ac.in. Candidates need 45%+ in 10+2 (PCM). Counseling helpline: admissions@iare.ac.in or 040-29705852.',
    category: 'admissions',
    keywords: ['admission', 'btech', 'eamcet', 'eapcet', 'code', 'iare', 'counseling', 'cutoff', 'management quota', 'category b'],
    popularity: 4820,
    lastUpdated: '2026-08-01',
    department: 'Admissions Office',
    verified: true,
  },
  {
    id: 'faq-2',
    question: 'What is SAMVIDH and how do I access my CIE marks, attendance, and hall tickets?',
    answer: 'SAMVIDH (https://samvidh.iare.ac.in) is IARE\'s official Campus Management & ERP Portal. Students can log in using their Roll Number (e.g., 23951A05xx) and password to check real-time attendance, Continuous Internal Evaluation (CIE) test marks, fees receipts, subject-wise assignments, and download Semester End Examination (SEE) hall tickets.',
    category: 'academics',
    keywords: ['samvidh', 'erp', 'login', 'portal', 'attendance', 'cie', 'marks', 'hall ticket', 'internal marks'],
    popularity: 5910,
    lastUpdated: '2026-08-05',
    department: 'Examination Branch',
    verified: true,
  },
  {
    id: 'faq-3',
    question: 'What is BuildIT and what are the mandatory coding requirements for IARE students?',
    answer: 'BuildIT (https://buildit.iare.ac.in) is IARE\'s proprietary autonomous coding, problem-solving, and continuous learning platform. All engineering students must solve assigned weekly programming modules in C, Python, Java, and Data Structures. Completing 100% of designated BuildIT tracks is mandatory for placement eligibility and lab internal evaluation.',
    category: 'academics',
    keywords: ['buildit', 'coding', 'practice', 'platform', 'problems', 'python', 'dsa', 'pat', 'assignments'],
    popularity: 5120,
    lastUpdated: '2026-08-08',
    department: 'Center for Career Acceleration (BuildIT)',
    verified: true,
  },
  {
    id: 'faq-4',
    question: 'When will the Fall 2026 CIE Midterm and Semester End Examinations (SEE) be held?',
    answer: 'Under IARE Autonomous Regulations (UG-20/UG-22/UG-24), CIE Midterm-1 is scheduled from October 12 to October 20, 2026. Semester End Theory Examinations (SEE) commence from December 05, 2026. Minimum 75% aggregate attendance is required to generate the online SEE hall ticket on SAMVIDH.',
    category: 'exams',
    keywords: ['exam', 'cie', 'see', 'midterm', 'timetable', 'schedule', 'dates', 'regulations', 'hall ticket'],
    popularity: 4210,
    lastUpdated: '2026-08-09',
    department: 'Controller of Examinations (CoE)',
    verified: true,
  },
  {
    id: 'faq-5',
    question: 'What top companies visit IARE for campus placements and what are the average packages?',
    answer: 'The Placement and Training (PAT) Cell at IARE hosts top multinational tech and core aerospace giants including Amazon (₹45.5 LPA), Qualcomm (₹32 LPA), Collins Aerospace (₹18 LPA), Boeing / Cyient (₹14 LPA), Tata Advanced Systems (₹12 LPA), TCS Digital (₹9 LPA), Cognizant, Wipro, and Infosys. Over 1,200+ offers are generated annually with an average package of ₹6.2 LPA.',
    category: 'placements',
    keywords: ['placement', 'pat', 'companies', 'amazon', 'qualcomm', 'collins aerospace', 'tasl', 'tcs', 'ctc', 'highest package'],
    popularity: 5640,
    lastUpdated: '2026-08-10',
    department: 'Placement and Training (PAT) Cell',
    verified: true,
  },
  {
    id: 'faq-6',
    question: 'What are the hostel accommodations and mess facilities available at IARE Dundigal campus?',
    answer: 'IARE operates dedicated on-campus and near-campus hostels for boys (Bharadwaja Residency) and girls (Kalpana Chawla Hall) with 24x7 security, 1Gbps Wi-Fi, solar hot water, and AC/Non-AC room options (₹65,000 - ₹95,000/year). The dining hall serves hygienic South & North Indian menus including Sunday Hyderabadi Dum Biryani and evening snacks.',
    category: 'hostels',
    keywords: ['hostel', 'mess', 'food', 'rooms', 'boys hostel', 'girls hostel', 'dundigal', 'biryani', 'curfew', 'fee'],
    popularity: 3890,
    lastUpdated: '2026-08-04',
    department: 'Hostel Administration',
    verified: true,
  },
  {
    id: 'faq-7',
    question: 'What college bus routes and transport facilities does IARE provide across Hyderabad?',
    answer: 'IARE maintains a fleet of 55+ air-conditioned and deluxe college buses operating across twin cities (Hyderabad & Secunderabad), covering Kukatpally, Miyapur, KPHB, ECIL, Mehdipatnam, Dilsukhnagar, Uppal, Secunderabad Station, Lingampally, and LB Nagar. Transport passes can be renewed on SAMVIDH at the start of each academic year.',
    category: 'facilities',
    keywords: ['bus', 'transport', 'route', 'kukatpally', 'kphb', 'secunderabad', 'pass', 'timing', 'dundigal'],
    popularity: 2980,
    lastUpdated: '2026-07-29',
    department: 'Transport Department',
    verified: true,
  },
  {
    id: 'faq-8',
    question: 'Where are the specialized Aeronautical labs, Flight Simulator, and Wind Tunnel located?',
    answer: 'The Department of Aeronautical Engineering is housed in the Bharadwaja Block. It features world-class infrastructure including a Low-Speed Subsonic Wind Tunnel, Supersonic Aerodynamics Lab, Flight Simulation Lab with Cessna 172 cockpits, Aircraft Structures & Propulsion Test Cell, and Rocket Propulsion Research Center.',
    category: 'facilities',
    keywords: ['aeronautical', 'wind tunnel', 'simulator', 'flight', 'hangar', 'bharadwaja', 'propulsion', 'aerospace'],
    popularity: 3120,
    lastUpdated: '2026-08-02',
    department: 'Department of Aeronautical Engineering',
    verified: true,
  },
  {
    id: 'faq-9',
    question: 'What are the attendance condonation and detention rules at IARE?',
    answer: 'Under IARE Academic Regulations, a student must secure a minimum of 75% aggregate attendance. Condonation of shortage of attendance between 65% and 75% may be recommended on valid medical grounds (with verified doctor certificates) upon payment of condonation fee (₹1,000) approved by the Dean of Academics. Attendance below 65% leads to semester detention.',
    category: 'academics',
    keywords: ['attendance', 'condonation', 'detention', '75 percent', 'shortage', 'medical leave', 'dean'],
    popularity: 4350,
    lastUpdated: '2026-08-07',
    department: 'Dean of Academic Affairs',
    verified: true,
  },
  {
    id: 'faq-10',
    question: 'How do I contact HODs or faculty advisors in APJ Abdul Kalam & Sarvepalli Radhakrishnan blocks?',
    answer: 'CSE, IT, AI & ML, and Data Science faculty offices are in the APJ Abdul Kalam Block (2nd to 5th Floors). Aeronautical is in Bharadwaja Block (1st Floor), ECE & EEE are in Sarvepalli Radhakrishnan Block, and Mechanical/Civil in Sir Visvesvaraya Block. HOD office hours: Mon-Fri 10:00 AM - 4:30 PM. Email directory: https://www.iare.ac.in/?q=pages/faculty-directory.',
    category: 'faculty_contact',
    keywords: ['hod', 'faculty', 'kalam block', 'bharadwaja', 'contact', 'email', 'office hours', 'cabin'],
    popularity: 2100,
    lastUpdated: '2026-08-06',
    department: 'Academic Administration',
    verified: true,
  }
];

export const PLACEMENT_DRIVES: PlacementDrive[] = [
  {
    id: 'plc-1',
    company: 'Amazon',
    logo: 'https://images.unsplash.com/photo-1523474253246-64e46d9360a1?w=100&auto=format&fit=crop&q=60',
    role: 'Software Development Engineer (SDE-1)',
    ctc: '₹45.5 LPA (Dream Super Offer)',
    eligibility: {
      minCgpa: 8.0,
      eligibleBranches: ['CSE', 'CSE (AI&ML)', 'CSE (DS)', 'IT', 'ECE'],
      batch: '2027',
      maxBacklogs: 0,
    },
    rounds: [
      'BuildIT / HackerRank Online Coding Assessment (2 Hard DSA Questions)',
      'Technical Interview 1 (Trees, Graphs, Dynamic Programming)',
      'Technical Interview 2 (System Design, OS, DBMS)',
      'Bar Raiser & Amazon Leadership Principles Round'
    ],
    driveDate: '2026-09-18',
    deadline: '2026-08-30',
    location: 'IARE APJ Abdul Kalam Auditorium & Virtual',
    status: 'registration_open',
    description: 'Core software engineering role on high-scale distributed backend systems, AWS cloud services, and machine learning infrastructure.',
    openings: 22,
    portalLink: 'https://samvidh.iare.ac.in/pat',
  },
  {
    id: 'plc-2',
    company: 'Qualcomm',
    logo: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=100&auto=format&fit=crop&q=60',
    role: 'Associate Hardware & Embedded Software Engineer',
    ctc: '₹32.0 LPA (Super Dream)',
    eligibility: {
      minCgpa: 7.8,
      eligibleBranches: ['ECE', 'EEE', 'CSE', 'IT'],
      batch: '2027',
      maxBacklogs: 0,
    },
    rounds: [
      'Online Aptitude & C/C++/Verilog MCQ Assessment',
      'Technical Round 1 (Digital Electronics, Microcontrollers, RTOS)',
      'Technical Round 2 (Computer Architecture, Low-level Programming)',
      'Managerial & HR Fitment'
    ],
    driveDate: '2026-09-24',
    deadline: '2026-09-08',
    location: 'Sarvepalli Radhakrishnan Block - Seminar Hall 1',
    status: 'upcoming',
    description: 'Work on 5G Snapdragon SoC firmware, wireless modem firmware optimization, and embedded Linux device drivers.',
    openings: 16,
    portalLink: 'https://samvidh.iare.ac.in/pat',
  },
  {
    id: 'plc-3',
    company: 'Collins Aerospace (Raytheon Technologies)',
    logo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=100&auto=format&fit=crop&q=60',
    role: 'Graduate Trainee Engineer - Avionics & Flight Systems',
    ctc: '₹18.5 LPA (Core Aerospace Premium)',
    eligibility: {
      minCgpa: 7.2,
      eligibleBranches: ['Aeronautical Engineering (AE)', 'Mechanical (ME)', 'ECE', 'CSE'],
      batch: '2027',
      maxBacklogs: 0,
    },
    rounds: [
      'Aerospace Core Fundamentals & Technical OA',
      'Technical Interview 1 (Aerodynamics, Aircraft Structures, Flight Dynamics)',
      'Technical Interview 2 (CAD/CATIA, CFD / Embedded Flight Software)',
      'HR & Leadership'
    ],
    driveDate: '2026-10-05',
    deadline: '2026-09-15',
    location: 'Bharadwaja Block Aero Seminar Hall',
    status: 'upcoming',
    description: 'Design next-generation commercial avionics, fly-by-wire flight control units, and aircraft interior propulsion systems.',
    openings: 28,
    portalLink: 'https://samvidh.iare.ac.in/pat',
  },
  {
    id: 'plc-4',
    company: 'Tata Advanced Systems Limited (TASL)',
    logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&auto=format&fit=crop&q=60',
    role: 'Design Engineer - Aerostructures & Defense UAVs',
    ctc: '₹12.0 LPA (Core Engineering Offer)',
    eligibility: {
      minCgpa: 6.8,
      eligibleBranches: ['Aeronautical', 'Mechanical', 'Civil', 'EEE'],
      batch: '2027',
      maxBacklogs: 1,
    },
    rounds: [
      'Core Engineering Online Assessment',
      'Structural Analysis & CAD Design Evaluation',
      'Technical Panel Discussion',
      'HR Interview'
    ],
    driveDate: '2026-10-12',
    deadline: '2026-09-20',
    location: 'IARE Central Auditorium',
    status: 'registration_open',
    description: 'Defense aircraft structural assembly, carbon-composite fuselage manufacturing, and military tactical drone design.',
    openings: 35,
    portalLink: 'https://samvidh.iare.ac.in/pat',
  },
  {
    id: 'plc-5',
    company: 'TCS Digital / TCS Prime',
    logo: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=100&auto=format&fit=crop&q=60',
    role: 'Systems Engineer & Digital Developer',
    ctc: '₹9.0 LPA / ₹11.5 LPA',
    eligibility: {
      minCgpa: 6.5,
      eligibleBranches: ['All Engineering Branches', 'MCA'],
      batch: '2027',
      maxBacklogs: 1,
    },
    rounds: [
      'TCS National Qualifier Test (NQT) - Advanced Coding Section',
      'Technical Interview (Algorithms, Cloud, Python/Java, Web)',
      'Managerial & HR Interview'
    ],
    driveDate: '2026-09-29',
    deadline: '2026-09-10',
    location: 'APJ Abdul Kalam Computer Centers (Lab 1 to 8)',
    status: 'registration_open',
    description: 'Build enterprise AI, microservices architectures, and full-stack solutions for global clients across fintech, health, and aviation.',
    openings: 150,
    portalLink: 'https://samvidh.iare.ac.in/pat',
  }
];

export const EXAM_SCHEDULES: ExamScheduleItem[] = [
  {
    id: 'ex-101',
    courseCode: 'AECB01',
    courseName: 'Flight Mechanics & Aircraft Performance',
    department: 'Aeronautical Engineering',
    semester: 6,
    examType: 'Midterm',
    date: '2026-10-12',
    time: '09:30 AM - 12:30 PM',
    duration: '3 Hours',
    venue: 'Bharadwaja Block - Aero Halls 201-204',
    facultyInCharge: 'Dr. Ch. Raghu Vamshi (raghu@iare.ac.in)',
    hallTicketStatus: 'Available',
  },
  {
    id: 'ex-102',
    courseCode: 'CSCB18',
    courseName: 'Design and Analysis of Algorithms (DAA)',
    department: 'Computer Science and Engineering',
    semester: 4,
    examType: 'Midterm',
    date: '2026-10-13',
    time: '09:30 AM - 12:30 PM',
    duration: '3 Hours',
    venue: 'APJ Abdul Kalam Block - Exam Halls 301-308',
    facultyInCharge: 'Dr. B. Padmaja (padmaja@iare.ac.in)',
    hallTicketStatus: 'Available',
  },
  {
    id: 'ex-103',
    courseCode: 'AITB04',
    courseName: 'Deep Learning & Generative AI Architectures',
    department: 'CSE (AI & ML) and Data Science',
    semester: 6,
    examType: 'Midterm',
    date: '2026-10-14',
    time: '02:00 PM - 05:00 PM',
    duration: '3 Hours',
    venue: 'APJ Abdul Kalam Block - Rooms 401-406',
    facultyInCharge: 'Dr. G. Ramu (ramu@iare.ac.in)',
    hallTicketStatus: 'Available',
  },
  {
    id: 'ex-104',
    courseCode: 'ECCB12',
    courseName: 'VLSI Design & CMOS Circuit Architecture',
    department: 'Electronics & Communication Engineering',
    semester: 6,
    examType: 'Midterm',
    date: '2026-10-15',
    time: '09:30 AM - 12:30 PM',
    duration: '3 Hours',
    venue: 'Sarvepalli Radhakrishnan Block - Halls 101-105',
    facultyInCharge: 'Dr. M. Sridevi (sridevi@iare.ac.in)',
    hallTicketStatus: 'Available',
  },
  {
    id: 'ex-105',
    courseCode: 'MECB15',
    courseName: 'Computational Fluid Dynamics (CFD) & Heat Transfer',
    department: 'Mechanical Engineering',
    semester: 6,
    examType: 'Midterm',
    date: '2026-10-16',
    time: '09:30 AM - 12:30 PM',
    duration: '3 Hours',
    venue: 'Sir Visvesvaraya Block - Mechanical Halls 201-205',
    facultyInCharge: 'Dr. V. V. S. H. Prasad (prasad@iare.ac.in)',
    hallTicketStatus: 'Available',
  }
];

export const CAMPUS_EVENTS: CampusEvent[] = [
  {
    id: 'evt-1',
    title: 'Consortia 2026: IARE National Technical & Innovation Fest',
    category: 'Technical',
    date: '2026-10-28 to 2026-10-30',
    time: '09:00 AM - 06:00 PM',
    venue: 'IARE Central Auditorium & All Department Pavilions',
    organizer: 'IARE Student Innovation Council & IEEE / CSI Chapters',
    registrationOpen: true,
    registrationFee: 'Free for IAREians / ₹250 for External',
    bannerColor: 'from-indigo-600 to-blue-700',
    description: 'IARE\'s flagship technical symposium featuring paper presentations, AI project expo, robo-wars, CAD modelling sprint, and circuit debugging contests.',
    highlights: ['₹5 Lakhs Total Cash Prizes', 'Project Display evaluated by DRDO & ISRO Scientists', 'Live Robotics Arena at Visvesvaraya Block'],
  },
  {
    id: 'evt-2',
    title: 'AeroFest 2026 & National UAV Drone Championship',
    category: 'Technical',
    date: '2026-11-06 to 2026-11-07',
    time: '08:30 AM - 05:30 PM',
    venue: 'Bharadwaja Block Flight Arena & IARE Cricket Ground',
    organizer: 'Department of Aeronautical Engineering & Aeronautical Society of India (AeSI)',
    registrationOpen: true,
    registrationFee: '₹500 per team',
    bannerColor: 'from-sky-600 to-cyan-700',
    description: 'National aeromodelling spectacle with RC plane acrobatics, autonomous drone obstacle race, glider launch challenge, and water rocket competition.',
    highlights: ['Night Drone Light Show', 'Wind Tunnel Demonstration for School & College Guests', 'Judged by TASL & Collins Aerospace Engineers'],
  },
  {
    id: 'evt-3',
    title: 'BuildIT 36-Hour National AI & Coding Hackathon',
    category: 'Technical',
    date: '2026-09-25 to 2026-09-27',
    time: 'Starts 08:00 AM Friday',
    venue: 'APJ Abdul Kalam Innovation Center & BuildIT Labs',
    organizer: 'Center for Career Acceleration & Google Developer Student Club (GDSC IARE)',
    registrationOpen: true,
    registrationFee: 'Free (Sponsored by AWS & Qualcomm)',
    bannerColor: 'from-amber-600 to-rose-600',
    description: '36 hours of non-stop coding tackling problems in Autonomous Flight Systems, AI Healthcare, Smart City Logistics, and FinTech Security.',
    highlights: ['Fast-track placement interview interviews for winners', 'Mentorship by IARE Silicon Valley Alumni', 'Free 24x7 Meals, Energy Drinks & Gaming Lounge'],
  },
  {
    id: 'evt-4',
    title: 'Prajwalan 2026: IARE Annual Cultural Extravaganza',
    category: 'Cultural',
    date: '2026-12-18 to 2026-12-19',
    time: '04:00 PM - 10:00 PM',
    venue: 'IARE Open Air Amphitheatre & Sports Arena',
    organizer: 'Student Welfare & Cultural Committee',
    registrationOpen: true,
    registrationFee: 'Free for All Registered IARE Students',
    bannerColor: 'from-purple-600 to-pink-600',
    description: 'Two nights of cultural vibrancy featuring battle of bands, classical & contemporary dance battles, theatrical drama, fashion show, and celebrity musical performance.',
    highlights: ['Celebrity Playback Singer Concert', 'Food Carnival with 25+ Hyderabad Food Trucks', 'Alumni Meet & Awards'],
  }
];

export const HOSTEL_DATA: HostelInfo[] = [
  {
    id: 'hst-1',
    blockName: 'Bharadwaja Residency (IARE Boys Hostel - Dundigal)',
    gender: 'Boys',
    roomTypes: {
      singleAc: { available: 10, feePerSem: '₹48,000 (₹96,000/yr)' },
      doubleAc: { available: 28, feePerSem: '₹40,000 (₹80,000/yr)' },
      tripleNonAc: { available: 45, feePerSem: '₹32,500 (₹65,000/yr)' },
    },
    warden: 'Dr. P. Sridhar (Associate Professor, ECE)',
    wardenContact: '040-29705853 / +91 94401 23891',
    wardenEmail: 'warden.boys@iare.ac.in',
    amenities: [
      '1Gbps Dedicated Campus Wi-Fi',
      '24x7 RO Purified Drinking Water',
      'Solar Hot Water System',
      'Indoor Gym & Table Tennis Hall',
      'Biometric Turnstile Security & CCTV',
      'Daily Free Bus Shuttle to Dundigal Campus'
    ],
    curfewTime: '08:30 PM (Biometric Punch Required)',
    messToday: {
      breakfast: 'Steamed Idli with Peanut & Ginger Chutney, Medu Vada, Sambar, Upma, Tea & Filter Coffee',
      lunch: 'Hyderabadi Veg Biryani / Steamed Rice, Palak Dal, Paneer Butter Masala, Sambar, Curd, Papad, Gulab Jamun',
      snacks: 'Mirchi Bajji / Onion Pakoda, Hot Masala Tea',
      dinner: 'Authentic Hyderabadi Dum Biryani (Chicken / Paneer), Mirchi Ka Salan, Onion Raita, Phulka Roti, Mixed Vegetable Curry, Ice Cream',
      specialItem: 'Chef Special Chicken Biryani & Double Ka Meetha on Sunday',
    }
  },
  {
    id: 'hst-2',
    blockName: 'Kalpana Chawla Hall (IARE Girls Hostel - Dundigal)',
    gender: 'Girls',
    roomTypes: {
      singleAc: { available: 8, feePerSem: '₹49,000 (₹98,000/yr)' },
      doubleAc: { available: 24, feePerSem: '₹41,000 (₹82,000/yr)' },
      tripleNonAc: { available: 35, feePerSem: '₹33,500 (₹67,000/yr)' },
    },
    warden: 'Dr. K. Suvarna Vani (Professor, CSE)',
    wardenContact: '040-29705854 / +91 94401 23892',
    wardenEmail: 'warden.girls@iare.ac.in',
    amenities: [
      '24x7 Female Warden & Armed Security Guards',
      'High-Speed Wi-Fi & Silence Study Pods',
      'Badminton Court & Aerobics Room',
      'First Aid Clinic with On-Call Doctor',
      'Automatic Laundry Machines',
      'Direct CCTV Monitored Gated Entrance'
    ],
    curfewTime: '07:30 PM (Late entry allowed only with Parent e-Pass on SAMVIDH)',
    messToday: {
      breakfast: 'Crispy Masala Dosa with Coconut Chutney & Allam Chutney, Poori Bhaji, Boiled Eggs, Tea & Coffee',
      lunch: 'Bagara Rice, Dal Tadka, Aloo Gobi Masala, Tomato Rasam, Fresh Curd, Appalam, Semiya Payasam',
      snacks: 'Sweet Corn Chaat / Veg Samosa, Lemon Tea & Coffee',
      dinner: 'Phulkas with Methi Chaman / Butter Chicken, Jeera Rice, Dal Makhani, Cucumber Salad, Fruit Custard',
      specialItem: 'Special Hyderabadi Biryani & Gulab Jamun on Wednesday & Sunday',
    }
  }
];

export const DEPARTMENTS: CampusDepartment[] = [
  {
    id: 'dept-ae',
    name: 'Department of Aeronautical Engineering',
    code: 'AE',
    hod: 'Dr. C. H. Raghu Vamshi, Ph.D. (Aerospace)',
    email: 'hod-ae@iare.ac.in',
    phone: '040-29705852 Ext 201',
    building: 'Bharadwaja Block (Aero Pavilion)',
    floor: 'Ground & 1st Floor',
    officeHours: 'Monday - Saturday, 09:30 AM - 04:30 PM',
    programmes: ['B.Tech Aeronautical Engineering (120 Seats)', 'M.Tech Aerospace Engineering', 'Ph.D. Aerodynamics & Space Propulsion'],
  },
  {
    id: 'dept-cse',
    name: 'Department of Computer Science and Engineering',
    code: 'CSE',
    hod: 'Dr. B. Padmaja, Ph.D. (CSE)',
    email: 'hod-cse@iare.ac.in',
    phone: '040-29705852 Ext 301',
    building: 'APJ Abdul Kalam Block',
    floor: '3rd & 4th Floor',
    officeHours: 'Monday - Saturday, 09:30 AM - 04:30 PM',
    programmes: ['B.Tech CSE (240 Seats)', 'B.Tech CSE - AI & ML (180 Seats)', 'B.Tech CSE - Data Science (120 Seats)', 'B.Tech CSIT (60 Seats)', 'M.Tech CSE'],
  },
  {
    id: 'dept-ece',
    name: 'Department of Electronics & Communication Engineering',
    code: 'ECE',
    hod: 'Dr. M. Sridevi, Ph.D. (VLSI & Embedded Systems)',
    email: 'hod-ece@iare.ac.in',
    phone: '040-29705852 Ext 401',
    building: 'Sarvepalli Radhakrishnan Block',
    floor: '2nd Floor',
    officeHours: 'Monday - Saturday, 09:30 AM - 04:30 PM',
    programmes: ['B.Tech ECE (180 Seats)', 'M.Tech Embedded Systems', 'Ph.D. Wireless & Microelectronics'],
  },
  {
    id: 'dept-it',
    name: 'Department of Information Technology',
    code: 'IT',
    hod: 'Dr. I. Surya Prabha, Ph.D. (Cloud Computing)',
    email: 'hod-it@iare.ac.in',
    phone: '040-29705852 Ext 305',
    building: 'APJ Abdul Kalam Block',
    floor: '2nd Floor',
    officeHours: 'Monday - Saturday, 09:30 AM - 04:30 PM',
    programmes: ['B.Tech Information Technology (120 Seats)', 'Ph.D. Information Retrieval & Cyber Security'],
  },
  {
    id: 'dept-mech',
    name: 'Department of Mechanical Engineering',
    code: 'ME',
    hod: 'Dr. V. V. S. H. Prasad, Ph.D. (Thermal & CAD)',
    email: 'hod-me@iare.ac.in',
    phone: '040-29705852 Ext 501',
    building: 'Sir Visvesvaraya Block',
    floor: 'Ground & 1st Floor',
    officeHours: 'Monday - Saturday, 09:30 AM - 04:30 PM',
    programmes: ['B.Tech Mechanical Engineering (60 Seats)', 'M.Tech CAD/CAM'],
  },
  {
    id: 'dept-eee',
    name: 'Department of Electrical & Electronics Engineering',
    code: 'EEE',
    hod: 'Dr. P. Sridhar, Ph.D. (Power Systems & EV)',
    email: 'hod-eee@iare.ac.in',
    phone: '040-29705852 Ext 601',
    building: 'Sir Visvesvaraya Block',
    floor: '2nd Floor',
    officeHours: 'Monday - Saturday, 09:30 AM - 04:30 PM',
    programmes: ['B.Tech EEE (60 Seats)', 'M.Tech Power Electronics & Electrical Drives'],
  },
  {
    id: 'dept-ce',
    name: 'Department of Civil Engineering',
    code: 'CE',
    hod: 'Dr. J. S. R. Prasad, Ph.D. (Structural Engineering)',
    email: 'hod-ce@iare.ac.in',
    phone: '040-29705852 Ext 701',
    building: 'Sir Visvesvaraya Block',
    floor: '3rd Floor',
    officeHours: 'Monday - Saturday, 09:30 AM - 04:30 PM',
    programmes: ['B.Tech Civil Engineering (60 Seats)', 'M.Tech Structural Engineering'],
  },
  {
    id: 'dept-mba',
    name: 'Department of Management Studies (MBA)',
    code: 'MBA',
    hod: 'Dr. E. Sunitha, Ph.D. (Financial Analytics)',
    email: 'hod-mba@iare.ac.in',
    phone: '040-29705852 Ext 801',
    building: 'Kautilya Block',
    floor: '4th Floor',
    officeHours: 'Monday - Saturday, 10:00 AM - 04:30 PM',
    programmes: ['MBA Dual Specialization (Finance, Marketing, HR, Business Analytics) - 120 Seats'],
  }
];

export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'TKT-2026-9501',
    studentName: 'Charan Mood',
    rollNo: '23951A0589',
    email: 'moodcharan240@gmail.com',
    category: 'exams',
    subject: 'Continuous Internal Evaluation (CIE-1) Marks mismatch on SAMVIDH portal',
    description: 'My CIE-1 marks for CSCB18 (Design and Analysis of Algorithms) were entered as 18/25 on SAMVIDH, but my corrected physical test booklet signed by faculty shows 23/25. Please rectify the ERP ledger before SEE hall ticket release.',
    priority: 'high',
    status: 'open',
    createdAt: '2026-08-11T14:30:00Z',
    updatedAt: '2026-08-11T14:30:00Z',
    assignedDepartment: 'Examination Branch (CoE Office)',
    source: 'chatbot_escalation',
    messages: [
      {
        id: 'msg-1',
        sender: 'student',
        senderName: 'Charan Mood (23951A0589)',
        text: 'The IARE chatbot assisted me in formulating this ticket. I have verified with Dr. Padmaja maam in APJ Abdul Kalam block.',
        timestamp: '2026-08-11T14:30:00Z',
      },
      {
        id: 'msg-2',
        sender: 'bot',
        senderName: 'IARE CampusAI Helpdesk',
        text: 'Ticket routed to Controller of Examinations. SLA for CIE ledger correction is 24 business hours.',
        timestamp: '2026-08-11T14:30:05Z',
      }
    ]
  },
  {
    id: 'TKT-2026-9502',
    studentName: 'Sanjana Reddy',
    rollNo: '23951A2114',
    email: 'sanjana.r@student.iare.ac.in',
    category: 'academics',
    subject: 'BuildIT 100-Day Problem Solving test case score sync issue',
    description: 'Completed the dynamic programming track on BuildIT platform, but the completion badge is not reflected in my SAMVIDH student profile for Placement Eligibility.',
    priority: 'medium',
    status: 'in_progress',
    createdAt: '2026-08-10T09:15:00Z',
    updatedAt: '2026-08-10T11:00:00Z',
    assignedDepartment: 'BuildIT Development Team',
    source: 'direct_portal',
    messages: [
      {
        id: 'msg-10',
        sender: 'student',
        senderName: 'Sanjana Reddy (23951A2114 - Aero Dept)',
        text: 'Submitted all test cases for Dijkstra and Bellman-Ford algorithms on BuildIT.',
        timestamp: '2026-08-10T09:15:00Z',
      },
      {
        id: 'msg-11',
        sender: 'support_agent',
        senderName: 'BuildIT Admin (Tech Support)',
        text: 'Cron sync re-triggered. Your 100% completion badge is now updated and sent to the Placement Cell ledger.',
        timestamp: '2026-08-10T11:00:00Z',
      }
    ]
  }
];

export const OFFICIAL_CIRCULARS: CircularNotice[] = [
  {
    id: 'circ-2026-104',
    circularNo: 'IARE/EB/2026/CIRC-104',
    title: 'Autonomous Regulations UG-20/UG-22/UG-24: Mandatory Registration & Fee for Fall 2026 SEE & CIE',
    date: '2026-08-08',
    department: 'Office of the Controller of Examinations (CoE)',
    urgency: 'urgent',
    targetAudience: 'All B.Tech (II, III & IV Year) and M.Tech / MBA Students',
    rawContent: `INSTITUTE OF AERONAUTICAL ENGINEERING (Autonomous)
Dundigal, Hyderabad - 500 043
Ref No: IARE/EB/2026/CIRC-104 | Date: August 8, 2026

CIRCULAR: SEMESTER END EXAMINATIONS (SEE) REGISTRATION & HALL TICKET CLEARANCE

All regular and supplementary students appearing for the Autumn Semester 2026 Semester End Examinations (SEE) and Continuous Internal Evaluation (CIE-1 & CIE-2) are hereby notified to submit their exam registration through the SAMVIDH ERP portal (https://samvidh.iare.ac.in) on or before September 05, 2026 (5:00 PM).

Important Mandatory Regulations:
1. Tuition & College Fee Dues: Students must clear all pending college and hostel dues with the Accounts Section before submitting the digital examination form.
2. Attendance Threshold (75%): As per IARE Autonomous Academic Regulations, a minimum 75% aggregate attendance across all registered courses is strictly mandatory. Students with attendance between 65% and 74.9% must submit medical certificates / authorized university duty leaves to their respective Head of the Department (HOD) by August 28, 2026 for condonation processing. Students with < 65% will be detained.
3. BuildIT Mandatory Clearance: All CSE, IT, ECE, EEE, ME, and AE students must have satisfied their minimum 80% BuildIT lab coursework benchmark.
4. Late Fee Fine:
   - Normal registration without fine: Up to September 05, 2026 (5:00 PM)
   - With late fee of ₹500: September 06 to September 10, 2026
   - With late fee of ₹2,000: September 11 to September 15, 2026
5. Hall Tickets: Digital hall tickets with QR verification will be unlocked on SAMVIDH on October 01, 2026.

For assistance, contact the Examination Branch, Sarvepalli Radhakrishnan Block, Room 102. Email: coe@iare.ac.in.
Issued by: Controller of Examinations & Principal, IARE`,
    summary: {
      overview: 'Mandatory exam registration on SAMVIDH portal for Autumn 2026 SEE/CIE exams, enforcing 75% attendance rule, fee clearance, and BuildIT lab benchmarks.',
      keyDeadlines: [
        'August 28, 2026: Last date to submit medical condonation forms to respective HODs',
        'September 05, 2026 (5 PM): Normal exam registration deadline on SAMVIDH (No fine)',
        'September 06 - 10, 2026: Registration window with ₹500 late fine',
        'September 11 - 15, 2026: Final registration window with ₹2,000 late fine',
        'October 01, 2026: QR-verified Hall Tickets released on SAMVIDH'
      ],
      actionItems: [
        'Log in to SAMVIDH (https://samvidh.iare.ac.in) and verify course codes',
        'Clear pending tuition fee balances online via SAMVIDH payment gateway',
        'Verify attendance percentage (ensure >= 75%) and submit medical proof if between 65%-75%',
        'Complete assigned BuildIT programming tracks to prevent lab block'
      ],
      contactPerson: 'Controller of Examinations (coe@iare.ac.in / Sarvepalli Radhakrishnan Block Rm 102)'
    }
  },
  {
    id: 'circ-2026-105',
    circularNo: 'IARE/PAT/2026/CIRC-105',
    title: 'Placement and Training (PAT) Cell: Campus Recruitment Season 2026-27 & Dream Company Eligibility',
    date: '2026-08-04',
    department: 'Placement and Training (PAT) Cell',
    urgency: 'high',
    targetAudience: 'Final Year B.Tech Batch 2027 (Aero, CSE, IT, ECE, EEE, Mech, Civil) & M.Tech',
    rawContent: `INSTITUTE OF AERONAUTICAL ENGINEERING (Autonomous)
Placement and Training Cell (PAT)
Ref: IARE/PAT/2026/CIRC-105 | Date: August 4, 2026

CIRCULAR: PLACEMENT SEASON 2026-27 POLICY & REGISTRATION GUIDELINES

The Placement and Training (PAT) Cell is pleased to announce the commencement of Campus Recruitment Season 2026-27 with over 160+ visiting product, defense aerospace, and software engineering giants.

Key Placement Guidelines:
1. Dream & Super Dream Offer Hierarchy:
   - Regular Offer: CTC up to ₹7.0 LPA
   - Dream Offer: CTC ₹7.0 LPA to ₹15.0 LPA
   - Super Dream Offer: CTC > ₹15.0 LPA (Amazon, Qualcomm, Collins Aerospace, Microsoft, NVIDIA, etc.)
   - Students holding a Regular Offer can participate for Dream/Super Dream. Once a candidate secures a Super Dream offer (> ₹15 LPA), they are placed out to enable peer opportunities.
2. BuildIT Mandatory Score: Candidates must possess minimum 85% score in the IARE 100-Day BuildIT Coding Marathon.
3. Mandatory PAT Orientation: Attendance at the PAT Masterclass on August 16, 2026 (10:00 AM at APJ Abdul Kalam Auditorium) is strictly compulsory.
4. Dress Code: Formal Western attire with IARE Student Identity Card is mandatory for all physical on-campus drives and interviews.

For queries, visit PAT Office, Sarvepalli Radhakrishnan Block, 1st Floor. Email: placements@iare.ac.in`,
    summary: {
      overview: 'Announcement of IARE 2026-27 placement guidelines, Super Dream offer rules (Amazon, Qualcomm, Collins Aerospace), BuildIT coding criteria, and mandatory orientation.',
      keyDeadlines: [
        'August 16, 2026: Mandatory PAT Placement Protocol Masterclass (Kalam Auditorium)',
        'August 20, 2026: Last date to upload verified resume on SAMVIDH PAT Portal',
        'September 18, 2026: Amazon SDE & Qualcomm Super Dream Drives commence'
      ],
      actionItems: [
        'Complete 100-Day coding track on BuildIT platform (minimum 85% completion)',
        'Upload updated ATS-compliant resume to SAMVIDH PAT portal with faculty approval',
        'Ensure zero active backlogs before registration deadline'
      ],
      contactPerson: 'Dean of Placements & Training (placements@iare.ac.in / Radhakrishnan Block 1st Floor)'
    }
  },
  {
    id: 'circ-2026-106',
    circularNo: 'IARE/ACAD/2026/CIRC-106',
    title: 'Consortia 2026 & AeroFest National Aerospace Hackathon - Call for Project Entries',
    date: '2026-08-02',
    department: 'Dean of Research, Development & Student Affairs',
    urgency: 'normal',
    targetAudience: 'All B.Tech, M.Tech, and Research Scholars across all Engineering Departments',
    rawContent: `INSTITUTE OF AERONAUTICAL ENGINEERING (Autonomous)
Center for Research and Innovation (CRI)
Ref: IARE/ACAD/2026/CIRC-106 | Date: August 2, 2026

CIRCULAR: PROJECT SUBMISSIONS FOR CONSORTIA 2026 & AEROFEST

IARE announces the call for innovation prototypes, drone designs, and AI research projects for CONSORTIA 2026 and AEROFEST 2026 scheduled during October and November 2026.

Tracks for Project Competition:
1. Autonomous Flight Systems & UAV Swarm Drones (Bharadwaja Block Aero Labs)
2. Generative AI, Large Language Models & Robotics Automation (Kalam Innovation Center)
3. Electric Vehicle Powertrain & Smart Energy Storage (Visvesvaraya Labs)
4. VLSI Chip Design & 5G IoT Telemetry (Radhakrishnan Labs)

Selected projects will receive seed grant funding of up to ₹1,00,000 from the IARE Technology Incubation Center.

Submit project abstracts on https://consortia.iare.ac.in before September 15, 2026.`,
    summary: {
      overview: 'Invitation for student innovation projects and autonomous drone prototypes for Consortia 2026 and AeroFest with up to ₹1 Lakh incubation grants.',
      keyDeadlines: [
        'September 15, 2026: Project abstract and team registration deadline on consortia.iare.ac.in',
        'October 05, 2026: Shortlisted prototype notification by CRI Evaluation Committee',
        'October 28 - 30, 2026: Live Prototype Exhibition & Jury Evaluation at Consortia 2026'
      ],
      actionItems: [
        'Form interdisciplinary team of 3-4 students (AE + CSE + ECE recommended)',
        'Consult faculty mentor and draft 2-page project whitepaper',
        'Register prototype on Consortia portal'
      ],
      contactPerson: 'Dean of Research & Innovation (research@iare.ac.in / Kalam Block 5th Floor)'
    }
  }
];

export const INITIAL_ANALYTICS: ChatbotAnalytics = {
  totalQueries: 18940,
  resolvedCount: 17920,
  resolutionRate: 94.6,
  avgResponseTimeMs: 260,
  satisfactionScore: 4.9,
  totalFeedbackCount: 4120,
  positiveFeedbackCount: 3950,
  intentBreakdown: [
    { name: 'SAMVIDH & ERP Queries', intent: 'academics', count: 4890, percentage: 25.8, color: '#3b82f6' },
    { name: 'CIE & SEE Examinations', intent: 'exams', count: 3980, percentage: 21.0, color: '#8b5cf6' },
    { name: 'PAT Placements & CTC', intent: 'placements', count: 3750, percentage: 19.8, color: '#10b981' },
    { name: 'BuildIT Coding Platform', intent: 'buildit', count: 2420, percentage: 12.8, color: '#f59e0b' },
    { name: 'TG EAPCET Admissions', intent: 'admissions', count: 1890, percentage: 10.0, color: '#ec4899' },
    { name: 'Hostel Mess & Dundigal Bus', intent: 'hostels', count: 1210, percentage: 6.4, color: '#06b6d4' },
    { name: 'Aero Labs & Faculty', intent: 'faculty_contact', count: 800, percentage: 4.2, color: '#64748b' },
  ],
  dailyQueryTrend: [
    { date: 'Aug 05', queries: 1920, resolved: 1820, escalated: 100 },
    { date: 'Aug 06', queries: 2180, resolved: 2070, escalated: 110 },
    { date: 'Aug 07', queries: 2540, resolved: 2410, escalated: 130 },
    { date: 'Aug 08', queries: 3120, resolved: 2960, escalated: 160 },
    { date: 'Aug 09', queries: 2890, resolved: 2740, escalated: 150 },
    { date: 'Aug 10', queries: 3410, resolved: 3230, escalated: 180 },
    { date: 'Aug 11', queries: 3580, resolved: 3420, escalated: 160 },
  ],
  personaBreakdown: [
    { persona: 'Current Student', label: 'Current Enrolled IAREians', count: 11450, percentage: 60.5 },
    { persona: 'Prospective Student', label: 'TG EAPCET Applicants & Parents', count: 4720, percentage: 24.9 },
    { persona: 'Faculty & Staff', label: 'Professors & Lab Instructors', count: 1520, percentage: 8.0 },
    { persona: 'Recruiter / Alumni', label: 'Corporate Recruiters & IARE Alumni', count: 1250, percentage: 6.6 },
  ],
  hourlyDistribution: [
    { hour: '06:00', queries: 150 },
    { hour: '08:00', queries: 620 },
    { hour: '10:00', queries: 1680 },
    { hour: '12:00', queries: 2420 },
    { hour: '14:00', queries: 2180 },
    { hour: '16:00', queries: 1950 },
    { hour: '18:00', queries: 1480 },
    { hour: '20:00', queries: 2150 },
    { hour: '22:00', queries: 1720 },
    { hour: '00:00', queries: 690 },
  ],
  unresolvedQuestions: [
    {
      id: 'unres-1',
      query: 'How can I submit my aerospace project abstract for the IARE Technology Incubation Center seed grant?',
      timestamp: '2026-08-11T16:20:00Z',
      userRole: 'Current Student',
      timesAsked: 18,
      status: 'pending',
    },
    {
      id: 'unres-2',
      query: 'What is the TG EAPCET closing cutoff rank for CSE (AI & ML) in Convener Quota Round 1?',
      timestamp: '2026-08-11T13:45:00Z',
      userRole: 'Prospective Student',
      timesAsked: 34,
      status: 'pending',
    },
    {
      id: 'unres-3',
      query: 'Which college bus route connects Uppal and ECIL to IARE Dundigal campus directly in the morning?',
      timestamp: '2026-08-10T18:10:00Z',
      userRole: 'Current Student',
      timesAsked: 22,
      status: 'pending',
    }
  ]
};

export const INITIAL_GUIDELINES: CampusGuideline[] = [
  {
    id: 'gdl-1',
    title: 'Autonomous Academic Regulations (AR23/AR24) & Credit Structure',
    code: 'IARE-AR-2024-V2',
    category: 'Academic Regulations',
    effectiveYear: '2024-2028',
    department: 'Dean of Academic Affairs & CoE',
    summary: 'Rules governing B.Tech 160-credit degree requirements, Honors & Minors degree options, MOOCs/NPTEL credit transfer, Continuous Internal Evaluation (CIE), and Semester End Examinations (SEE).',
    keyPoints: [
      'Total 160 credits required for award of B.Tech Regular degree; 120 credits for Lateral Entry.',
      'CIE accounts for 40% (2 Continuous Internal Exams + Quizzes + Tech Seminars) and SEE accounts for 60%.',
      'Minimum passing marks: 35% in SEE and 40% aggregate (CIE + SEE) in each subject.',
      'Honors / Minor Degree option available for students maintaining CGPA ≥ 7.5 without backlogs (extra 18-20 credits).',
      'Maximum duration for completing 4-year B.Tech is 8 academic years.'
    ],
    fullText: `INSTITUTE OF AERONAUTICAL ENGINEERING (Autonomous)
Dundigal, Hyderabad - 500043
ACADEMIC REGULATIONS FOR B.TECH (AR23/AR24)

1. ELIGIBILITY & ADMISSION:
Candidates must pass 10+2 with Mathematics, Physics & Chemistry with minimum 45% (40% for reserved categories) and qualify in TG EAPCET / JEE Main.

2. EVALUATION SCHEME:
Each theory course is evaluated for 100 marks:
- 40 Marks: Continuous Internal Evaluation (CIE) comprising two mid-term examinations (25 marks), objective quizzes/assignments (10 marks), and classroom seminar/technical activity (5 marks).
- 60 Marks: Semester End Examination (SEE) conducted by the Examination Branch.

3. ATTENDANCE & PROMOTION RULES:
- Minimum 75% aggregate attendance required to sit for SEE.
- Condonation allowed for attendance between 65% and 74.9% on genuine medical grounds upon payment of prescribed condonation fee and approval by the Principal.
- Students with <65% attendance are detained in that semester.

4. HONORS AND MINOR DEGREE:
Students securing CGPA >= 7.5 up to 4th semester without backlogs can register for additional 18-20 credits in specialized domains (e.g. AI, Aerospace Systems, Cyber Security) to receive B.Tech (Honors).`,
    pdfUrl: 'https://iare.ac.in/academic-regulations-ar24.pdf',
    uploadedBy: 'Office of Controller of Examinations',
    updatedAt: '2026-08-01T10:00:00Z',
    verified: true,
    tags: ['Regulations', 'AR23', 'AR24', 'Credits', 'CIE', 'SEE', 'Honors', 'Grading']
  },
  {
    id: 'gdl-2',
    title: 'Attendance Policy, Medical Condonation & Biometric/SAMVIDH Tracking',
    code: 'IARE-ATT-POL-2026',
    category: 'Attendance & Condonation',
    effectiveYear: '2025-2027',
    department: 'Dean of Student Affairs & Academic Cell',
    summary: 'Standard operating procedures for daily SAMVIDH lecture attendance, biometric logging, 75% attendance threshold, medical leave submission timelines, and condonation fee processing.',
    keyPoints: [
      'Minimum aggregate attendance of 75% across all registered theory and practical subjects is strictly mandatory.',
      'Students with attendance between 65% and 74.9% may apply for Condonation on genuine medical/sports grounds with formal hospital records.',
      'Medical certificates must be submitted to the HOD office within 3 working days of returning to campus.',
      'No condonation is permitted below 65% attendance under any circumstances; detention is automatic.',
      'Parent SMS alerts and SAMVIDH portal live sync updated daily after each teaching period.'
    ],
    fullText: `ATTENDANCE AND CONDONATION STANDARD OPERATING PROCEDURE

1. Daily Monitoring:
Attendance is marked by course coordinators directly on SAMVIDH ERP portal at the beginning of each hour. Students and parents can track realtime percentage on the SAMVIDH mobile app.

2. Condonation Guidelines:
- Eligibility: Aggregate attendance between 65.0% and 74.99%.
- Application Window: Open 10 days before the commencement of SEE exams.
- Required Documents: Original medical certificate with discharge summary from recognized hospital, parent consent letter, and recommendation from respective Department HOD.
- Prescribed Condonation Fee: Rs. 1,500 per semester.

3. Shortage Detention:
Students having less than 65% aggregate attendance shall NOT be permitted to write SEE examinations and must repeat the semester when offered next.`,
    pdfUrl: 'https://iare.ac.in/attendance-condonation-rules.pdf',
    uploadedBy: 'Dean of Student Affairs',
    updatedAt: '2026-08-05T14:30:00Z',
    verified: true,
    tags: ['Attendance', 'SAMVIDH', 'Condonation', 'Medical', 'Detention', 'Leave']
  },
  {
    id: 'gdl-3',
    title: 'Placement & Training (PAT) Cell Policy: Dream Offer & BuildIT Milestones',
    code: 'IARE-PAT-POL-2026',
    category: 'Placements & Internships',
    effectiveYear: '2026-2027',
    department: 'Placement & Training (PAT) Cell',
    summary: 'Official criteria for campus hiring eligibility, mandatory BuildIT coding problem counts, Dream / Super Dream offer upgrade rules, and attendance compliance during campus drives.',
    keyPoints: [
      'Eligibility: Minimum 65% (or 6.5 CGPA) throughout 10th, 12th, and B.Tech with no active standing backlogs for Tier-1 companies.',
      'BuildIT Coding Milestone: Students must complete a minimum of 250 verified coding challenges on BuildIT portal before registering for Day-1 companies.',
      'Dream Offer Rule (6 - 12 LPA): Once a student gets an offer in this slab, they can only attempt Super Dream offers (>12 LPA).',
      'Super Dream Offer (>12 LPA): Students getting >12 LPA offer (e.g. Amazon 44 LPA, Qualcomm 22 LPA) are placed and excluded from further regular drives to ensure maximum peer placement.',
      'Punctuality & Dress Code: Formal campus attire and valid IARE RFID ID card strictly mandatory for all recruitment rounds in APJ Abdul Kalam Auditorium.'
    ],
    fullText: `PLACEMENT AND TRAINING (PAT) CELL GUIDELINES (BATCH 2027)

1. Code of Conduct:
Registered students must strictly attend pre-placement talks (PPT), online coding assessments, and technical interviews in formal attire. Absence after shortlisting results in debarment for subsequent 2 drives.

2. Offer Categories:
- Regular / Standard: Up to 6.0 LPA.
- Dream Offer: 6.01 LPA to 12.0 LPA.
- Super Dream Offer: Above 12.0 LPA.

3. BuildIT Platform Prerequisite:
All aspiring placement candidates must demonstrate proficiency on the in-house BuildIT coding platform across Data Structures, Algorithms, SQL, and System Design.`,
    pdfUrl: 'https://iare.ac.in/pat-policy-2027.pdf',
    uploadedBy: 'PAT Cell Director',
    updatedAt: '2026-08-08T09:15:00Z',
    verified: true,
    tags: ['Placements', 'PAT Cell', 'Amazon', 'Qualcomm', 'BuildIT', 'Dream Offer', 'CTC']
  },
  {
    id: 'gdl-4',
    title: 'Hostel Code of Conduct, Dining Timings & Night Out-Pass Regulations',
    code: 'IARE-HST-2026-REG',
    category: 'Hostel & Discipline',
    effectiveYear: '2026-2027',
    department: 'Hostel Administration & Chief Warden Office',
    summary: 'Rules for residents of Bharadwaja Residency (Boys) and Kalpana Chawla Hall of Residence (Girls), mess dining timings, weekend outing permissions, and anti-ragging measures.',
    keyPoints: [
      'Hostel Gates Close Time: Strictly 08:30 PM for Girls and 09:30 PM for Boys.',
      'Out-Pass Approval: Out-pass / Night leave must be requested 24 hours in advance via the SAMVIDH Hostel Portal with verified parent OTP consent.',
      'Mess Dining Schedule: Breakfast (07:30 - 08:45 AM), Lunch (12:30 - 02:00 PM), Snacks (04:45 - 05:45 PM), Dinner (07:30 - 09:15 PM).',
      'Zero Tolerance: Possession of contraband, electric heaters/heavy appliances, or non-hostel guest unauthorized stay results in immediate hostel expulsion.',
      'Complaints & Maintenance: Submit water, electrical, or Wi-Fi grievances on the IARE Helpdesk portal for 4-hour SLA resolution.'
    ],
    fullText: `IARE HOSTEL CODE OF CONDUCT & DISCIPLINE

1. Safety & Security:
Hostel premises are under 24/7 CCTV surveillance and guarded by licensed security personnel. Biometric verification is recorded at the hostel gates.

2. Parent Consent for Leaves:
Outstation travel or weekend leaves require confirmation from registered parent phone number via SMS/OTP verification.

3. Cleanliness & Dining:
Food is strictly prohibited inside personal bedrooms. All meals must be consumed in the centralized hygienic dining hall.`,
    pdfUrl: 'https://iare.ac.in/hostel-handbook-2026.pdf',
    uploadedBy: 'Chief Warden Office',
    updatedAt: '2026-08-04T11:20:00Z',
    verified: true,
    tags: ['Hostel', 'Bharadwaja', 'Kalpana Chawla', 'Mess Menu', 'Out-Pass', 'Discipline']
  },
  {
    id: 'gdl-5',
    title: 'Anti-Ragging Regulations, National Helplines & IARE Proctorial Squad',
    code: 'IARE-AR-UGC-2026',
    category: 'Anti-Ragging',
    effectiveYear: '2026-2027',
    department: 'Proctorial Board & Principal Office',
    summary: 'Zero tolerance policy towards ragging in any form on campus, hostel, or transport. Contact details of the Anti-Ragging Committee and emergency 24/7 squads.',
    keyPoints: [
      'Ragging is a cognizable criminal offense punishable under UGC Regulations and IPC Sections with immediate expulsion and police FIR.',
      'Anonymous complaints can be dropped in dropboxes across all blocks or submitted online via CampusAI Support Ticket portal.',
      'IARE 24/7 Anti-Ragging Squad Hotline: +91 99858 21456 / +91 91772 34567.',
      'National Anti-Ragging Helpline (Toll-Free): 1800-180-5522 (helpline@antiragging.in).',
      'Daily surprise inspections conducted across hostel blocks and Dundigal transit bus stops.'
    ],
    fullText: `STATUTORY ANTI-RAGGING DIRECTIVE (AICTE & UGC MANDATE)

Ragging in any form—physical assault, psychological harassment, teasing, asking junior students to perform demeaning acts—is strictly banned.

Penalty:
Any student found guilty of ragging shall face immediate suspension, rustication from the institute, and criminal prosecution under Telangana Prohibition of Ragging Act.`,
    pdfUrl: 'https://iare.ac.in/anti-ragging-statute.pdf',
    uploadedBy: 'Proctorial Board',
    updatedAt: '2026-08-02T16:00:00Z',
    verified: true,
    tags: ['Anti-Ragging', 'Proctorial', 'Emergency', 'Helpline', 'UGC', 'Discipline']
  },
  {
    id: 'gdl-6',
    title: 'Wind Tunnel, Flight Simulator & Aerospace Lab Safety Guidelines',
    code: 'IARE-AERO-LAB-2026',
    category: 'Library & Labs',
    effectiveYear: '2025-2027',
    department: 'Department of Aeronautical Engineering',
    summary: 'Standard operating procedures and safety protocols for conducting experiments in the Low-speed Wind Tunnel, Supersonic Jet Test Rig, Flight Simulator, and Rocket Propulsion Lab.',
    keyPoints: [
      'Safety Gear: Closed-toe protective shoes, lab coats, and safety goggles are compulsory during aerodynamic test runs.',
      'Pre-run Check: Calibration of multi-tube manometer and load cells must be verified with the Lab Instructor before turning on the main blower drive.',
      'Flight Simulator: Slot booking required 24 hours in advance via Aeronautical Department portal; maximum 45 mins per session.',
      'Emergency Stop: Main red isolator switches located next to control console and exit bay in Bharadwaja Block Room 102.',
      'Data Export: Test readings can be downloaded directly onto university cloud drive via IARE intranet.'
    ],
    fullText: `AERONAUTICAL LAB SAFETY & OPERATING PROTOCOL

1. Authorized Access: Only students with enrolled course codes and verified RFID badges are permitted in the high-speed aerodynamics bay.
2. Emergency Protocol: In case of vibration warning or high thermal sensor alarm, engage the Emergency Stop immediately and notify the Lab In-charge.`,
    pdfUrl: 'https://iare.ac.in/aerospace-lab-safety.pdf',
    uploadedBy: 'Head of Aeronautical Engineering',
    updatedAt: '2026-08-07T12:00:00Z',
    verified: true,
    tags: ['Aeronautical', 'Wind Tunnel', 'Flight Simulator', 'Lab Safety', 'Bharadwaja']
  }
];

export const INITIAL_KNOWLEDGE_REQUESTS: KnowledgeRequest[] = [
  {
    id: 'kreq-1',
    studentName: 'Charan Mood',
    rollNo: '23951A0589',
    requestedType: 'timetable',
    topic: 'Autumn 2026 III B.Tech I Sem CSE (AI & ML) CIE-2 Midterm Detailed Timetable',
    department: 'Department of CSE (AI & ML) / CoE',
    notes: 'Please upload the exact date sheet and seating plan for Machine Learning & Deep Learning theory exams.',
    status: 'pending',
    requestedAt: '2026-08-11T14:30:00Z'
  },
  {
    id: 'kreq-2',
    studentName: 'Priya Sharma',
    rollNo: '23951A2142',
    requestedType: 'guideline',
    topic: 'Official Guidelines for NPTEL / MOOCs Credit Transfer for 8th Sem Electives',
    department: 'Dean of Academic Affairs',
    notes: 'Need the approved course matrix for Swayam/NPTEL 12-week certificates substitution.',
    status: 'uploaded',
    requestedAt: '2026-08-10T09:15:00Z',
    resolvedByDocId: 'gdl-1'
  },
  {
    id: 'kreq-3',
    studentName: 'Rohan Varma',
    rollNo: '23951A0460',
    requestedType: 'timetable',
    topic: 'Special Makeup Supplementary Exam Schedule for Autumn 2026',
    department: 'Examination Branch (CoE)',
    notes: 'When will the supply timetable for 2nd year subjects be announced on SAMVIDH?',
    status: 'pending',
    requestedAt: '2026-08-12T01:10:00Z'
  }
];

export const IARE_OFFICIAL_LINKS: IarePortalLink[] = [
  // 1. Core ERP & Portals
  {
    id: 'link-samvidh',
    title: 'SAMVIDH ERP Portal',
    url: 'https://samvidh.iare.ac.in',
    category: 'Core ERP & Portals',
    description: 'Real-time student attendance, Continuous Internal Evaluation (CIE) marks, fee payments, semester registration, and Semester End Examination (SEE) hall tickets.',
    iconName: 'GraduationCap',
    highlightBadge: 'Essential Daily Portal',
    popular: true,
  },
  {
    id: 'link-buildit',
    title: 'BuildIT Autonomous Coding Platform',
    url: 'https://buildit.iare.ac.in',
    category: 'Core ERP & Portals',
    description: 'Automated programming & problem solving in C, Python, Java, Data Structures, and PAT algorithmic marathon preparation.',
    iconName: 'Code',
    highlightBadge: 'Mandatory Coding',
    popular: true,
  },
  {
    id: 'link-akanksha',
    title: 'Akanksha Digital Courseware',
    url: 'https://akanksha.iare.ac.in',
    category: 'Core ERP & Portals',
    description: 'Complete digital course repository with lecture notes, question banks, video lectures, and syllabus books across all branches.',
    iconName: 'BookOpen',
    highlightBadge: 'Course Materials',
    popular: true,
  },
  {
    id: 'link-moodle',
    title: 'IARE Moodle LMS',
    url: 'https://moodle.iare.ac.in',
    category: 'Core ERP & Portals',
    description: 'E-learning system for online quizzes, weekly assignment submissions, lab manual downloads, and continuous learning modules.',
    iconName: 'Laptop',
    highlightBadge: 'E-Learning',
    popular: false,
  },
  {
    id: 'link-iare-main',
    title: 'IARE Official Institute Website',
    url: 'https://www.iare.ac.in',
    category: 'Core ERP & Portals',
    description: 'Official portal of Institute of Aeronautical Engineering with autonomous circulars, press releases, NAAC A++ disclosures, and event updates.',
    iconName: 'Globe',
    highlightBadge: 'Official Website',
    popular: true,
  },

  // 2. Examinations & Results
  {
    id: 'link-exam-results',
    title: 'Autonomous Exam Results & Grade Sheets',
    url: 'https://exams.iare.ac.in',
    category: 'Examinations & Results',
    description: 'Semester End Examination (SEE) results, grade cards, SGPA/CGPA calculations, and revaluation/recounting applications.',
    iconName: 'Award',
    highlightBadge: 'Autonomous Results',
    popular: true,
  },
  {
    id: 'link-exam-timetables',
    title: 'CIE & SEE Examination Timetables',
    url: 'https://www.iare.ac.in/?q=pages/examination-timetables',
    category: 'Examinations & Results',
    description: 'Official schedules for CIE Midterm-1, Midterm-2, Lab Practical evaluations, and Semester End Theory exams.',
    iconName: 'Calendar',
    highlightBadge: 'Live Timetables',
    popular: true,
  },
  {
    id: 'link-academic-regulations',
    title: 'Autonomous Academic Regulations (UG-20/22/24)',
    url: 'https://www.iare.ac.in/?q=pages/academic-regulations',
    category: 'Examinations & Results',
    description: 'B.Tech & M.Tech course syllabi, credit requirements, attendance condonation norms, Honors/Minors degrees, and grading scales.',
    iconName: 'FileText',
    highlightBadge: 'Academic Rules',
    popular: false,
  },
  {
    id: 'link-academic-calendars',
    title: 'Academic Calendars (2026-2027)',
    url: 'https://www.iare.ac.in/?q=pages/academic-calendars',
    category: 'Examinations & Results',
    description: 'Semester working schedules, instruction weeks, preparation holidays, midterm windows, and vacation dates.',
    iconName: 'Clock',
    highlightBadge: 'Calendar 2026-27',
    popular: false,
  },
  {
    id: 'link-fee-payments',
    title: 'Online Exam & College Fee Payment',
    url: 'https://www.iare.ac.in/?q=pages/online-fee-payment',
    category: 'Examinations & Results',
    description: 'Secure payment gateway for semester tuition fees, supplementary exam fees, condonation fines, and instant downloadable receipts.',
    iconName: 'CreditCard',
    highlightBadge: 'Fee Checkout',
    popular: false,
  },

  // 3. Placements & Careers (PAT Cell)
  {
    id: 'link-pat-portal',
    title: 'Placement and Training (PAT) Cell',
    url: 'https://pat.iare.ac.in',
    category: 'Placements & Careers',
    description: 'Official portal for campus recruitment drives, company registration, shortlists, test links, and corporate hiring updates.',
    iconName: 'Briefcase',
    highlightBadge: 'Campus Drives',
    popular: true,
  },
  {
    id: 'link-placement-stats',
    title: 'Placement Statistics & Dream Offers',
    url: 'https://www.iare.ac.in/?q=pages/placement-statistics',
    category: 'Placements & Careers',
    description: 'Track record of marquee recruiters (Amazon ₹45.5 LPA, Qualcomm, Collins Aerospace, TASL, TCS Digital) and branch-wise placement stats.',
    iconName: 'TrendingUp',
    highlightBadge: 'Recruiter Stats',
    popular: true,
  },
  {
    id: 'link-internships',
    title: 'Internships & Industry Connect',
    url: 'https://internships.iare.ac.in',
    category: 'Placements & Careers',
    description: 'Semester-long industry internships, summer research internships, and AICTE approved corporate training opportunities.',
    iconName: 'Compass',
    highlightBadge: 'Internship Cell',
    popular: false,
  },
  {
    id: 'link-higher-education',
    title: 'Higher Education & Competitive Exam Cell',
    url: 'https://www.iare.ac.in/?q=pages/higher-education-cell',
    category: 'Placements & Careers',
    description: 'Dedicated coaching, mock tests, and mentorship for GATE, GRE, TOEFL, IELTS, CAT, and overseas higher studies admissions.',
    iconName: 'Target',
    highlightBadge: 'GATE / GRE Prep',
    popular: false,
  },
  {
    id: 'link-alumni-network',
    title: 'IARE Global Alumni Network',
    url: 'https://alumni.iare.ac.in',
    category: 'Placements & Careers',
    description: 'Global alumni directory, mentorship initiatives, alumni talk series, and regional chapter reunions across US, Europe, and India.',
    iconName: 'Users',
    highlightBadge: 'Alumni Network',
    popular: false,
  },

  // 4. Admissions & Scholarships
  {
    id: 'link-admissions-procedure',
    title: 'IARE Admissions & Counseling Guide',
    url: 'https://admissions.iare.ac.in',
    category: 'Admissions & Scholarships',
    description: 'Complete admissions brochure, branch intake capacities, eligibility guidelines, and counseling seat allotment process.',
    iconName: 'Sparkles',
    highlightBadge: 'Admissions 2026',
    popular: true,
  },
  {
    id: 'link-management-quota',
    title: 'Category-B (Management / NRI Quota) Admissions',
    url: 'https://www.iare.ac.in/?q=pages/management-quota-admissions',
    category: 'Admissions & Scholarships',
    description: 'Online application forms for direct merit seats based on 10+2 PCM marks and JEE Main ranks.',
    iconName: 'FileCheck',
    highlightBadge: 'Category-B NRI',
    popular: false,
  },
  {
    id: 'link-tgeapcet-counseling',
    title: 'TG EAPCET (EAMCET) Official Counseling',
    url: 'https://eapcet.tsche.ac.in',
    category: 'Admissions & Scholarships',
    description: 'Government web counseling portal for Telangana B.Tech engineering admissions (IARE College Code: IARE).',
    iconName: 'ExternalLink',
    highlightBadge: 'Code: IARE',
    popular: true,
  },
  {
    id: 'link-fee-structure',
    title: 'Tuition Fee Structure & Policies',
    url: 'https://www.iare.ac.in/?q=pages/fee-structure',
    category: 'Admissions & Scholarships',
    description: 'Annual tuition fee details, payment schedules, caution deposit refund rules, and installment policies.',
    iconName: 'DollarSign',
    highlightBadge: 'Fee Details',
    popular: false,
  },
  {
    id: 'link-telangana-epass',
    title: 'Telangana ePASS Scholarship Portal',
    url: 'https://telanganaepass.cgg.gov.in',
    category: 'Admissions & Scholarships',
    description: 'Government portal for Post-Matric Scholarship (PMS), Reimbursement of Tuition Fee (RTF), and Maintenance Fee (MTF).',
    iconName: 'ShieldCheck',
    highlightBadge: 'Govt Scholarship',
    popular: true,
  },

  // 5. Digital Library & Research
  {
    id: 'link-digital-library',
    title: 'IARE Central Library & OPAC System',
    url: 'https://library.iare.ac.in',
    category: 'Digital Library & Research',
    description: 'Access 50,000+ print volumes, IEEE Xplore, DELNET, ScienceDirect, Springer, e-books, and automated book borrowing catalog.',
    iconName: 'Book',
    highlightBadge: 'Central Library',
    popular: true,
  },
  {
    id: 'link-aero-research',
    title: 'Aeronautical Labs & Flight Simulator Center',
    url: 'https://aero.iare.ac.in',
    category: 'Digital Library & Research',
    description: 'Subsonic & Supersonic wind tunnels, Cessna 172 flight simulator, aircraft structures hangar, and rocket propulsion research facility in Bharadwaja Block.',
    iconName: 'Compass',
    highlightBadge: 'Aero Labs',
    popular: true,
  },
  {
    id: 'link-incubation-ciic',
    title: 'Center for Innovation & Incubation (CIIC)',
    url: 'https://incubation.iare.ac.in',
    category: 'Digital Library & Research',
    description: 'On-campus startup incubator, seed funding grants, prototyping makerspace, and intellectual property / patent filing support.',
    iconName: 'Lightbulb',
    highlightBadge: 'Startup Incubator',
    popular: false,
  },
  {
    id: 'link-research-dev',
    title: 'Research & Development (R&D) Cell',
    url: 'https://research.iare.ac.in',
    category: 'Digital Library & Research',
    description: 'Sponsored research projects funded by DST, DRDO, AICTE, ISRO, and faculty journal publications repository.',
    iconName: 'Atom',
    highlightBadge: 'R&D Cell',
    popular: false,
  },
  {
    id: 'link-nptel-swayam',
    title: 'IARE NPTEL - SWAYAM Local Chapter',
    url: 'https://nptel.ac.in/localchapter/statistics/1041',
    category: 'Digital Library & Research',
    description: 'MOOC course certification portal, elective credit transfer matrices, and IIT faculty video lecture archives.',
    iconName: 'CheckCircle2',
    highlightBadge: 'NPTEL Chapter',
    popular: false,
  },

  // 6. Hostels, Bus & Campus Life
  {
    id: 'link-hostels-accommodation',
    title: 'IARE Hostels & Dining Facilities',
    url: 'https://hostels.iare.ac.in',
    category: 'Hostels, Bus & Campus Life',
    description: 'Bharadwaja Residency (Boys) & Kalpana Chawla Hall (Girls) at Dundigal, room booking, 1Gbps Wi-Fi, and weekly mess menus.',
    iconName: 'Home',
    highlightBadge: 'Hostels & Mess',
    popular: true,
  },
  {
    id: 'link-transport-fleet',
    title: 'College Bus Routes & Transport Services',
    url: 'https://transport.iare.ac.in',
    category: 'Hostels, Bus & Campus Life',
    description: '55+ GPS-enabled college bus routes covering Kukatpally, Secunderabad, Miyapur, KPHB, ECIL, Mehdipatnam, and LB Nagar.',
    iconName: 'Bus',
    highlightBadge: '55+ Bus Routes',
    popular: true,
  },
  {
    id: 'link-campus-amenities',
    title: 'Campus Amenities, Cafeteria & Sports',
    url: 'https://www.iare.ac.in/?q=pages/campus-amenities',
    category: 'Hostels, Bus & Campus Life',
    description: 'Modern gymnasium, indoor badminton courts, cricket ground, health center with 24/7 ambulance, and cafeteria menus.',
    iconName: 'Activity',
    highlightBadge: 'Campus Life',
    popular: false,
  },
  {
    id: 'link-student-clubs',
    title: 'Student Technical & Cultural Clubs (NSS)',
    url: 'https://www.iare.ac.in/?q=pages/student-clubs',
    category: 'Hostels, Bus & Campus Life',
    description: 'Aero Club, Robotics Society, CodeChef Chapter, Photography Guild, Literary Club, and NSS community outreach.',
    iconName: 'Users2',
    highlightBadge: 'Campus Clubs',
    popular: false,
  },

  // 7. Student Support & Governance
  {
    id: 'link-grievance-redressal',
    title: 'Online Student Grievance Redressal Portal',
    url: 'https://grievance.iare.ac.in',
    category: 'Student Support & Governance',
    description: 'Confidential online portal for lodging, tracking, and resolving academic, administrative, and infrastructural complaints.',
    iconName: 'ShieldAlert',
    highlightBadge: 'Grievance Portal',
    popular: true,
  },
  {
    id: 'link-anti-ragging',
    title: 'Anti-Ragging Squad & Emergency Helpline',
    url: 'https://www.iare.ac.in/?q=pages/anti-ragging',
    category: 'Student Support & Governance',
    description: 'Strict zero-tolerance policy, squad contact directory, and National Anti-Ragging Toll-Free Helpline: 1800-180-5522.',
    iconName: 'AlertTriangle',
    highlightBadge: 'Toll-Free 1800',
    popular: true,
  },
  {
    id: 'link-icc-cell',
    title: 'Internal Complaints Committee (ICC)',
    url: 'https://www.iare.ac.in/?q=pages/icc-cell',
    category: 'Student Support & Governance',
    description: 'Prevention of sexual harassment and women safety cell ensuring an empowering and safe campus environment.',
    iconName: 'HeartHandshake',
    highlightBadge: 'Women Safety',
    popular: false,
  },
  {
    id: 'link-faculty-directory',
    title: 'Faculty & Department Directory',
    url: 'https://www.iare.ac.in/?q=pages/faculty-directory',
    category: 'Student Support & Governance',
    description: 'Direct contact info, room cabins, and official email IDs of HODs and faculty across APJ Kalam, Bharadwaja, and Radhakrishnan blocks.',
    iconName: 'PhoneCall',
    highlightBadge: 'Staff Directory',
    popular: true,
  },
  {
    id: 'link-nirf-accreditation',
    title: 'Mandatory Disclosures, NAAC & NIRF',
    url: 'https://www.iare.ac.in/?q=pages/nirf',
    category: 'Student Support & Governance',
    description: 'Autonomous approvals, NAAC A++ accreditation certificate, NBA Tier-1 reports, and NIRF engineering rankings disclosure.',
    iconName: 'Award',
    highlightBadge: 'NAAC A++ & NBA',
    popular: false,
  },
];

// Predefined Demo Student Profiles (SAMVIDH ERP Accounts)
export const INITIAL_STUDENT_ACCOUNTS: Record<string, { student: StudentAuthData; passwordHash: string }> = {
  '22951A0501': {
    passwordHash: 'samvidh@2026',
    student: {
      rollNo: '22951A0501',
      name: 'Rahul Sharma',
      department: 'Computer Science and Engineering (CSE)',
      semester: 6,
      section: 'CSE-A',
      cgpa: 8.82,
      attendancePct: 88.5,
      mentorName: 'Dr. G. Ramu (Professor, CSE)',
      mentorPhone: '+91 98480 44551',
      mentorEmail: 'g.ramu@iare.ac.in',
      hosteler: false,
      busRoute: 'Route 14: Kukatpally / JNTU to IARE',
      feeStatus: 'Paid',
      feeDueAmount: '₹0 (Paid in Full)',
      examEligibility: 'Eligible',
      buildItScore: 940,
      buildItRank: 12,
      cieMarksSummary: [
        { subject: 'Compiler Design', code: 'AIT006', cie1: 28, cie2: 29, assignment: 10, totalCie: 38.5, maxCie: 40, attendance: 91.0 },
        { subject: 'Computer Networks', code: 'ACS008', cie1: 27, cie2: 28, assignment: 10, totalCie: 37.5, maxCie: 40, attendance: 88.0 },
        { subject: 'Machine Learning', code: 'AIT007', cie1: 29, cie2: 30, assignment: 10, totalCie: 39.5, maxCie: 40, attendance: 92.5 },
        { subject: 'Cloud Computing & DevOps', code: 'ACS009', cie1: 26, cie2: 27, assignment: 9, totalCie: 35.5, maxCie: 40, attendance: 82.5 },
      ]
    }
  },
  '23951A6604': {
    passwordHash: 'iare@aiml23',
    student: {
      rollNo: '23951A6604',
      name: 'Pooja Reddy',
      department: 'CSE (Artificial Intelligence & Machine Learning)',
      semester: 4,
      section: 'AIML-A',
      cgpa: 9.15,
      attendancePct: 92.4,
      mentorName: 'Dr. Ch. Suresh (Assoc. Prof, AIML)',
      mentorPhone: '+91 98480 33221',
      mentorEmail: 'ch.suresh@iare.ac.in',
      hosteler: true,
      hostelRoom: 'Kalpana Chawla Hall - Room 304-B',
      feeStatus: 'Paid',
      feeDueAmount: '₹0 (Paid in Full)',
      examEligibility: 'Eligible',
      buildItScore: 980,
      buildItRank: 3,
      cieMarksSummary: [
        { subject: 'Design & Analysis of Algorithms', code: 'ACS005', cie1: 30, cie2: 29, assignment: 10, totalCie: 39.5, maxCie: 40, attendance: 94.0 },
        { subject: 'Artificial Intelligence Foundations', code: 'AIM002', cie1: 29, cie2: 30, assignment: 10, totalCie: 39.5, maxCie: 40, attendance: 96.0 },
        { subject: 'Database Management Systems', code: 'ACS004', cie1: 28, cie2: 29, assignment: 10, totalCie: 38.5, maxCie: 40, attendance: 90.0 },
        { subject: 'Discrete Mathematics', code: 'AHS009', cie1: 27, cie2: 28, assignment: 10, totalCie: 37.5, maxCie: 40, attendance: 89.5 },
      ]
    }
  },
  '21951A0412': {
    passwordHash: 'vikram@2021',
    student: {
      rollNo: '21951A0412',
      name: 'Vikram Sai',
      department: 'Electronics and Communication Engineering (ECE)',
      semester: 8,
      section: 'ECE-B',
      cgpa: 7.95,
      attendancePct: 73.8, // Needs condonation!
      mentorName: 'Dr. V. Sitaram Prasad (Professor, ECE)',
      mentorPhone: '+91 98480 66772',
      mentorEmail: 'v.sitaram@iare.ac.in',
      hosteler: false,
      busRoute: 'Route 22: Secunderabad / Paradise to IARE',
      feeStatus: 'Partial Due',
      feeDueAmount: '₹12,500 (Semester Exam & Condonation Fee)',
      examEligibility: 'Condonation Required',
      buildItScore: 820,
      buildItRank: 48,
      cieMarksSummary: [
        { subject: 'VLSI Design & Embedded Systems', code: 'AEC012', cie1: 25, cie2: 26, assignment: 9, totalCie: 34.5, maxCie: 40, attendance: 72.0 },
        { subject: 'Digital Signal Processing', code: 'AEC010', cie1: 26, cie2: 27, assignment: 9, totalCie: 35.5, maxCie: 40, attendance: 74.5 },
        { subject: 'Satellite Communications', code: 'AEC014', cie1: 24, cie2: 25, assignment: 8, totalCie: 32.5, maxCie: 40, attendance: 75.0 },
      ]
    }
  },
  '24951A2105': {
    passwordHash: 'aero@2024',
    student: {
      rollNo: '24951A2105',
      name: 'Sneha Patel',
      department: 'Aeronautical Engineering (Aero)',
      semester: 2,
      section: 'Aero-A',
      cgpa: 8.40,
      attendancePct: 86.0,
      mentorName: 'Prof. Y. Somasekhara Rao (Assoc. Prof, Aero)',
      mentorPhone: '+91 98480 88991',
      mentorEmail: 'y.somasekhar@iare.ac.in',
      hosteler: true,
      hostelRoom: 'Kalpana Chawla Hall - Room 108-A',
      feeStatus: 'Paid',
      feeDueAmount: '₹0 (Paid in Full)',
      examEligibility: 'Eligible',
      buildItScore: 790,
      buildItRank: 65,
      cieMarksSummary: [
        { subject: 'Introduction to Aerospace Engineering', code: 'AAE001', cie1: 28, cie2: 29, assignment: 10, totalCie: 38.5, maxCie: 40, attendance: 88.0 },
        { subject: 'Engineering Mechanics', code: 'AME001', cie1: 26, cie2: 27, assignment: 9, totalCie: 35.5, maxCie: 40, attendance: 84.0 },
        { subject: 'Engineering Physics & Flight Dynamics', code: 'AHS002', cie1: 27, cie2: 28, assignment: 10, totalCie: 37.5, maxCie: 40, attendance: 86.0 },
      ]
    }
  }
};

// Dynamic helper to resolve or synthesize a realistic IARE student profile for any roll number
export function resolveStudentProfile(rollNo: string, rawPassword?: string): StudentAuthData {
  const cleanRoll = rollNo.trim().toUpperCase();
  if (INITIAL_STUDENT_ACCOUNTS[cleanRoll]) {
    return INITIAL_STUDENT_ACCOUNTS[cleanRoll].student;
  }

  // Synthesize department based on IARE branch codes:
  // 01: Civil, 02: EEE, 03: Mech, 04: ECE, 05: CSE, 12: IT, 21: Aero, 66: AIML, 67: Data Science, 62: Cyber Security
  let dept = 'Computer Science and Engineering (CSE)';
  let deptShort = 'CSE';
  let subjects = [
    { subject: 'Data Structures & Algorithms', code: 'ACS002', cie1: 27, cie2: 28, assignment: 10, totalCie: 37.5, maxCie: 40, attendance: 85.0 },
    { subject: 'Operating Systems Principles', code: 'ACS003', cie1: 26, cie2: 27, assignment: 9, totalCie: 35.5, maxCie: 40, attendance: 82.0 },
    { subject: 'Database Management Systems', code: 'ACS004', cie1: 28, cie2: 29, assignment: 10, totalCie: 38.5, maxCie: 40, attendance: 88.0 },
  ];

  if (cleanRoll.includes('A21') || cleanRoll.includes('21')) {
    dept = 'Aeronautical Engineering (Aero)';
    deptShort = 'Aero';
    subjects = [
      { subject: 'Aerodynamics-I', code: 'AAE003', cie1: 27, cie2: 28, assignment: 10, totalCie: 37.5, maxCie: 40, attendance: 86.0 },
      { subject: 'Aircraft Propulsion', code: 'AAE004', cie1: 26, cie2: 27, assignment: 9, totalCie: 35.5, maxCie: 40, attendance: 84.0 },
      { subject: 'Flight Mechanics', code: 'AAE005', cie1: 28, cie2: 29, assignment: 10, totalCie: 38.5, maxCie: 40, attendance: 87.0 },
    ];
  } else if (cleanRoll.includes('A66') || cleanRoll.includes('66')) {
    dept = 'CSE (Artificial Intelligence & Machine Learning)';
    deptShort = 'AIML';
  } else if (cleanRoll.includes('A04') || cleanRoll.includes('04')) {
    dept = 'Electronics and Communication Engineering (ECE)';
    deptShort = 'ECE';
  } else if (cleanRoll.includes('A12') || cleanRoll.includes('12')) {
    dept = 'Information Technology (IT)';
    deptShort = 'IT';
  }

  // Derive semester from year (e.g. 22 => 6th sem, 23 => 4th sem, 24 => 2nd sem, 25 => 1st sem)
  const yr = parseInt(cleanRoll.slice(0, 2), 10);
  let sem = 6;
  if (!isNaN(yr)) {
    if (yr === 22) sem = 6;
    else if (yr === 23) sem = 4;
    else if (yr === 24) sem = 2;
    else if (yr === 25) sem = 1;
    else if (yr === 21) sem = 8;
  }

  return {
    rollNo: cleanRoll,
    name: `Student (${cleanRoll})`,
    department: dept,
    semester: sem,
    section: `${deptShort}-A`,
    cgpa: 8.50,
    attendancePct: 84.2,
    mentorName: 'Dr. M. Laxman Rao (Faculty Advisor)',
    mentorPhone: '+91 98480 11223',
    mentorEmail: 'm.laxman@iare.ac.in',
    hosteler: false,
    busRoute: 'Route 08: Miyapur / Kukatpally to IARE',
    feeStatus: 'Paid',
    feeDueAmount: '₹0 (Cleared)',
    examEligibility: 'Eligible',
    buildItScore: 860,
    buildItRank: 28,
    cieMarksSummary: subjects
  };
}

// Predefined Demo Parents
export const INITIAL_PARENT_ACCOUNTS: ParentAuthData[] = [
  {
    parentName: 'Suresh Sharma',
    loginMethod: 'google',
    email: 'suresh.sharma.parent@gmail.com',
    phoneNumber: '+91 98480 22334',
    wardRollNo: '22951A0501',
    wardName: 'Rahul Sharma',
    wardDepartment: 'Computer Science and Engineering (CSE)',
    wardSemester: 6,
    wardAttendancePct: 88.5,
    wardCgpa: 8.82,
    wardFeeDue: '₹0 (All dues cleared)',
    wardMentorName: 'Dr. G. Ramu (Professor, CSE)',
    wardMentorPhone: '+91 98480 44551',
    wardMentorEmail: 'g.ramu@iare.ac.in',
    wardBusRoute: 'Route 14: Kukatpally to IARE (Boarded at 7:55 AM today)',
    recentAlerts: [
      'CIE Midterm-1 marks published on SAMVIDH ERP.',
      'College bus boarded at 07:55 AM (GPS live location active).',
      'No pending tuition or exam fee dues.'
    ]
  },
  {
    parentName: 'Venkat Reddy',
    loginMethod: 'phone',
    phoneNumber: '+91 98765 43210',
    email: 'venkat.reddy.parent@gmail.com',
    wardRollNo: '23951A6604',
    wardName: 'Pooja Reddy',
    wardDepartment: 'CSE (AIML)',
    wardSemester: 4,
    wardAttendancePct: 92.4,
    wardCgpa: 9.15,
    wardFeeDue: '₹0 (Full scholarship approved under TG ePASS)',
    wardMentorName: 'Dr. Ch. Suresh (Assoc. Prof, AIML)',
    wardMentorPhone: '+91 98480 33221',
    wardMentorEmail: 'ch.suresh@iare.ac.in',
    wardHostelBlock: 'Kalpana Chawla Hall - Room 304-B (Curfew check-in verified 9:15 PM)',
    recentAlerts: [
      'Ranked #3 on BuildIT Autonomous Coding Leaderboard.',
      'Hostel attendance verified by Kalpana Chawla Warden.',
      'Eligible for Summer Research Internship in CIIC.'
    ]
  }
];

// Predefined Demo Admin Profiles
export const INITIAL_ADMIN_ACCOUNTS: Record<string, { admin: AdminAuthData; passkeyHash: string; totpCode: string }> = {
  'IARE-ADM-COE': {
    passkeyHash: 'IARE@COE2026',
    totpCode: '123456',
    admin: {
      adminId: 'IARE-ADM-COE',
      name: 'Prof. K. Ramesh',
      designation: 'Controller of Examinations (COE)',
      department: 'Examination Control Branch',
      accessLevel: 'exam_controller',
      twoFactorVerified: true,
      lastLoginTime: '2026-08-12T02:45:00Z',
      sessionToken: 'IARE-SESSION-COE-99481',
      ipAddress: '10.14.20.101 (IARE Secure Campus Intranet)',
      permissions: [
        'PUBLISH_EXAM_TIMETABLE',
        'OVERRIDE_CONDONATION',
        'GENERATE_SEE_HALL_TICKETS',
        'AUDIT_STUDENT_ATTENDANCE',
        'UPLOAD_CAMPUS_CIRCULARS'
      ]
    }
  },
  'IARE-ADM-SUPER': {
    passkeyHash: 'IARE@ADMIN2026',
    totpCode: '123456',
    admin: {
      adminId: 'IARE-ADM-SUPER',
      name: 'Dr. V. Murali Krishna',
      designation: 'Dean of Academic Affairs & Chief Administrator',
      department: 'Principal & Deans Office',
      accessLevel: 'super_admin',
      twoFactorVerified: true,
      lastLoginTime: '2026-08-12T02:50:00Z',
      sessionToken: 'IARE-SESSION-SUPER-88124',
      ipAddress: '10.14.10.1 (IARE Admin Tower Block APJ)',
      permissions: [
        'ALL_PERMISSIONS',
        'MANAGE_KNOWLEDGE_BASE',
        'RESOLVE_KNOWLEDGE_REQUESTS',
        'AUDIT_AI_ANALYTICS',
        'BROADCAST_EMERGENCY_ALERTS',
        'EXPORT_AUDIT_LOGS'
      ]
    }
  },
  'IARE-ADM-PAT': {
    passkeyHash: 'IARE@PAT2026',
    totpCode: '123456',
    admin: {
      adminId: 'IARE-ADM-PAT',
      name: 'Dr. S. Anupama',
      designation: 'Director of Placement and Training (PAT)',
      department: 'Placement & Industry Relations Cell',
      accessLevel: 'placement_officer',
      twoFactorVerified: true,
      lastLoginTime: '2026-08-12T02:30:00Z',
      sessionToken: 'IARE-SESSION-PAT-77215',
      ipAddress: '10.14.30.55 (PAT Center Block Bharadwaja)',
      permissions: [
        'MANAGE_PLACEMENT_DRIVES',
        'EXPORT_SHORTLIST_DATA',
        'SCHEDULE_INTERVIEWS',
        'PUBLISH_RECRUITMENT_CIRCULARS'
      ]
    }
  }
};

// Condonation Override Records Managed by Admin / Exam Branch
export const INITIAL_CONDONATIONS: CondonationRecord[] = [
  {
    id: 'cond-1',
    rollNo: '21951A0412',
    studentName: 'Vikram Sai',
    department: 'ECE',
    semester: 8,
    attendancePct: 73.8,
    actualAttendance: 73.8,
    category: 'medical',
    medicalCertSubmitted: true,
    medicalCertificateNo: 'MED-HYD-2026-9921 (Medicover Hospital)',
    reason: 'Hospitalized for Viral Dengue Fever (12 days) with verified medical certificate.',
    fineAmount: 1500,
    finePaid: true,
    status: 'pending',
  },
  {
    id: 'cond-2',
    rollNo: '22951A0588',
    studentName: 'Akhil K',
    department: 'CSE',
    semester: 6,
    attendancePct: 69.5,
    actualAttendance: 69.5,
    category: 'national_event',
    medicalCertSubmitted: true,
    medicalCertificateNo: 'AICTE-SIH-2026-FINALIST-CERT',
    reason: 'Represented IARE in AICTE Smart India Hackathon Nationals (New Delhi).',
    fineAmount: 1500,
    finePaid: true,
    status: 'approved',
    approvedBy: 'Prof. K. Ramesh (COE)',
    officialMemoNo: 'IARE/COE/COND/2026/084',
    memoNumber: 'IARE/COE/COND/2026/084',
    approvedAt: '2026-08-11T14:30:00Z'
  },
  {
    id: 'cond-3',
    rollNo: '23951A6720',
    studentName: 'Divya S',
    department: 'Data Science',
    semester: 4,
    attendancePct: 62.0,
    actualAttendance: 62.0,
    category: 'extenuating',
    medicalCertSubmitted: false,
    medicalCertificateNo: 'N/A - No Documents',
    reason: 'Chronic absenteeism without medical documentation (Below 65% statutory limit).',
    fineAmount: 0,
    finePaid: false,
    status: 'rejected',
    approvedBy: 'Prof. K. Ramesh (COE)',
    officialMemoNo: 'IARE/COE/DET/2026/012',
    memoNumber: 'IARE/COE/DET/2026/012',
    approvedAt: '2026-08-10T11:00:00Z'
  }
];

// Emergency / Administrative Campus Broadcasts
export const INITIAL_BROADCASTS: EmergencyBroadcast[] = [
  {
    id: 'bc-1',
    title: 'Autonomous Exam Hall Tickets Live on SAMVIDH',
    message: 'SEE Hall Tickets for B.Tech Autumn 2026 are released. Students with 75%+ attendance can download immediately from SAMVIDH portal.',
    urgency: 'important',
    priority: 'high',
    targetAudience: 'students',
    sender: 'Controller of Examinations (COE)',
    sentBy: 'Prof. K. Ramesh (COE)',
    timestamp: '2026-08-12T01:00:00Z',
    active: true,
    smsDeliveredCount: 4280
  },
  {
    id: 'bc-2',
    title: 'Parent-Teacher-Mentor Consultation Day',
    message: 'Parent Consultation & Progress Review scheduled on 28th August 2026 at APJ Kalam Auditorium & Online via Google Meet.',
    urgency: 'info',
    priority: 'normal',
    targetAudience: 'parents',
    sender: 'Dean of Academic Affairs',
    sentBy: 'Dr. V. Murali Krishna (Dean)',
    timestamp: '2026-08-11T10:00:00Z',
    active: true,
    smsDeliveredCount: 3950
  }
];

// Master Faculty Directory with Photos and Details
export const FACULTY_DIRECTORY: FacultyMember[] = [
  {
    id: 'FAC-101',
    employeeId: 'EMP101',
    name: 'Dr. B. Padmaja',
    designation: 'Professor & Head of Department (HOD)',
    department: 'Department of Computer Science & Engineering',
    departmentCode: 'CSE',
    qualification: 'Ph.D. (CSE, Osmania University), M.Tech (JNTUH)',
    experience: '20+ Years Academic & Research Experience',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
    email: 'b.padmaja@iare.ac.in',
    phone: '+91 98490 23411',
    extension: 'Ext 301',
    cabin: 'APJ Abdul Kalam Block, Room Kalam-301 (3rd Floor)',
    officeHours: 'Monday - Friday: 10:00 AM - 04:30 PM',
    subjectsHandled: ['Design & Analysis of Algorithms', 'Artificial Intelligence', 'Data Structures in C++'],
    researchInterests: ['Machine Learning', 'Medical Image Analytics', 'Deep Neural Networks'],
    publicationsCount: 52,
    citationsCount: 840,
    scopusHIndex: 16,
    rating: 4.9,
    joiningYear: 2008,
    bio: 'Dr. B. Padmaja leads the Department of Computer Science & Engineering at IARE. She has published 50+ Scopus indexed research papers and holds 4 granted Indian patents in AI-driven Medical Diagnostics.',
    googleScholarUrl: 'https://scholar.google.com',
    samvidhId: 'IARE-FAC-001'
  },
  {
    id: 'FAC-102',
    employeeId: 'EMP102',
    name: 'Dr. C. H. Raghu Vamshi',
    designation: 'Professor & Head of Department (HOD)',
    department: 'Department of Aeronautical Engineering',
    departmentCode: 'AE',
    qualification: 'Ph.D. (Aerospace, IISc Bangalore), M.Tech (IIT Madras)',
    experience: '18+ Years Aerospace Industry & Academia',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80',
    email: 'raghuvamshi@iare.ac.in',
    phone: '+91 98490 12345',
    extension: 'Ext 201',
    cabin: 'Bharadwaja Block (Aero Pavilion), Room Aero-104 (Ground Floor)',
    officeHours: 'Monday - Friday: 09:30 AM - 04:30 PM',
    subjectsHandled: ['Subsonic & Supersonic Aerodynamics', 'Flight Dynamics & Control', 'Rocket Propulsion Systems'],
    researchInterests: ['Hypersonic Shockwave Aerodynamics', 'CFD Simulation', 'UAV Autonomous Flight'],
    publicationsCount: 45,
    citationsCount: 720,
    scopusHIndex: 15,
    rating: 4.9,
    joiningYear: 2011,
    bio: 'Head of Aeronautical Engineering overseeing Subsonic Wind Tunnels and Cessna Flight Simulator. Principal Investigator for DRDO & ISRO sponsored aerospace research projects.',
    googleScholarUrl: 'https://scholar.google.com',
    samvidhId: 'IARE-FAC-002'
  },
  {
    id: 'FAC-103',
    employeeId: 'EMP103',
    name: 'Dr. M. Sridevi',
    designation: 'Professor & Head of Department (HOD)',
    department: 'Department of Electronics & Communication Engineering',
    departmentCode: 'ECE',
    qualification: 'Ph.D. (VLSI & Microelectronics, JNTUH), M.E. (BITS Pilani)',
    experience: '19+ Years VLSI & Embedded Systems Research',
    photo: 'https://images.unsplash.com/photo-1580894732413-a9237021703f?w=400&auto=format&fit=crop&q=80',
    email: 'm.sridevi@iare.ac.in',
    phone: '+91 98490 56789',
    extension: 'Ext 401',
    cabin: 'Sarvepalli Radhakrishnan Block, Room SR-202 (2nd Floor)',
    officeHours: 'Monday - Friday: 10:00 AM - 04:30 PM',
    subjectsHandled: ['VLSI Design Systems', 'Embedded Systems & RTOS', 'Digital Signal Processing'],
    researchInterests: ['Low Power VLSI Systems', 'IoT Sensor Networks', 'FPGA Architecture'],
    publicationsCount: 38,
    citationsCount: 590,
    scopusHIndex: 13,
    rating: 4.8,
    joiningYear: 2012,
    bio: 'Expert in VLSI IC Layout and Embedded System Design. Key advisor for Cadence and Xilinx Industry Collaborative Labs at IARE.',
    samvidhId: 'IARE-FAC-003'
  },
  {
    id: 'FAC-104',
    employeeId: 'EMP104',
    name: 'Dr. K. Ramesh',
    designation: 'Controller of Examinations (COE) & Senior Professor',
    department: 'Examination Branch & Mechanical Engineering',
    departmentCode: 'COE',
    qualification: 'Ph.D. (Thermal & Finite Element Analysis, IIT Hyderabad)',
    experience: '22+ Years Academic Governance & Exam Controller',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    email: 'coe@iare.ac.in',
    phone: '+91 98490 99887',
    extension: 'Ext 102',
    cabin: 'Sarvepalli Radhakrishnan Block, COE Secret Chamber (1st Floor)',
    officeHours: 'Monday - Saturday: 09:00 AM - 05:00 PM',
    subjectsHandled: ['Thermodynamics', 'Finite Element Methods', 'Heat Transfer Analysis'],
    researchInterests: ['Academic Exam Governance Systems', 'Thermal Barrier Coatings', 'CFD'],
    publicationsCount: 60,
    citationsCount: 1100,
    scopusHIndex: 18,
    rating: 4.9,
    joiningYear: 2006,
    bio: 'Controller of Examinations managing SAMVIDH Autonomous Result Evaluation, SEE Hall Ticket issuance, and Revaluation systems for 6,000+ IARE students.',
    samvidhId: 'IARE-FAC-004'
  },
  {
    id: 'FAC-105',
    employeeId: 'EMP105',
    name: 'Dr. V. Murali Krishna',
    designation: 'Dean of Academic Affairs & Professor',
    department: 'Academic Administration & Mechanical Engineering',
    departmentCode: 'ME',
    qualification: 'Ph.D. (Robotics & Automation, NIT Warangal)',
    experience: '24+ Years Academic Leadership',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    email: 'dean-academics@iare.ac.in',
    phone: '+91 98490 33445',
    extension: 'Ext 101',
    cabin: 'Sarvepalli Radhakrishnan Block, Dean Suite (1st Floor)',
    officeHours: 'Monday - Friday: 09:30 AM - 05:00 PM',
    subjectsHandled: ['Industrial Robotics', 'Mechatronics & Automation', 'CAD/CAM Systems'],
    researchInterests: ['Autonomous Mobile Robots', 'Smart Manufacturing Industry 4.0'],
    publicationsCount: 68,
    citationsCount: 1350,
    scopusHIndex: 20,
    rating: 4.9,
    joiningYear: 2005,
    bio: 'Dean of Academic Affairs overseeing curriculum framing under UG-24 Choice Based Credit System (CBCS), attendance condonation reviews, and AICTE accreditation.',
    samvidhId: 'IARE-FAC-005'
  },
  {
    id: 'FAC-106',
    employeeId: 'EMP106',
    name: 'Dr. I. Surya Prabha',
    designation: 'Professor & Head of Department (HOD)',
    department: 'Department of Information Technology',
    departmentCode: 'IT',
    qualification: 'Ph.D. (Cloud Computing & Cyber Security, JNTUH)',
    experience: '17+ Years IT & Cloud Architecture',
    photo: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&auto=format&fit=crop&q=80',
    email: 'i.suryaprabha@iare.ac.in',
    phone: '+91 98490 88776',
    extension: 'Ext 305',
    cabin: 'APJ Abdul Kalam Block, Room Kalam-205 (2nd Floor)',
    officeHours: 'Monday - Friday: 10:00 AM - 04:30 PM',
    subjectsHandled: ['Cloud Computing & AWS Architecture', 'Cyber Security & Cryptography', 'Computer Networks'],
    researchInterests: ['Federated Learning Security', 'Cloud Resource Allocation', 'Zero Trust Networks'],
    publicationsCount: 35,
    citationsCount: 480,
    scopusHIndex: 12,
    rating: 4.8,
    joiningYear: 2014,
    bio: 'Head of Information Technology leading AWS Cloud Academy and Cyber Security Research Lab at IARE.',
    samvidhId: 'IARE-FAC-006'
  },
  {
    id: 'FAC-107',
    employeeId: 'EMP107',
    name: 'Prof. L. V. Narasimha Prasad',
    designation: 'Director of Placement & Training (PAT) Cell',
    department: 'Center for Career Acceleration (PAT Cell)',
    departmentCode: 'PAT',
    qualification: 'M.Tech (CSE, IIT Kharagpur), B.Tech',
    experience: '21+ Years Corporate Placement Relations',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    email: 'pat@iare.ac.in',
    phone: '+91 98490 44556',
    extension: 'Ext 105',
    cabin: 'Sarvepalli Radhakrishnan Block, PAT Executive Suite (1st Floor)',
    officeHours: 'Monday - Saturday: 09:00 AM - 05:30 PM',
    subjectsHandled: ['Corporate Placement Skills', 'Advanced BuildIT Coding Tracks', 'Interview Dynamics'],
    researchInterests: ['Industry Readiness Frameworks', 'Automated Code Evaluation Metrics'],
    publicationsCount: 18,
    citationsCount: 210,
    scopusHIndex: 8,
    rating: 5.0,
    joiningYear: 2007,
    bio: 'Placement Director driving annual recruitment drives with Amazon, Qualcomm, Collins Aerospace, TASL, and TCS for 1,200+ IARE students.',
    samvidhId: 'IARE-FAC-007'
  },
  {
    id: 'FAC-108',
    employeeId: 'EMP108',
    name: 'Dr. P. Sridhar',
    designation: 'Professor & Head of Department (HOD)',
    department: 'Department of Electrical & Electronics Engineering',
    departmentCode: 'EEE',
    qualification: 'Ph.D. (Power Electronics & Electric Vehicles, Osmania University)',
    experience: '18+ Years EV & Power Systems',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80',
    email: 'p.sridhar@iare.ac.in',
    phone: '+91 98490 66778',
    extension: 'Ext 601',
    cabin: 'Sir Visvesvaraya Block, Room SV-201 (2nd Floor)',
    officeHours: 'Monday - Friday: 10:00 AM - 04:30 PM',
    subjectsHandled: ['Power Systems Analysis', 'Electric Vehicle Powertrains', 'Control Systems Engineering'],
    researchInterests: ['Smart Grid Microgrids', 'Li-Ion Battery Management Systems', 'Renewable Integration'],
    publicationsCount: 42,
    citationsCount: 680,
    scopusHIndex: 14,
    rating: 4.8,
    joiningYear: 2011,
    bio: 'Head of EEE leading the EV Powertrain & Solar Energy Innovation Center in Sir Visvesvaraya Block.',
    samvidhId: 'IARE-FAC-008'
  },
  {
    id: 'FAC-109',
    employeeId: 'EMP109',
    name: 'Dr. J. S. R. Prasad',
    designation: 'Professor & Head of Department (HOD)',
    department: 'Department of Civil Engineering',
    departmentCode: 'CE',
    qualification: 'Ph.D. (Structural Dynamics, JNTUH)',
    experience: '20+ Years Structural Engineering',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80',
    email: 'jsr.prasad@iare.ac.in',
    phone: '+91 98490 77889',
    extension: 'Ext 701',
    cabin: 'Sir Visvesvaraya Block, Room SV-301 (3rd Floor)',
    officeHours: 'Monday - Friday: 10:00 AM - 04:30 PM',
    subjectsHandled: ['Structural Analysis-II', 'Earthquake Resistant Design', 'Concrete Technology'],
    researchInterests: ['Seismic Base Isolation', 'Sustainable High-Performance Concrete'],
    publicationsCount: 36,
    citationsCount: 510,
    scopusHIndex: 12,
    rating: 4.7,
    joiningYear: 2010,
    bio: 'Head of Civil Engineering with expertise in earthquake resistant infrastructure and concrete material testing.',
    samvidhId: 'IARE-FAC-009'
  },
  {
    id: 'FAC-110',
    employeeId: 'EMP110',
    name: 'Dr. E. Sunitha',
    designation: 'Professor & Head of Department (HOD)',
    department: 'Department of Management Studies (MBA)',
    departmentCode: 'MBA',
    qualification: 'Ph.D. (Financial Analytics, University of Hyderabad), MBA',
    experience: '16+ Years Financial Analytics & Strategy',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80',
    email: 'e.sunitha@iare.ac.in',
    phone: '+91 98490 11223',
    extension: 'Ext 801',
    cabin: 'Kautilya Block, Room Kautilya-402 (4th Floor)',
    officeHours: 'Monday - Friday: 10:00 AM - 04:30 PM',
    subjectsHandled: ['Financial Management & FinTech', 'Business Analytics in R/Python', 'Corporate Strategy'],
    researchInterests: ['Algorithmic Trading Models', 'Stock Market Volatility Analytics'],
    publicationsCount: 29,
    citationsCount: 340,
    scopusHIndex: 10,
    rating: 4.8,
    joiningYear: 2013,
    bio: 'Head of MBA program steering fintech and business analytics specializations in Kautilya Block.',
    samvidhId: 'IARE-FAC-010'
  },
  {
    id: 'FAC-111',
    employeeId: 'EMP111',
    name: 'Dr. G. Ramu',
    designation: 'Professor & AI Research Head',
    department: 'CSE (Artificial Intelligence & Machine Learning)',
    departmentCode: 'CSE-AIML',
    qualification: 'Ph.D. (Computer Vision & Deep Learning, IIT Kharagpur)',
    experience: '15+ Years AI & Computer Vision Research',
    photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80',
    email: 'g.ramu@iare.ac.in',
    phone: '+91 98490 88990',
    extension: 'Ext 312',
    cabin: 'APJ Abdul Kalam Block, Room Kalam-408 (4th Floor)',
    officeHours: 'Monday - Friday: 11:00 AM - 04:00 PM',
    subjectsHandled: ['Deep Learning with PyTorch', 'Computer Vision & OpenCV', 'Generative AI & LLMs'],
    researchInterests: ['Medical Image Segmentation', 'Autonomous Drone Navigation', 'LLM Fine-tuning'],
    publicationsCount: 41,
    citationsCount: 890,
    scopusHIndex: 16,
    rating: 4.9,
    joiningYear: 2015,
    bio: 'Lead AI Researcher at IARE driving Deep Learning and Generative AI student projects.',
    samvidhId: 'IARE-FAC-011'
  },
  {
    id: 'FAC-112',
    employeeId: 'EMP112',
    name: 'Dr. V. V. S. H. Prasad',
    designation: 'Professor & Head of Department (HOD)',
    department: 'Department of Mechanical Engineering',
    departmentCode: 'ME',
    qualification: 'Ph.D. (Thermal & CAD Engineering, NIT Warangal)',
    experience: '21+ Years Mechanical Engineering',
    photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=80',
    email: 'v.prasad@iare.ac.in',
    phone: '+91 98490 55112',
    extension: 'Ext 501',
    cabin: 'Sir Visvesvaraya Block, Room SV-101 (Ground Floor)',
    officeHours: 'Monday - Friday: 10:00 AM - 04:30 PM',
    subjectsHandled: ['Thermal Engineering', 'Computational Fluid Dynamics', 'CAD/CAM'],
    researchInterests: ['Additive Manufacturing', 'Computational Thermal Simulation'],
    publicationsCount: 50,
    citationsCount: 810,
    scopusHIndex: 15,
    rating: 4.8,
    joiningYear: 2008,
    bio: 'Head of Mechanical Engineering in Sir Visvesvaraya Block.',
    samvidhId: 'IARE-FAC-012'
  }
];

