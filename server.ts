import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import type { ExamScheduleItem, CampusGuideline, KnowledgeRequest } from './src/types';
import {
  serverStore,
  getCampusKnowledgeSummary,
  generateDeterministicFallbackResponse
} from './server/campusKnowledge';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initialization for Gemini client
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// -------------------------------------------------------------
// API Endpoints
// -------------------------------------------------------------

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// Chat endpoint with Gemini 3.6 Flash NLU + Campus Knowledge
app.post('/api/chat', async (req, res) => {
  const { message, userRole = 'student', language = 'English', chatHistory = [] } = req.body;

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Message is required' });
  }

  // Update query metrics in server analytics
  serverStore.analytics.totalQueries += 1;
  const currentHour = `${new Date().getHours().toString().padStart(2, '0')}:00`;
  const hourBucket = serverStore.analytics.hourlyDistribution.find(h => h.hour === currentHour);
  if (hourBucket) {
    hourBucket.queries += 1;
  }

  const genAI = getGenAI();

  if (!genAI) {
    // Graceful fallback to deterministic campus NLU when key is not configured
    const fallback = generateDeterministicFallbackResponse(message, userRole, language);
    return res.json({
      success: true,
      sender: 'bot',
      text: fallback.replyMarkdown,
      nluResult: {
        intent: fallback.intent,
        intentLabel: fallback.intentLabel,
        confidence: fallback.confidence,
        entities: fallback.entities,
        suggestedActions: fallback.suggestedQuestions,
      },
      actionCards: fallback.actionCards || [],
      language,
      provider: 'campus_nlu_engine',
    });
  }

  try {
    const campusKnowledge = getCampusKnowledgeSummary();
    const systemPrompt = `You are CampusAI, the official intelligent AI Assistant for Institute of Aeronautical Engineering (IARE), Hyderabad (Autonomous, Accredited by NAAC with 'A++' Grade, Affiliated to JNTUH, TG EAPCET Code: IARE).
Your mission is to provide instantaneous, highly accurate, courteous, and structured campus assistance to users based on their role (${userRole}) and language (${language}).

OFFICIAL IARE CAMPUS KNOWLEDGE BASE:
${campusKnowledge}

INSTRUCTIONS:
1. Understand user intent and extract all relevant entities (faculty member, employee ID, department, semester, company, date, building, SAMVIDH, BuildIT, etc.).
2. Answer comprehensively using the IARE campus knowledge base. If specific details are requested (e.g. faculty directory search, Amazon / Qualcomm / Collins Aerospace placement CTC, CIE / SEE exam dates, SAMVIDH ERP, BuildIT coding criteria, Bharadwaja block aeronautical labs, hostel mess menu, bus routes), provide the exact factual data for IARE.
3. FACULTY SEARCH SPECIAL INSTRUCTION: If the user searches for a faculty member by name or Employee ID (e.g., EMP101, Dr. Padmaja, Dr. Raghu Vamshi, EMP102, Dr. Sridevi, etc.) or asks about faculty details/photos:
   - Always embed their portrait photo in Markdown format: ![Faculty Name](photo_url).
   - Provide their full academic dossier: Name, Designation, Department, Employee ID, SAMVIDH ID, Cabin & Block Location, Office Hours, Official Email, Phone/Extension, Qualifications, Experience, Subjects Handled, Research Interests, and Publication Metrics.
4. Structure your response with clean Markdown (bold keywords, bullet points, concise tables if helpful).
5. If the user asks in or requests a language other than English (e.g. ${language}), reply fluently and naturally in that requested language.
6. Classify the intent as one of: admissions, academics, exams, placements, hostels, facilities, events, fees_scholarships, faculty_contact, navigation, ticket_escalation, circular_query, or general.
7. Provide a confidence score (0.0 - 1.0) and 3 helpful, contextual follow-up question suggestions.`;

    const chatContents = [
      ...chatHistory.slice(-4).map((m: any) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }],
      })),
      {
        role: 'user',
        parts: [{ text: `User Role: ${userRole}\nLanguage: ${language}\nUser Query: ${message}` }],
      },
    ];

    const response = await genAI.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: chatContents as any,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            replyMarkdown: {
              type: Type.STRING,
              description: 'The formatted markdown response to show the user.',
            },
            intent: {
              type: Type.STRING,
              description: 'Classified intent (e.g. admissions, exams, placements, hostels, facilities, events, fees_scholarships, faculty_contact, navigation, ticket_escalation, general).',
            },
            intentLabel: {
              type: Type.STRING,
              description: 'Human-readable intent label (e.g. Examinations & Timetable).',
            },
            confidence: {
              type: Type.NUMBER,
              description: 'Confidence score between 0.0 and 1.0.',
            },
            entities: {
              type: Type.OBJECT,
              description: 'Extracted key-value entities like department, semester, company, etc.',
              properties: {
                department: { type: Type.STRING },
                semester: { type: Type.STRING },
                company: { type: Type.STRING },
                building: { type: Type.STRING },
                date: { type: Type.STRING },
                degree: { type: Type.STRING },
              },
            },
            actionCardType: {
              type: Type.STRING,
              description: 'Optional card type to embed: exam_schedule, placement_drive, admission_info, hostel_dining, navigation_card, events_card, ticket_card, quick_links, or none.',
            },
            suggestedQuestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 contextual follow-up questions.',
            },
          },
          required: ['replyMarkdown', 'intent', 'intentLabel', 'confidence', 'suggestedQuestions'],
        },
      },
    });

    const parsedJson = JSON.parse(response.text || '{}');

    // Build dynamic action cards based on detected intent
    const actionCards: any[] = [];
    const intentLower = (parsedJson.intent || '').toLowerCase();
    const cardType = (parsedJson.actionCardType || '').toLowerCase();

    if (intentLower.includes('exam') || cardType === 'exam_schedule') {
      actionCards.push({
        id: `card-exam-${Date.now()}`,
        type: 'exam_schedule',
        title: 'Autumn 2026 Examination Schedule',
        subtitle: 'IARE Autonomous Exam Branch Timetable',
        data: { exams: serverStore.exams },
      });
    } else if (intentLower.includes('placement') || cardType === 'placement_drive') {
      actionCards.push({
        id: `card-plc-${Date.now()}`,
        type: 'placement_drive',
        title: 'IARE Campus Placement Drives (Batch 2027)',
        subtitle: 'Amazon, Qualcomm, Collins Aerospace, TASL, TCS',
        data: { drives: serverStore.placements },
      });
    } else if (intentLower.includes('hostel') || cardType === 'hostel_dining') {
      actionCards.push({
        id: `card-hst-${Date.now()}`,
        type: 'hostel_dining',
        title: "Today's Mess Menu & Hostel Tariffs",
        subtitle: 'Bharadwaja Residency & Kalpana Chawla Hall (Dundigal)',
        data: serverStore.hostels[0],
      });
    } else if (intentLower.includes('admission') || cardType === 'admission_info') {
      actionCards.push({
        id: `card-adm-${Date.now()}`,
        type: 'admission_info',
        title: 'IARE Admissions 2026-2027 Guidelines',
        subtitle: 'TG EAPCET / EAMCET Code: IARE',
        data: {
          deadline: 'TG EAPCET Counseling Round 1 / Spot Round Aug 28',
          programs: ['B.Tech Aeronautical (AE)', 'B.Tech CSE', 'B.Tech CSE (AI & ML)', 'B.Tech CSE (Data Science)', 'B.Tech ECE', 'MBA'],
        },
      });
    } else if (intentLower.includes('guideline') || intentLower.includes('regulation') || intentLower.includes('rule') || cardType === 'guideline_card') {
      actionCards.push({
        id: `card-gdl-${Date.now()}`,
        type: 'guideline_card',
        title: 'IARE Official Guidelines & Regulations',
        subtitle: 'Autonomous Academic & Institutional Policies',
        data: {
          guidelines: serverStore.guidelines,
          knowledgeRequests: serverStore.knowledgeRequests,
        },
      });
    } else if (intentLower.includes('link') || intentLower.includes('portal') || intentLower.includes('website') || intentLower.includes('directory') || cardType === 'quick_links') {
      actionCards.push({
        id: `card-links-${Date.now()}`,
        type: 'quick_links',
        title: 'IARE Official Links & Portals Directory',
        subtitle: `${serverStore.links.length} Verified Portals at One Place`,
        data: {
          links: serverStore.links,
        },
      });
    } else if (intentLower.includes('upload') || intentLower.includes('request') || cardType === 'knowledge_request') {
      actionCards.push({
        id: `card-req-${Date.now()}`,
        type: 'guideline_card',
        title: 'Admin Document Uploader & Student Knowledge Hub',
        subtitle: 'Request or Upload New Timetables & Guidelines',
        data: {
          guidelines: serverStore.guidelines,
          knowledgeRequests: serverStore.knowledgeRequests,
        },
      });
    } else if (intentLower.includes('event') || cardType === 'events_card') {
      actionCards.push({
        id: `card-evt-${Date.now()}`,
        type: 'events_card',
        title: 'Upcoming IARE Campus Events & Fests',
        subtitle: 'Consortia 2026, AeroFest & BuildIT Hackathon',
        data: { events: serverStore.events },
      });
    } else if (intentLower.includes('ticket') || cardType === 'ticket_card') {
      actionCards.push({
        id: `card-tkt-${Date.now()}`,
        type: 'ticket_card',
        title: 'Submit IARE Campus Support Ticket',
        subtitle: 'Escalate to CoE, PAT, or Hostel In-charge',
        data: { openTickets: serverStore.tickets },
      });
    }

    return res.json({
      success: true,
      sender: 'bot',
      text: parsedJson.replyMarkdown,
      nluResult: {
        intent: parsedJson.intent || 'general',
        intentLabel: parsedJson.intentLabel || 'Campus Assistance',
        confidence: parsedJson.confidence || 0.95,
        entities: parsedJson.entities || {},
        suggestedActions: parsedJson.suggestedQuestions || [],
      },
      actionCards,
      language,
      provider: 'gemini-2.5-flash',
    });
  } catch (err: any) {
    console.error('Gemini error, using fallback NLU:', err?.message || err);
    const fallback = generateDeterministicFallbackResponse(message, userRole, language);
    return res.json({
      success: true,
      sender: 'bot',
      text: fallback.replyMarkdown,
      nluResult: {
        intent: fallback.intent,
        intentLabel: fallback.intentLabel,
        confidence: fallback.confidence,
        entities: fallback.entities,
        suggestedActions: fallback.suggestedQuestions,
      },
      actionCards: fallback.actionCards || [],
      language,
      provider: 'fallback_engine',
    });
  }
});

