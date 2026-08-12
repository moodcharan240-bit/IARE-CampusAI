import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, doc, setDoc, query, where } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { db, auth } from './lib/firebase';
import { Navbar } from './components/Navbar';
import { ChatView } from './components/ChatView';
import { CampusHub } from './components/CampusHub';
import { CircularSummarizer } from './components/CircularSummarizer';
import { TicketsView } from './components/TicketsView';
import { AdminAnalytics } from './components/AdminAnalytics';
import { MultiChannelModal } from './components/MultiChannelModal';
import { KnowledgeRequestModal } from './components/KnowledgeRequestModal';
import { AdminKnowledgeUploadModal } from './components/AdminKnowledgeUploadModal';
import { AuthModal } from './components/AuthModal';
import { UserProfileModal } from './components/UserProfileModal';
import {
  UserRole,
  ChatMessage,
  ExamScheduleItem,
  PlacementDrive,
  HostelInfo,
  CampusDepartment,
  SupportTicket,
  CircularNotice,
  CampusFAQ,
  ChatbotAnalytics,
  CampusGuideline,
  KnowledgeRequest,
  IarePortalLink,
  AuthUser,
  CondonationRecord,
  EmergencyBroadcast
} from './types';
import {
  INITIAL_FAQS,
  PLACEMENT_DRIVES,
  EXAM_SCHEDULES,
  HOSTEL_DATA,
  DEPARTMENTS,
  INITIAL_TICKETS,
  OFFICIAL_CIRCULARS,
  INITIAL_ANALYTICS,
  INITIAL_GUIDELINES,
  INITIAL_KNOWLEDGE_REQUESTS,
  IARE_OFFICIAL_LINKS,
  INITIAL_CONDONATIONS,
  INITIAL_BROADCASTS
} from './data/mockCampusData';