// Summarize circular / notice with Gemini AI
app.post('/api/summarize-circular', async (req, res) => {
  const { circularText, title, circularId } = req.body;

  if (!circularText && !circularId) {
    return res.status(400).json({ error: 'Circular text or ID is required' });
  }

  let textToSummarize = circularText;
  let circularTitle = title || 'Campus Circular';

  if (circularId) {
    const found = serverStore.circulars.find(c => c.id === circularId);
    if (found) {
      textToSummarize = found.rawContent;
      circularTitle = found.title;
    }
  }

  const genAI = getGenAI();

  if (!genAI) {
    // Return precomputed or structured fallback summary
    const found = serverStore.circulars.find(c => c.id === circularId);
    if (found && found.summary) {
      return res.json({ success: true, summary: found.summary, provider: 'cache' });
    }
    return res.json({
      success: true,
      summary: {
        overview: 'Official campus notification regarding student academic requirements and submission deadlines.',
        keyDeadlines: [
          'Immediate: Clear outstanding dues and review requirements',
          'Final Deadline: Submit forms via the official ERP portal by the specified cutoff date',
        ],
        actionItems: [
          'Log in to student ERP portal',
          'Verify course codes and department approval',
          'Download and save the confirmation receipt',
        ],
        contactPerson: 'Registrar & Examination Helpdesk (Admin Block)',
      },
      provider: 'rule_based',
    });
  }

  try {
    const prompt = `Analyze this university circular/notice and generate an executive summary with clear action points for students and faculty:

TITLE: ${circularTitle}
CONTENT:
${textToSummarize}`;

    const response = await genAI.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overview: {
              type: Type.STRING,
              description: 'A 2-3 sentence clear summary of the circular purpose.',
            },
            keyDeadlines: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of critical dates and deadlines extracted from text.',
            },
            actionItems: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of specific actions students or staff must take.',
            },
            contactPerson: {
              type: Type.STRING,
              description: 'Department or officer in charge for queries.',
            },
          },
          required: ['overview', 'keyDeadlines', 'actionItems', 'contactPerson'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({
      success: true,
      summary: parsed,
      provider: 'gemini-3.6-flash',
    });
  } catch (err: any) {
    console.error('Circular summarizer error:', err);
    return res.status(500).json({ error: 'Failed to summarize circular' });
  }
});

// Campus Data Feeds
app.get('/api/campus-data', (req, res) => {
  res.json({
    exams: serverStore.exams,
    placements: serverStore.placements,
    events: serverStore.events,
    hostels: serverStore.hostels,
    departments: serverStore.departments,
    circulars: serverStore.circulars,
    guidelines: serverStore.guidelines,
    knowledgeRequests: serverStore.knowledgeRequests,
    links: serverStore.links,
  });
});

// All IARE Portal Links
app.get('/api/links', (req, res) => {
  res.json({ links: serverStore.links });
});

// Guidelines Management
app.get('/api/guidelines', (req, res) => {
  res.json({ guidelines: serverStore.guidelines });
});

app.post('/api/guidelines', (req, res) => {
  const { title, category, effectiveYear, department, summary, keyPoints, fullText, pdfUrl, tags, code } = req.body;
  if (!title || !summary) {
    return res.status(400).json({ error: 'Title and summary are required' });
  }

  const newGuideline = {
    id: `gdl-${Date.now()}`,
    title,
    code: code || `IARE-${(category || 'ACAD').substring(0, 4).toUpperCase()}-2026`,
    category: category || 'Academic Regulations',
    effectiveYear: effectiveYear || '2026-2027',
    department: department || 'Dean of Academic Affairs',
    summary,
    keyPoints: Array.isArray(keyPoints) ? keyPoints : (keyPoints ? keyPoints.split('\n').filter(Boolean) : [summary]),
    fullText: fullText || summary,
    pdfUrl: pdfUrl || 'https://iare.ac.in',
    uploadedBy: req.body.uploadedBy || 'IARE Administrator',
    updatedAt: new Date().toISOString(),
    verified: true,
    tags: Array.isArray(tags) ? tags : ['Guideline', 'Autonomous'],
  };

  serverStore.guidelines.unshift(newGuideline);

  // If resolving a pending knowledge request, mark it
  if (req.body.resolvedRequestId) {
    const kReq = serverStore.knowledgeRequests.find(r => r.id === req.body.resolvedRequestId);
    if (kReq) {
      kReq.status = 'uploaded';
      kReq.resolvedByDocId = newGuideline.id;
    }
  }

  res.json({ success: true, guideline: newGuideline });
});