export default function App() {
  // Navigation & Preferences State
  const [activeTab, setActiveTab] = useState<'chat' | 'hub' | 'summarizer' | 'tickets' | 'admin'>('chat');
  const [userRole, setUserRole] = useState<UserRole>('student');
  const [language, setLanguage] = useState<string>('English');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [isChannelModalOpen, setIsChannelModalOpen] = useState<boolean>(false);
  const [selectedCircularId, setSelectedCircularId] = useState<string | null>(null);

  // User Authentication & Profile State
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalInitialTab, setAuthModalInitialTab] = useState<'student' | 'parent' | 'admin'>('student');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);

  // Administrative State
  const [condonationRecords, setCondonationRecords] = useState<CondonationRecord[]>(INITIAL_CONDONATIONS);
  const [broadcasts, setBroadcasts] = useState<EmergencyBroadcast[]>(INITIAL_BROADCASTS);

  // Modals for Request and Upload System
  const [isRequestModalOpen, setIsRequestModalOpen] = useState<boolean>(false);
  const [requestModalType, setRequestModalType] = useState<'timetable' | 'guideline' | 'circular' | 'placement'>('timetable');
  const [requestModalTopic, setRequestModalTopic] = useState<string>('');

  const [isAdminUploadModalOpen, setIsAdminUploadModalOpen] = useState<boolean>(false);
  const [adminUploadType, setAdminUploadType] = useState<'timetable' | 'guideline' | 'circular' | 'placement'>('guideline');
  const [adminUploadResolvedReqId, setAdminUploadResolvedReqId] = useState<string | undefined>(undefined);
  const [adminUploadPrefillTitle, setAdminUploadPrefillTitle] = useState<string | undefined>(undefined);

  // Data Store State
  const [exams, setExams] = useState<ExamScheduleItem[]>(EXAM_SCHEDULES);
  const [placements, setPlacements] = useState<PlacementDrive[]>(PLACEMENT_DRIVES);
  const [hostels, setHostels] = useState<HostelInfo[]>(HOSTEL_DATA);
  const [departments, setDepartments] = useState<CampusDepartment[]>(DEPARTMENTS);
  const [circulars, setCirculars] = useState<CircularNotice[]>(OFFICIAL_CIRCULARS);
  const [faqs, setFaqs] = useState<CampusFAQ[]>(INITIAL_FAQS);
  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_TICKETS);
  const [analytics, setAnalytics] = useState<ChatbotAnalytics>(INITIAL_ANALYTICS);
  const [guidelines, setGuidelines] = useState<CampusGuideline[]>(INITIAL_GUIDELINES);
  const [knowledgeRequests, setKnowledgeRequests] = useState<KnowledgeRequest[]>(INITIAL_KNOWLEDGE_REQUESTS);
  const [links, setLinks] = useState<IarePortalLink[]>(IARE_OFFICIAL_LINKS);

  // Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg-1',
      sender: 'bot',
      text: "Hello! I am **CampusAI**, your official 24/7 AI campus assistance system for **Institute of Aeronautical Engineering (IARE), Hyderabad**.\n\nAsk me about all official IARE links & portals at one place, SAMVIDH ERP portal, BuildIT coding modules, Autumn 2026 CIE & SEE exam timetables, academic regulations & condonation rules, Amazon/Qualcomm placement drives, Dundigal hostel mess menus, bus routes, or request the admin to upload new documents!",
      timestamp: new Date().toISOString(),
      nluResult: {
        intent: 'general',
        intentLabel: 'IARE Campus Assistance',
        confidence: 0.99,
        entities: {},
        suggestedActions: [
          'Provide all official IARE links & portals at one place',
          'How do I check my attendance & CIE marks on SAMVIDH?',
          'What are the mandatory BuildIT coding requirements for placements?',
          'What are the R22 attendance & condonation rules?',
          'When are Autumn 2026 CIE Midterm exams & how to get hall tickets?',
          'Request admin to upload new timetable or guideline'
        ]
      }
    }
  ]);
  const [isLoadingChat, setIsLoadingChat] = useState<boolean>(false);

  // Load latest state from backend on mount and sync with Firestore
  useEffect(() => {
    async function loadCampusData() {
      try {
        const [campusRes, ticketsRes, faqsRes, analyticsRes, guidelinesRes, requestsRes] = await Promise.allSettled([
          fetch('/api/campus-data').then((r) => r.json()),
          fetch('/api/tickets').then((r) => r.json()),
          fetch('/api/faqs').then((r) => r.json()),
          fetch('/api/analytics').then((r) => r.json()),
          fetch('/api/guidelines').then((r) => r.json()),
          fetch('/api/knowledge-requests').then((r) => r.json()),
        ]);

        if (campusRes.status === 'fulfilled' && campusRes.value) {
          if (campusRes.value.exams) setExams(campusRes.value.exams);
          if (campusRes.value.placements) setPlacements(campusRes.value.placements);
          if (campusRes.value.hostels) setHostels(campusRes.value.hostels);
          if (campusRes.value.departments) setDepartments(campusRes.value.departments);
          if (campusRes.value.circulars) setCirculars(campusRes.value.circulars);
          if (campusRes.value.guidelines) setGuidelines(campusRes.value.guidelines);
          if (campusRes.value.knowledgeRequests) setKnowledgeRequests(campusRes.value.knowledgeRequests);
          if (campusRes.value.links) setLinks(campusRes.value.links);
        }

        if (ticketsRes.status === 'fulfilled' && ticketsRes.value?.tickets) {
          setTickets(ticketsRes.value.tickets);
        }

        if (faqsRes.status === 'fulfilled' && faqsRes.value?.faqs) {
          setFaqs(faqsRes.value.faqs);
        }

        if (analyticsRes.status === 'fulfilled' && analyticsRes.value?.analytics) {
          setAnalytics(analyticsRes.value.analytics);
        }

        if (guidelinesRes.status === 'fulfilled' && guidelinesRes.value?.guidelines) {
          setGuidelines(guidelinesRes.value.guidelines);
        }

        if (requestsRes.status === 'fulfilled' && requestsRes.value?.requests) {
          setKnowledgeRequests(requestsRes.value.requests);
        }
      } catch (err) {
        console.warn('Using local store fallback for campus feeds:', err);
      }
    }

    loadCampusData();

    let unsubTickets: (() => void) | null = null;
    let unsubChat: (() => void) | null = null;

    // Firebase Auth listener and security-rule-compliant real-time queries
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      // Unsubscribe previous listeners
      if (unsubTickets) { unsubTickets(); unsubTickets = null; }
      if (unsubChat) { unsubChat(); unsubChat = null; }

      if (user) {
        console.log('Firebase user logged in:', user.email || user.uid);

        // 1. Chat query filtered by user UID (or full collection for admin)
        const chatQuery = currentUser?.role === 'admin'
          ? collection(db, 'chat_messages')
          : query(collection(db, 'chat_messages'), where('userId', '==', user.uid));

        unsubChat = onSnapshot(
          chatQuery,
          (snapshot) => {
            if (!snapshot.empty) {
              const fsMsgs: ChatMessage[] = [];
              snapshot.forEach((d) => {
                const data = d.data();
                fsMsgs.push({
                  id: data.id || d.id,
                  sender: data.sender,
                  text: data.text,
                  timestamp: data.timestamp,
                  nluResult: data.nluResult,
                  actionCards: data.actionCards,
                  language: data.language,
                });
              });
              if (fsMsgs.length > 0) {
                setMessages((prev) => {
                  const map = new Map(prev.map((m) => [m.id, m]));
                  fsMsgs.forEach((m) => map.set(m.id, m));
                  return Array.from(map.values()).sort(
                    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
                  );
                });
              }
            }
          },
          (err) => console.warn('Firestore chat sync:', err.message)
        );

        // 2. Ticket query filtered by user UID, parent ward roll, or full collection for admin
        let ticketsQuery;
        if (currentUser?.role === 'admin') {
          ticketsQuery = collection(db, 'tickets');
        } else if (currentUser?.role === 'parent' && currentUser?.parentData?.wardRollNo) {
          ticketsQuery = query(collection(db, 'tickets'), where('rollNo', '==', currentUser.parentData.wardRollNo));
        } else {
          ticketsQuery = query(collection(db, 'tickets'), where('userId', '==', user.uid));
        }

        unsubTickets = onSnapshot(
          ticketsQuery,
          (snapshot) => {
            if (!snapshot.empty) {
              const fsTickets: SupportTicket[] = [];
              snapshot.forEach((d) => fsTickets.push(d.data() as SupportTicket));
              if (fsTickets.length > 0) {
                setTickets((prev) => {
                  const map = new Map(prev.map((t) => [t.id, t]));
                  fsTickets.forEach((ft) => map.set(ft.id, ft));
                  return Array.from(map.values());
                });
              }
            }
          },
          (err) => console.warn('Firestore tickets sync:', err.message)
        );
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubTickets) unsubTickets();
      if (unsubChat) unsubChat();
    };
  }, [currentUser]);

  // Send message handler
  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoadingChat) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoadingChat(true);

    // Save user message to Firestore with canonical UID
    try {
      const canonicalUid = auth.currentUser ? auth.currentUser.uid : (currentUser?.id || 'anonymous');
      if (auth.currentUser) {
        await setDoc(doc(db, 'chat_messages', userMessage.id), {
          ...userMessage,
          role: 'user',
          userId: canonicalUid,
        });
      }
    } catch (e) {
      console.warn('Firestore user message write:', e);
    }

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          userRole,
          language,
          chatHistory: messages.slice(-4),
        }),
      });

      const data = await response.json();

      if (data && data.text) {
        const botMessage: ChatMessage = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: data.text,
          timestamp: new Date().toISOString(),
          nluResult: data.nluResult,
          actionCards: data.actionCards || [],
          language: data.language,
        };

        setMessages((prev) => [...prev, botMessage]);

        // Save bot response to Firestore with canonical UID
        try {
          const canonicalUid = auth.currentUser ? auth.currentUser.uid : (currentUser?.id || 'assistant');
          if (auth.currentUser) {
            await setDoc(doc(db, 'chat_messages', botMessage.id), {
              ...botMessage,
              role: 'assistant',
              userId: canonicalUid,
            });
          }
        } catch (e) {
          console.warn('Firestore bot message write:', e);
        }

        // Text-to-speech if sound is enabled
        if (soundEnabled && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const cleanText = data.text.replace(/[#*`_\[\]()]/g, '');
          const utterance = new SpeechSynthesisUtterance(cleanText);
          utterance.rate = 1.0;
          window.speechSynthesis.speak(utterance);
        }

        // Update local analytics state query counter
        setAnalytics((prev) => ({
          ...prev,
          totalQueries: prev.totalQueries + 1,
        }));
      }
    } catch (err) {
      console.error('Error sending message:', err);
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'bot',
        text: "I encountered a brief connection issue. However, you can explore official information directly in the **Campus Hub** tab, or ask me again.",
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoadingChat(false);
    }
  };

  // Feedback handler
  const handleSendFeedback = async (messageId: string, rating: 'like' | 'dislike', comment?: string) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId
          ? {
              ...msg,
              feedback: {
                rating,
                comment,
                createdAt: new Date().toISOString(),
              },
            }
          : msg
      )
    );

    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messageId, rating, comment }),
      });
    } catch (err) {
      console.error('Error sending feedback:', err);
    }
  };

  // Reset chat handler
  const handleClearChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'bot',
        text: `IARE CampusAI assistant refreshed. How can I assist you as **${userRole.toUpperCase()}** today?`,
        timestamp: new Date().toISOString(),
        nluResult: {
          intent: 'general',
          intentLabel: 'IARE Welcome Guide',
          confidence: 1.0,
          entities: {},
          suggestedActions: [
            'How do I check my attendance on SAMVIDH?',
            'Show Tier-1 placement packages (Amazon, Qualcomm, Collins Aerospace)',
            'What is the Autumn 2026 CIE midterm timetable?',
            "What's for breakfast and dinner in hostel mess?"
          ]
        }
      }
    ]);
  };

  // Direct ask from other components
  const handleAskInChat = (query: string) => {
    setActiveTab('chat');
    handleSendMessage(query);
  };

  // Open circular in summarizer
  const handleOpenCircularSummarizer = (circularId: string) => {
    setSelectedCircularId(circularId);
    setActiveTab('summarizer');
  };

  // Create ticket handler
  const handleCreateTicket = async (ticketData: any) => {
    let newTicket: SupportTicket | null = null;
    try {
      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ticketData),
      });
      const data = await res.json();
      if (data.success && data.ticket) {
        newTicket = data.ticket;
      }
    } catch (err) {
      console.error('Failed to create ticket via API:', err);
    }

    if (!newTicket) {
      newTicket = {
        id: `TKT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        studentName: ticketData.studentName || 'Student Requester',
        rollNo: ticketData.rollNo || '23951A0589',
        email: ticketData.email || 'student@iare.ac.in',
        category: ticketData.category || 'general',
        subject: ticketData.subject,
        description: ticketData.description,
        priority: ticketData.priority || 'medium',
        status: 'open',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        assignedDepartment: 'IARE Campus Helpdesk',
        source: 'direct_portal',
        messages: [
          {
            id: `msg-${Date.now()}`,
            sender: 'student',
            senderName: ticketData.studentName || 'Student',
            text: ticketData.description,
            timestamp: new Date().toISOString(),
          }
        ]
      };
    }

    const canonicalUid = auth.currentUser ? auth.currentUser.uid : (currentUser?.id || 'anonymous');
    const ticketToSave = {
      ...newTicket,
      userId: canonicalUid,
    };

    setTickets((prev) => [newTicket!, ...prev]);

    // Save to Firestore
    try {
      if (auth.currentUser) {
        await setDoc(doc(db, 'tickets', ticketToSave.id), ticketToSave);
      }
    } catch (fsErr) {
      console.warn('Failed writing ticket to Firestore:', fsErr);
    }
  };

  // Reply to ticket handler
  const handleReplyTicket = async (ticketId: string, replyText: string) => {
    let updatedTicket: SupportTicket | null = null;
    try {
      const res = await fetch(`/api/tickets/${ticketId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ replyText, senderName: 'Campus Helpdesk Officer' }),
      });
      const data = await res.json();
      if (data.success && data.ticket) {
        updatedTicket = data.ticket;
      }
    } catch (err) {
      console.error('Failed to reply to ticket via API:', err);
    }

    if (!updatedTicket) {
      const target = tickets.find((t) => t.id === ticketId);
      if (target) {
        updatedTicket = {
          ...target,
          updatedAt: new Date().toISOString(),
          messages: [
            ...target.messages,
            {
              id: `msg-${Date.now()}`,
              sender: 'support_agent',
              senderName: 'Helpdesk Officer',
              text: replyText,
              timestamp: new Date().toISOString(),
            }
          ]
        };
      }
    }

    if (updatedTicket) {
      const finalTicket = updatedTicket;
      setTickets((prev) => prev.map((t) => (t.id === ticketId ? finalTicket : t)));
      try {
        await setDoc(doc(db, 'tickets', finalTicket.id), finalTicket);
      } catch (fsErr) {
        console.warn('Failed saving updated ticket to Firestore:', fsErr);
      }
    }
  };

  // Add FAQ handler
  const handleAddFaq = async (faqData: Omit<CampusFAQ, 'id' | 'popularity' | 'lastUpdated' | 'verified'>) => {
    try {
      const res = await fetch('/api/faqs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(faqData),
      });
      const data = await res.json();
      if (data.success && data.faq) {
        setFaqs((prev) => [data.faq, ...prev]);
      }
    } catch (err) {
      console.error('Failed to add FAQ:', err);
      const localFaq: CampusFAQ = {
        ...faqData,
        id: `faq-${Date.now()}`,
        popularity: 1,
        lastUpdated: new Date().toISOString().split('T')[0],
        verified: true,
      };
      setFaqs((prev) => [localFaq, ...prev]);
    }
  };

  // Delete FAQ handler
  const handleDeleteFaq = async (id: string) => {
    try {
      await fetch(`/api/faqs/${id}`, { method: 'DELETE' });
    } catch (err) {
      console.error('Failed to delete FAQ:', err);
    }
    setFaqs((prev) => prev.filter((f) => f.id !== id));
  };

  // Knowledge Request handlers
  const handleCreateKnowledgeRequest = async (requestData: Omit<KnowledgeRequest, 'id' | 'requestedAt' | 'status'>) => {
    try {
      const res = await fetch('/api/knowledge-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestData),
      });
      const data = await res.json();
      if (data.success && data.request) {
        setKnowledgeRequests((prev) => [data.request, ...prev]);
        // Also inform user in chat if requested
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-req-ack-${Date.now()}`,
            sender: 'bot',
            text: `✅ **Document Request Received**: Your request for **${data.request.topic}** has been sent to the IARE Admin Office. Admins can directly upload this document or timetable, and you will be notified!`,
            timestamp: new Date().toISOString(),
          }
        ]);
      }
    } catch (err) {
      console.error('Failed to create knowledge request:', err);
      const localReq: KnowledgeRequest = {
        ...requestData,
        id: `req-${Date.now()}`,
        status: 'pending',
        requestedAt: new Date().toISOString(),
      };
      setKnowledgeRequests((prev) => [localReq, ...prev]);
    }
  };

  const handleUpdateKnowledgeRequestStatus = async (id: string, status: KnowledgeRequest['status']) => {
    try {
      const res = await fetch(`/api/knowledge-requests/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (data.success && data.request) {
        setKnowledgeRequests((prev) => prev.map((r) => (r.id === id ? data.request : r)));
      }
    } catch (err) {
      console.error('Failed to update knowledge request:', err);
      setKnowledgeRequests((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status } : r))
      );
    }
  };

  // Guideline handlers
  const handleCreateGuideline = async (gData: Omit<CampusGuideline, 'id' | 'updatedAt' | 'verified'>) => {
    try {
      const res = await fetch('/api/guidelines', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gData),
      });
      const data = await res.json();
      if (data.success && data.guideline) {
        setGuidelines((prev) => [data.guideline, ...prev]);
        // If it resolved a request, update that request
        if (adminUploadResolvedReqId) {
          handleUpdateKnowledgeRequestStatus(adminUploadResolvedReqId, 'uploaded');
        }
      }
    } catch (err) {
      console.error('Failed to create guideline:', err);
      const localGdl: CampusGuideline = {
        ...gData,
        id: `gdl-${Date.now()}`,
        updatedAt: new Date().toISOString().split('T')[0],
        verified: true,
      };
      setGuidelines((prev) => [localGdl, ...prev]);
    }
  };

  const handleDeleteGuideline = async (id: string) => {
    try {
      await fetch(`/api/guidelines/${id}`, { method: 'DELETE' });
    } catch (err) {
      console.error('Failed to delete guideline:', err);
    }
    setGuidelines((prev) => prev.filter((g) => g.id !== id));
  };

  // Exam / Timetable handler
  const handleCreateExam = async (examData: Omit<ExamScheduleItem, 'id'>) => {
    try {
      const res = await fetch('/api/exams', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(examData),
      });
      const data = await res.json();
      if (data.success && data.exam) {
        setExams((prev) => [data.exam, ...prev]);
        if (adminUploadResolvedReqId) {
          handleUpdateKnowledgeRequestStatus(adminUploadResolvedReqId, 'uploaded');
        }
      }
    } catch (err) {
      console.error('Failed to create exam:', err);
      const localExam: ExamScheduleItem = {
        ...examData,
        id: `exam-${Date.now()}`,
      };
      setExams((prev) => [localExam, ...prev]);
    }
  };

  // Authentication Handlers
  const handleOpenAuthModal = (tab: 'student' | 'parent' | 'admin' = 'student') => {
    setAuthModalInitialTab(tab);
    setIsAuthModalOpen(true);
  };

  const handleLoginSuccess = (user: AuthUser) => {
    setCurrentUser(user);
    setUserRole(user.role);
    setIsAuthModalOpen(false);

    // Provide immediate contextual greeting in chat
    const roleDetails =
      user.role === 'student' && user.studentData
        ? `🎓 Roll No: **${user.studentData.rollNo}** (${user.studentData.department}, Sem ${user.studentData.semester}, Sec ${user.studentData.section})\n- **Live Attendance**: ${user.studentData.attendancePct}% (${user.studentData.examEligibility})\n- **Faculty Mentor**: ${user.studentData.mentorName} (${user.studentData.mentorPhone})\n- **SAMVIDH Portal**: Realtime Synced`
        : user.role === 'parent' && user.parentData
        ? `👨‍👧 Ward: **${user.parentData.wardName}** (Roll: **${user.parentData.wardRollNo}**)\n- **Ward Attendance**: ${user.parentData.wardAttendancePct}%\n- **Ward Mentor**: ${user.parentData.wardMentorName} (${user.parentData.wardMentorPhone})\n- **SMS Alerts**: Active on ${user.parentData.phoneNumber || user.parentData.email || 'Registered Contact'}`
        : user.role === 'admin' && user.adminData
        ? `🛡️ **${user.adminData.name}**\n- **Designation**: ${user.adminData.designation}\n- **Access Level**: ${user.adminData.accessLevel.toUpperCase()}\n- **2FA Verified Session**: Active on IARE Intranet`
        : 'Authenticated successfully.';

    setMessages((prev) => [
      ...prev,
      {
        id: `auth-welcome-${Date.now()}`,
        sender: 'bot',
        text: `👋 **Welcome back, ${user.displayName}!**\n\n${roleDetails}\n\nYou can now ask me personalized questions about your marks, condonation status, hall tickets, or fee invoices!`,
        timestamp: new Date().toISOString(),
      },
    ]);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setUserRole('student');
    setIsProfileModalOpen(false);
  };

  // Condonation Handlers
  const handleApproveCondonation = (id: string, memoNo: string) => {
    setCondonationRecords((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              status: 'approved',
              officialMemoNo: memoNo,
              memoNumber: memoNo,
              approvedBy: currentUser?.displayName || 'Prof. K. Ramesh (COE)',
              approvedAt: new Date().toISOString(),
            }
          : c
      )
    );
  };

  const handleRejectCondonation = (id: string, reason: string) => {
    setCondonationRecords((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              status: 'rejected',
              reason: `${c.reason} [Rejected: ${reason}]`,
              approvedBy: currentUser?.displayName || 'Prof. K. Ramesh (COE)',
              approvedAt: new Date().toISOString(),
            }
          : c
      )
    );
  };

  // Broadcast Handler
  const handleSendBroadcast = (newBroadcast: Omit<EmergencyBroadcast, 'id' | 'timestamp'>) => {
    const broadcastRecord: EmergencyBroadcast = {
      ...newBroadcast,
      id: `bc-${Date.now()}`,
      timestamp: new Date().toISOString(),
      active: true,
      smsDeliveredCount: newBroadcast.smsDeliveredCount || 4280,
    };

    setBroadcasts((prev) => [broadcastRecord, ...prev]);

    // Inject alert directly into chat feed
    setMessages((prev) => [
      ...prev,
      {
        id: `broadcast-msg-${Date.now()}`,
        sender: 'bot',
        text: `📢 **OFFICIAL CAMPUS BROADCAST** [${broadcastRecord.priority?.toUpperCase() || 'HIGH PRIORITY'}]\n\n**${broadcastRecord.title}**\n\n${broadcastRecord.message}\n\n*— Sent by ${broadcastRecord.sentBy || broadcastRecord.sender || 'IARE Administration'} via SMS Gateway & SAMVIDH push notification*`,
        timestamp: new Date().toISOString(),
      },
    ]);
  };

  // Modal Triggers
  const handleOpenRequestModal = (type: 'timetable' | 'guideline' | 'circular' | 'placement' = 'timetable', topic: string = '') => {
    setRequestModalType(type);
    setRequestModalTopic(topic);
    setIsRequestModalOpen(true);
  };

  const handleOpenAdminUploadModal = (
    type: 'timetable' | 'guideline' | 'circular' | 'placement' = 'guideline',
    resolvedRequestId?: string,
    prefillTitle?: string
  ) => {
    setAdminUploadType(type);
    setAdminUploadResolvedReqId(resolvedRequestId);
    setAdminUploadPrefillTitle(prefillTitle);
    setIsAdminUploadModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-100/70 flex flex-col font-sans text-slate-900 selection:bg-indigo-500 selection:text-white">
      {/* Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRole={userRole}
        setUserRole={setUserRole}
        language={language}
        setLanguage={setLanguage}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        openChannelModal={() => setIsChannelModalOpen(true)}
        currentUser={currentUser}
        onOpenAuthModal={handleOpenAuthModal}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Tab 1: AI Chatbot Assistant */}
        {activeTab === 'chat' && (
          <ChatView
            messages={messages}
            onSendMessage={handleSendMessage}
            isLoading={isLoadingChat}
            userRole={userRole}
            language={language}
            soundEnabled={soundEnabled}
            onClearChat={handleClearChat}
            onSendFeedback={handleSendFeedback}
            onRequestKnowledgeModal={handleOpenRequestModal}
            currentUser={currentUser}
            onOpenAuthModal={handleOpenAuthModal}
            onCreateTicketModal={(initData) => {
              setActiveTab('tickets');
              handleCreateTicket({
                studentName: currentUser?.displayName || 'Charan Mood',
                rollNo: currentUser?.studentData?.rollNo || '22951A0501',
                email: currentUser?.studentData?.email || 'moodcharan240@gmail.com',
                ...initData,
              });
            }}
          />
        )}

        {/* Tab 2: Campus Knowledge Hub */}
        {activeTab === 'hub' && (
          <CampusHub
            exams={exams}
            placements={placements}
            hostels={hostels}
            departments={departments}
            circulars={circulars}
            faqs={faqs}
            guidelines={guidelines}
            knowledgeRequests={knowledgeRequests}
            links={links}
            onAskBot={handleAskInChat}
            onOpenSummarizer={handleOpenCircularSummarizer}
            onRequestKnowledgeModal={handleOpenRequestModal}
          />
        )}

        {/* Tab 3: Circular & Notice Summarizer */}
        {activeTab === 'summarizer' && (
          <CircularSummarizer
            circulars={circulars}
            selectedCircularId={selectedCircularId}
            onAskInChat={handleAskInChat}
          />
        )}

        {/* Tab 4: Support Ticketing System */}
        {activeTab === 'tickets' && (
          <TicketsView
            tickets={tickets}
            onCreateTicket={handleCreateTicket}
            onReplyTicket={handleReplyTicket}
            onAskBot={handleAskInChat}
          />
        )}

        {/* Tab 5: Admin & Analytics Dashboard */}
        {activeTab === 'admin' && (
          <AdminAnalytics
            analytics={analytics}
            faqs={faqs}
            guidelines={guidelines}
            knowledgeRequests={knowledgeRequests}
            onAddFaq={handleAddFaq}
            onDeleteFaq={handleDeleteFaq}
            onDeleteGuideline={handleDeleteGuideline}
            onOpenUploadModal={handleOpenAdminUploadModal}
            onUpdateKnowledgeRequestStatus={handleUpdateKnowledgeRequestStatus}
            onAskBot={handleAskInChat}
            currentUser={currentUser}
            onOpenAuthModal={handleOpenAuthModal}
            condonationRecords={condonationRecords}
            onApproveCondonation={handleApproveCondonation}
            onRejectCondonation={handleRejectCondonation}
            broadcasts={broadcasts}
            onSendBroadcast={handleSendBroadcast}
          />
        )}
      </main>

      {/* Multi-Channel Preview Simulator Modal */}
      <MultiChannelModal
        isOpen={isChannelModalOpen}
        onClose={() => setIsChannelModalOpen(false)}
        onSendMessage={handleSendMessage}
      />

      {/* Student Request Timetable / Guideline Modal */}
      <KnowledgeRequestModal
        isOpen={isRequestModalOpen}
        onClose={() => setIsRequestModalOpen(false)}
        onSubmitRequest={handleCreateKnowledgeRequest}
        initialType={requestModalType}
        initialTopic={requestModalTopic}
      />

      {/* Admin AI Knowledge Upload Modal */}
      <AdminKnowledgeUploadModal
        isOpen={isAdminUploadModalOpen}
        onClose={() => {
          setIsAdminUploadModalOpen(false);
          setAdminUploadResolvedReqId(undefined);
          setAdminUploadPrefillTitle(undefined);
        }}
        onUploadGuideline={handleCreateGuideline}
        onUploadExam={handleCreateExam}
        onAddFaq={handleAddFaq}
        initialType={adminUploadType}
        resolvedRequestId={adminUploadResolvedReqId}
        prefillTitle={adminUploadPrefillTitle}
      />

      {/* Role-Based Authentication Modal (SAMVIDH Student, Parent Google/OTP, Admin Key+TOTP) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        currentUser={currentUser}
        onLoginSuccess={handleLoginSuccess}
        initialTab={authModalInitialTab}
      />

      {/* User Profile & SAMVIDH Student Academic Dossier Modal */}
      <UserProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        user={currentUser}
        onLogout={handleLogout}
        onSwitchAccount={() => {
          setIsProfileModalOpen(false);
          setIsAuthModalOpen(true);
        }}
        onAskBot={(q) => {
          setIsProfileModalOpen(false);
          handleAskInChat(q);
        }}
        onOpenUploadModal={() => {
          setIsProfileModalOpen(false);
          handleOpenAdminUploadModal('guideline');
        }}
      />
    </div>
  );
}