app.put('/api/guidelines/:id', (req, res) => {
  const { id } = req.params;
  const index = serverStore.guidelines.findIndex(g => g.id === id);
  if (index === -1) return res.status(404).json({ error: 'Guideline not found' });

  serverStore.guidelines[index] = {
    ...serverStore.guidelines[index],
    ...req.body,
    updatedAt: new Date().toISOString(),
  };
  res.json({ success: true, guideline: serverStore.guidelines[index] });
});

app.delete('/api/guidelines/:id', (req, res) => {
  const { id } = req.params;
  serverStore.guidelines = serverStore.guidelines.filter(g => g.id !== id);
  res.json({ success: true, message: 'Guideline deleted' });
});

// Exam Timetable Management
app.get('/api/exams', (req, res) => {
  res.json({ exams: serverStore.exams });
});

app.post('/api/exams', (req, res) => {
  const { courseCode, courseName, examType, department, semester, date, time, roomVenue, facultyInCharge } = req.body;
  if (!courseCode || !courseName || !date) {
    return res.status(400).json({ error: 'Course code, name, and date are required' });
  }

  const newExam: ExamScheduleItem = {
    id: `exam-${Date.now()}`,
    courseCode,
    courseName,
    examType: examType || 'Midterm',
    department: department || 'CSE',
    semester: Number(semester) || 5,
    date,
    time: time || '09:30 AM - 12:30 PM',
    duration: req.body.duration || '3 Hours',
    venue: roomVenue || req.body.venue || 'Sarvepalli Radhakrishnan Block',
    facultyInCharge: facultyInCharge || 'Exam Invigilation Panel',
    hallTicketStatus: 'Available',
  };

  serverStore.exams.push(newExam);

  if (req.body.resolvedRequestId) {
    const kReq = serverStore.knowledgeRequests.find(r => r.id === req.body.resolvedRequestId);
    if (kReq) {
      kReq.status = 'uploaded';
      kReq.resolvedByDocId = newExam.id;
    }
  }

  res.json({ success: true, exam: newExam });
});

app.delete('/api/exams/:id', (req, res) => {
  const { id } = req.params;
  serverStore.exams = serverStore.exams.filter(e => e.id !== id);
  res.json({ success: true, message: 'Exam timetable entry deleted' });
});

// Knowledge Requests (Student asks for missing timetable/guideline)
app.get('/api/knowledge-requests', (req, res) => {
  res.json({ requests: serverStore.knowledgeRequests });
});

app.post('/api/knowledge-requests', (req, res) => {
  const { studentName, rollNo, requestedType, topic, department, notes } = req.body;
  if (!topic) {
    return res.status(400).json({ error: 'Topic is required' });
  }

  const newRequest = {
    id: `kreq-${Date.now()}`,
    studentName: studentName || 'Student Requester',
    rollNo: rollNo || '23951A0589',
    requestedType: requestedType || 'timetable',
    topic,
    department: department || 'Academic Affairs',
    notes: notes || '',
    status: 'pending' as const,
    requestedAt: new Date().toISOString(),
  };

  serverStore.knowledgeRequests.unshift(newRequest);
  res.json({ success: true, request: newRequest });
});

app.patch('/api/knowledge-requests/:id', (req, res) => {
  const { id } = req.params;
  const { status, resolvedByDocId } = req.body;
  const kReq = serverStore.knowledgeRequests.find(r => r.id === id);
  if (!kReq) return res.status(404).json({ error: 'Knowledge request not found' });

  if (status) kReq.status = status;
  if (resolvedByDocId) kReq.resolvedByDocId = resolvedByDocId;

  res.json({ success: true, request: kReq });
});

// AI Document Parser for Fast Admin Knowledge Upload
app.post('/api/admin/ai-parse-document', async (req, res) => {
  const { docType, rawText } = req.body;
  if (!rawText) {
    return res.status(400).json({ error: 'Raw text is required' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are an institutional knowledge extraction AI for Institute of Aeronautical Engineering (IARE), Hyderabad.
Parse the following unstructured campus document text into a clean JSON structure for ${docType || 'guideline'}.

DOCUMENT TEXT:
${rawText}

Return ONLY valid JSON matching this schema:
{
  "title": "Clean document title",
  "code": "IARE reference code e.g. IARE-REG-2026",
  "category": "Academic Regulations" | "Attendance & Condonation" | "Examination & Grading" | "Hostel & Discipline" | "Placements & Internships" | "Anti-Ragging" | "Fee & Scholarships" | "Library & Labs" | "General",
  "department": "Issuing department name",
  "effectiveYear": "2026-2027",
  "summary": "Concise 2-3 sentence overview",
  "keyPoints": ["Bullet point 1", "Bullet point 2", "Bullet point 3", "Bullet point 4"],
  "tags": ["tag1", "tag2", "tag3"],
  "examsList": [ // Optional, if this document is a timetable schedule
    {
      "courseCode": "AE501",
      "courseName": "Aerodynamics II",
      "examType": "CIE Midterm-1",
      "department": "Aeronautical Engineering",
      "semester": 5,
      "date": "2026-10-12",
      "time": "09:30 AM - 12:30 PM",
      "roomVenue": "Bharadwaja Block Room 204"
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, parsed });
    } catch (err: any) {
      console.warn('Gemini doc parsing fallback:', err?.message || err);
    }
  }

  // Heuristic Fallback Parser
  const lines = rawText.split('\n').map((l: string) => l.trim()).filter(Boolean);
  const title = lines[0] || 'Official IARE Academic Notice / Document';
  const summary = lines.slice(1, 4).join(' ') || rawText.substring(0, 200);
  const keyPoints = lines.filter((l: string) => l.startsWith('-') || l.startsWith('•') || l.startsWith('*') || /^\d+\./.test(l)).map((l: string) => l.replace(/^[-•*\d.]+\s*/, '')).slice(0, 5);

  return res.json({
    success: true,
    parsed: {
      title,
      code: `IARE-DOC-${Date.now().toString().slice(-4)}`,
      category: 'Academic Regulations',
      department: 'Dean of Academic Affairs',
      effectiveYear: '2026-2027',
      summary,
      keyPoints: keyPoints.length ? keyPoints : [summary],
      tags: ['IARE', 'Autonomous', 'Notice'],
    }
  });
});

// FAQ Management
app.get('/api/faqs', (req, res) => {
  res.json({ faqs: serverStore.faqs });
});

app.post('/api/faqs', (req, res) => {
  const { question, answer, category, department, keywords } = req.body;
  if (!question || !answer) {
    return res.status(400).json({ error: 'Question and answer are required' });
  }
  const newFaq = {
    id: `faq-${Date.now()}`,
    question,
    answer,
    category: category || 'general',
    keywords: keywords || [],
    popularity: 0,
    lastUpdated: new Date().toISOString().split('T')[0],
    department: department || 'General Admin',
    verified: true,
  };
  serverStore.faqs.unshift(newFaq);
  res.json({ success: true, faq: newFaq });
});

app.put('/api/faqs/:id', (req, res) => {
  const { id } = req.params;
  const index = serverStore.faqs.findIndex(f => f.id === id);
  if (index === -1) return res.status(404).json({ error: 'FAQ not found' });

  serverStore.faqs[index] = {
    ...serverStore.faqs[index],
    ...req.body,
    lastUpdated: new Date().toISOString().split('T')[0],
  };
  res.json({ success: true, faq: serverStore.faqs[index] });
});

app.delete('/api/faqs/:id', (req, res) => {
  const { id } = req.params;
  serverStore.faqs = serverStore.faqs.filter(f => f.id !== id);
  res.json({ success: true, message: 'FAQ deleted' });
});

// Support Tickets
app.get('/api/tickets', (req, res) => {
  res.json({ tickets: serverStore.tickets });
});

app.post('/api/tickets', (req, res) => {
  const { studentName, rollNo, email, category, subject, description, priority } = req.body;
  if (!studentName || !subject || !description) {
    return res.status(400).json({ error: 'Student name, subject, and description are required' });
  }

  const newTicket = {
    id: `TKT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    studentName,
    rollNo: rollNo || 'N/A',
    email: email || 'student@iare.ac.in',
    category: category || 'general',
    subject,
    description,
    priority: priority || 'medium',
    status: 'open' as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    assignedDepartment:
      category === 'exams' ? 'Examination Branch (CoE)' :
      category === 'placements' ? 'Placement & Training (PAT) Cell' :
      category === 'hostels' ? 'Hostel Administration (Dundigal)' :
      category === 'admissions' ? 'Admissions Office' :
      category === 'academics' ? 'BuildIT & Academic Cell' : 'Student Welfare & Dean Office',
    source: 'direct_portal' as const,
    messages: [
      {
        id: `msg-${Date.now()}`,
        sender: 'student' as const,
        senderName: studentName,
        text: description,
        timestamp: new Date().toISOString(),
      },
      {
        id: `msg-${Date.now() + 1}`,
        sender: 'bot' as const,
        senderName: 'CampusAI Helpdesk',
        text: `Your ticket has been generated and dispatched to the ${
          category === 'exams' ? 'Examination Branch' : 'Student Helpdesk'
        }. Expected resolution within 4 business hours.`,
        timestamp: new Date().toISOString(),
      },
    ],
  };

  serverStore.tickets.unshift(newTicket);
  res.json({ success: true, ticket: newTicket });
});

app.patch('/api/tickets/:id', (req, res) => {
  const { id } = req.params;
  const { status, replyText, senderName } = req.body;
  const ticket = serverStore.tickets.find(t => t.id === id);
  if (!ticket) return res.status(404).json({ error: 'Ticket not found' });

  if (status) ticket.status = status;
  ticket.updatedAt = new Date().toISOString();

  if (replyText) {
    ticket.messages.push({
      id: `msg-${Date.now()}`,
      sender: 'support_agent',
      senderName: senderName || 'Campus Support Agent',
      text: replyText,
      timestamp: new Date().toISOString(),
    });
  }

  res.json({ success: true, ticket });
});

// Analytics and Feedback
app.get('/api/analytics', (req, res) => {
  res.json({ analytics: serverStore.analytics });
});

app.post('/api/feedback', (req, res) => {
  const { rating, messageId, comment } = req.body;
  serverStore.analytics.totalFeedbackCount += 1;
  if (rating === 'like') {
    serverStore.analytics.positiveFeedbackCount += 1;
  }
  const ratio = serverStore.analytics.positiveFeedbackCount / serverStore.analytics.totalFeedbackCount;
  serverStore.analytics.satisfactionScore = Number((ratio * 5).toFixed(1));

  res.json({
    success: true,
    satisfactionScore: serverStore.analytics.satisfactionScore,
  });
});

// -------------------------------------------------------------
// Vite Middleware & Start Server
// -------------------------------------------------------------

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CampusAI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
