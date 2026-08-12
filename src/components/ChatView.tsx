import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Mic,
  MicOff,
  Sparkles,
  Bot,
  User,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Check,
  Volume2,
  VolumeX,
  RotateCcw,
  Code2,
  Info,
  ChevronDown,
  Calendar,
  Briefcase,
  Utensils,
  GraduationCap,
  MapPin,
  Ticket,
  HelpCircle,
  Clock,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { ChatMessage, UserRole, NluResult, AuthUser } from '../types';
import { ActionCards } from './ActionCards';

interface ChatViewProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => Promise<void>;
  isLoading: boolean;
  userRole: UserRole;
  language: string;
  soundEnabled: boolean;
  onClearChat: () => void;
  onSendFeedback: (messageId: string, rating: 'like' | 'dislike', comment?: string) => void;
  onCreateTicketModal?: (initialData: { category: string; subject: string; description: string }) => void;
  onRequestKnowledgeModal?: (type?: 'timetable' | 'guideline' | 'circular' | 'placement', topic?: string) => void;
  currentUser?: AuthUser | null;
  onOpenAuthModal?: (tab?: 'student' | 'parent' | 'admin') => void;
}

export const ROLE_SUGGESTIONS: Record<UserRole, string[]> = {
  student: [
    'Search faculty Dr. Padmaja or Dr. Raghu Vamshi with photo & details',
    'Search faculty by ID: EMP101 or EMP102 for cabin & office hours',
    'How do I check my attendance and CIE marks on SAMVIDH?',
    'What are the mandatory BuildIT coding requirements for placements?',
    'When are Autumn 2026 CIE Midterm exams & how to download SEE hall tickets?',
    'What top companies visit IARE (Amazon, Qualcomm, Collins Aerospace)?'
  ],
  parent: [
    'Search faculty Dr. Sridevi or Dr. Murali Krishna for office hours & cabin',
    'How do I check my ward\'s attendance and CIE internal marks on SAMVIDH?',
    'How can I contact my ward\'s designated faculty mentor / advisor?',
    'What is the semester tuition fee payment procedure & deadline on SAMVIDH?',
    'How to track Dundigal campus bus route #14 and morning check-in timings?'
  ],
  admin: [
    'Show list of students requiring attendance condonation approval for SEE exams',
    'How do I upload a new official timetable or academic circular into the knowledge base?',
    'Summarize top unresolved student inquiries and information gaps this week',
    'What is the autonomous R22/R24 policy for SEE examination eligibility and hall ticket release?'
  ],
  prospective: [
    'How do I apply for B.Tech at IARE (TG EAPCET Code: IARE)?',
    'What are the Category-B Management Quota eligibility criteria and fees?',
    'What are the specialized Aeronautical Wind Tunnel and Flight Simulator labs?',
    'What are the hostel room options and Dundigal campus transport bus routes?',
    'What are the highest and average placement packages at IARE?'
  ],
  faculty: [
    'Where is the Dean of Academic Affairs and CoE office in Radhakrishnan block?',
    'What is the submission deadline for Autumn 2026 CIE marks entry on SAMVIDH?',
    'How can faculty reserve the APJ Abdul Kalam Auditorium or Seminar Halls?',
    'Who is the contact for BuildIT coding lab platform administration?'
  ],
  recruiter: [
    'What is the IARE Placement and Training (PAT) Cell policy for Dream & Super Dream offers?',
    'How can our company schedule Day-1 campus recruitment drives for Batch 2027?',
    'What are the eligible branches and student strengths for Aerospace, CSE & ECE?',
    'How do I contact the PAT Cell Dean in Sarvepalli Radhakrishnan Block?'
  ],
  visitor: [
    'Where is the Bharadwaja Block and Aeronautical wind tunnel located?',
    'How do I reach IARE Dundigal campus by college bus or public transport from Kukatpally?',
    'Where is the Principal Cabin in Sarvepalli Radhakrishnan Block?',
    'What are the dates for Consortia 2026 and AeroFest national symposium?'
  ]
};

export const ChatView: React.FC<ChatViewProps> = ({
  messages,
  onSendMessage,
  isLoading,
  userRole,
  language,
  soundEnabled,
  onClearChat,
  onSendFeedback,
  onCreateTicketModal,
  onRequestKnowledgeModal,
  currentUser,
  onOpenAuthModal,
}) => {
  const [inputQuery, setInputQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [showNluDetails, setShowNluDetails] = useState<Record<string, boolean>>({});
  const [feedbackModalId, setFeedbackModalId] = useState<string | null>(null);
  const [feedbackComment, setFeedbackComment] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Speech-to-Text Initialization
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = language === 'Spanish' ? 'es-ES' : language === 'Hindi' ? 'hi-IN' : language === 'French' ? 'fr-FR' : 'en-US';

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputQuery(transcript);
        }
      };
      recognitionRef.current = recognition;
    }
  }, [language]);

  const toggleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('Voice recognition is not supported in this browser window.');
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      try {
        recognitionRef.current.start();
      } catch (err) {
        console.error('Speech recognition error:', err);
      }
    }
  };

  // Text-to-Speech Output
  const handleSpeak = (messageId: string, text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (speakingId === messageId) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    // Strip markdown formatting for cleaner speech
    const cleanText = text.replace(/[#*`_\[\]()]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    setSpeakingId(messageId);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim() || isLoading) return;
    const query = inputQuery.trim();
    setInputQuery('');
    onSendMessage(query);
  };

  const toggleNlu = (msgId: string) => {
    setShowNluDetails((prev) => ({ ...prev, [msgId]: !prev[msgId] }));
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] max-w-5xl mx-auto bg-slate-50/50">
      {/* Role Banner / Context Header */}
      <div className="bg-white border-b border-slate-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="font-semibold text-slate-800">
            Assisting as: <span className="text-indigo-600 font-bold uppercase">{userRole}</span>
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-slate-500">Language: {language}</span>

          {currentUser?.isLoggedIn && currentUser.studentData && (
            <span className="bg-sky-50 text-sky-800 border border-sky-200 px-2 py-0.5 rounded-full font-mono text-[11px] font-bold">
              Roll: {currentUser.studentData.rollNo} • Att: {currentUser.studentData.attendancePct}%
            </span>
          )}

          {currentUser?.isLoggedIn && currentUser.parentData && (
            <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full font-mono text-[11px] font-bold">
              Ward: {currentUser.parentData.wardRollNo} ({currentUser.parentData.wardName})
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!currentUser?.isLoggedIn && onOpenAuthModal && (
            <button
              onClick={() => onOpenAuthModal('student')}
              className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1"
            >
              <span>SAMVIDH Login</span>
            </button>
          )}

          <button
            id="btn-clear-chat"
            onClick={onClearChat}
            className="flex items-center gap-1 text-slate-500 hover:text-slate-700 px-2 py-1 rounded hover:bg-slate-100 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Chat</span>
          </button>
        </div>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Welcome / Role Introduction */}
        {messages.length <= 1 && (
          <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white rounded-2xl p-5 shadow-md">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                <Sparkles className="w-5 h-5 text-indigo-300" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">
                  Welcome to IARE CampusAI Assistant
                </h3>
                <p className="text-xs text-indigo-100 mt-1 leading-relaxed">
                  Official 24/7 AI guide for Institute of Aeronautical Engineering (Autonomous, NAAC A++). Ask me about SAMVIDH ERP, BuildIT coding, Autumn 2026 exam schedules, PAT placement drives, Bharadwaja aero labs, Dundigal hostel mess menus, bus routes, or circulars.
                </p>
                <div className="mt-4">
                  <span className="text-[11px] font-semibold text-indigo-200 uppercase tracking-wider block mb-2">
                    Popular Inquiries for {userRole.toUpperCase()}:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(ROLE_SUGGESTIONS[userRole] || ROLE_SUGGESTIONS.student).map((prompt, idx) => (
                      <button
                        key={idx}
                        id={`btn-starter-prompt-${idx}`}
                        onClick={() => onSendMessage(prompt)}
                        className="text-left text-xs bg-white/10 hover:bg-white/20 border border-white/15 px-3 py-1.5 rounded-lg text-white transition-colors"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Message Items */}
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          const nlu = msg.nluResult;

          return (
            <div
              key={msg.id}
              id={`msg-bubble-${msg.id}`}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} transition-all`}
            >
              <div className={`flex gap-3 max-w-[90%] sm:max-w-[80%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-xs font-bold text-xs ${
                    isUser ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-white'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-indigo-400" />}
                </div>

                {/* Message Bubble */}
                <div className="flex flex-col space-y-1.5 flex-1">
                  <div
                    className={`rounded-2xl px-4 py-3.5 shadow-xs text-xs sm:text-sm leading-relaxed ${
                      isUser
                        ? 'bg-indigo-600 text-white rounded-tr-none'
                        : 'bg-white border border-slate-200/80 text-slate-800 rounded-tl-none'
                    }`}
                  >
                    {/* Bot Message Header with NLU Intent Badge */}
                    {!isUser && nlu && (
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 mb-2 text-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-slate-900 flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-indigo-600" />
                            CampusAI
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                            {nlu.intentLabel || nlu.intent}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            ({Math.round((nlu.confidence || 0.95) * 100)}% match)
                          </span>
                        </div>

                        {/* NLU Toggle Button */}
                        <button
                          id={`btn-nlu-toggle-${msg.id}`}
                          onClick={() => toggleNlu(msg.id)}
                          className="text-[11px] text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-0.5"
                        >
                          <Code2 className="w-3 h-3" />
                          <span>{showNluDetails[msg.id] ? 'Hide NLU' : 'NLU Inspector'}</span>
                        </button>
                      </div>
                    )}

                    {/* NLU Inspector Details Drawer */}
                    {!isUser && nlu && showNluDetails[msg.id] && (
                      <div className="p-2.5 rounded-lg bg-slate-900 text-slate-200 text-[11px] font-mono mb-3 space-y-1">
                        <div className="text-emerald-400 font-bold">Natural Language Understanding (NLU):</div>
                        <div>• Intent: <span className="text-amber-300">{nlu.intent}</span> ({nlu.intentLabel})</div>
                        <div>• Confidence: <span className="text-cyan-300">{(nlu.confidence * 100).toFixed(1)}%</span></div>
                        <div>
                          • Extracted Entities:{' '}
                          {Object.keys(nlu.entities || {}).length > 0 ? (
                            <span className="text-pink-300">
                              {JSON.stringify(nlu.entities)}
                            </span>
                          ) : (
                            <span className="text-slate-400">None detected</span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Formatted Text Content */}
                    <div className="whitespace-pre-wrap space-y-2">
                      {msg.text}
                    </div>

                    {/* Interactive Action Cards */}
                    {!isUser && msg.actionCards && msg.actionCards.length > 0 && (
                      <ActionCards
                        cards={msg.actionCards}
                        onSelectPrompt={(p) => onSendMessage(p)}
                        onCreateTicketModal={onCreateTicketModal}
                        onRequestKnowledgeModal={onRequestKnowledgeModal}
                      />
                    )}
                  </div>

                  {/* Message Footer / Controls */}
                  <div
                    className={`flex items-center gap-2 px-1 text-[11px] text-slate-400 ${
                      isUser ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>

                    {!isUser && (
                      <div className="flex items-center gap-1.5 ml-2">
                        {/* Audio Speak */}
                        <button
                          id={`btn-speak-${msg.id}`}
                          onClick={() => handleSpeak(msg.id, msg.text)}
                          title="Read out loud"
                          className={`p-1 rounded hover:bg-slate-200 transition-colors ${
                            speakingId === msg.id ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400'
                          }`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>

                        {/* Copy */}
                        <button
                          id={`btn-copy-${msg.id}`}
                          onClick={() => handleCopy(msg.id, msg.text)}
                          title="Copy response"
                          className="p-1 rounded hover:bg-slate-200 text-slate-400 transition-colors"
                        >
                          {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>

                        {/* Thumbs Feedback */}
                        <button
                          id={`btn-like-${msg.id}`}
                          onClick={() => onSendFeedback(msg.id, 'like')}
                          title="Helpful"
                          className="p-1 rounded hover:bg-slate-200 text-slate-400 hover:text-emerald-600 transition-colors"
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                        </button>

                        <button
                          id={`btn-dislike-${msg.id}`}
                          onClick={() => {
                            setFeedbackModalId(msg.id);
                            onSendFeedback(msg.id, 'dislike');
                          }}
                          title="Needs improvement"
                          className="p-1 rounded hover:bg-slate-200 text-slate-400 hover:text-rose-600 transition-colors"
                        >
                          <ThumbsDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Suggested Follow-up Questions Chips */}
                  {!isUser && nlu?.suggestedActions && nlu.suggestedActions.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {nlu.suggestedActions.map((suggestion, sIdx) => (
                        <button
                          key={sIdx}
                          id={`btn-suggestion-${msg.id}-${sIdx}`}
                          onClick={() => onSendMessage(suggestion)}
                          className="text-[11px] font-medium bg-white hover:bg-indigo-50 text-indigo-700 border border-slate-200 hover:border-indigo-300 px-2.5 py-1 rounded-full shadow-2xs transition-colors text-left flex items-center gap-1"
                        >
                          <HelpCircle className="w-3 h-3 text-indigo-500" />
                          <span>{suggestion}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Loading Bubble */}
        {isLoading && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-indigo-400 animate-pulse" />
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-none px-4 py-3 shadow-xs flex items-center gap-2 text-xs text-slate-500">
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce [animation-delay:0.4s]" />
              <span className="ml-1 font-medium">CampusAI is thinking & searching official records...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-slate-200 p-3 sm:p-4">
        {/* Quick Topic Shortcuts */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-1 scrollbar-none text-[11px]">
          <span className="text-slate-400 font-semibold uppercase text-[10px] whitespace-nowrap">Quick Topics:</span>
          <button
            id="quick-topic-links"
            onClick={() => onSendMessage('Provide all official IARE links & portals at one place')}
            className="px-2.5 py-1 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold whitespace-nowrap transition-colors flex items-center gap-1 border border-indigo-200/60"
          >
            <ExternalLink className="w-3 h-3 text-indigo-600" /> All IARE Links
          </button>
          <button
            id="quick-topic-exams"
            onClick={() => onSendMessage('When are the Fall 2026 midterm exams?')}
            className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 whitespace-nowrap transition-colors flex items-center gap-1"
          >
            <Calendar className="w-3 h-3 text-indigo-600" /> Exam Dates
          </button>
          <button
            id="quick-topic-placements"
            onClick={() => onSendMessage('What companies are hiring in campus placement season?')}
            className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 whitespace-nowrap transition-colors flex items-center gap-1"
          >
            <Briefcase className="w-3 h-3 text-emerald-600" /> Placements & CTC
          </button>
          <button
            id="quick-topic-mess"
            onClick={() => onSendMessage("Show me today's hostel mess dining menu")}
            className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 whitespace-nowrap transition-colors flex items-center gap-1"
          >
            <Utensils className="w-3 h-3 text-amber-600" /> Mess Menu
          </button>
          <button
            id="quick-topic-admissions"
            onClick={() => onSendMessage('What are the undergraduate admission steps & scholarships?')}
            className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 whitespace-nowrap transition-colors flex items-center gap-1"
          >
            <GraduationCap className="w-3 h-3 text-blue-600" /> Admissions 2026
          </button>
          <button
            id="quick-topic-ticket"
            onClick={() => onSendMessage('I need to escalate an issue and create a support ticket')}
            className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 whitespace-nowrap transition-colors flex items-center gap-1"
          >
            <Ticket className="w-3 h-3 text-rose-600" /> Create Ticket
          </button>
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          {/* Voice Mic Button */}
          <button
            type="button"
            id="btn-voice-input"
            onClick={toggleVoiceInput}
            title={isListening ? 'Stop listening' : 'Start speaking voice query'}
            className={`p-2.5 rounded-xl border transition-all ${
              isListening
                ? 'bg-rose-500 border-rose-600 text-white animate-pulse shadow-md'
                : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-600'
            }`}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          {/* Text Input */}
          <input
            type="text"
            id="input-chat-query"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder={
              isListening
                ? 'Listening to your voice query...'
                : `Ask CampusAI anything (e.g. "When is the next exam?", "Mess menu today")...`
            }
            className="flex-1 px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
          />

          {/* Send Button */}
          <button
            type="submit"
            id="btn-send-chat"
            disabled={!inputQuery.trim() || isLoading}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl font-medium shadow-xs transition-colors flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Feedback Modal for Dislike */}
      {feedbackModalId && (
        <div
          id="modal-feedback-comment"
          className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50"
        >
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-xl border border-slate-200">
            <h4 className="text-sm font-bold text-slate-900">Help Us Improve CampusAI</h4>
            <p className="text-xs text-slate-500 mt-1">
              Your feedback is automatically logged in our Admin Knowledge Base.
            </p>

            <div className="mt-3 space-y-2">
              <div className="flex flex-wrap gap-1.5 text-xs">
                {['Outdated Timetable', 'Missing Info', 'Incorrect Criteria', 'Needs Human Escalation'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setFeedbackComment((prev) => (prev ? `${prev}, ${tag}` : tag))}
                    className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px]"
                  >
                    + {tag}
                  </button>
                ))}
              </div>

              <textarea
                rows={3}
                placeholder="Optional notes or details..."
                value={feedbackComment}
                onChange={(e) => setFeedbackComment(e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div className="mt-4 flex items-center justify-end gap-2 text-xs">
              <button
                id="btn-cancel-feedback"
                onClick={() => setFeedbackModalId(null)}
                className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg font-medium"
              >
                Skip
              </button>
              <button
                id="btn-submit-feedback"
                onClick={() => {
                  onSendFeedback(feedbackModalId, 'dislike', feedbackComment);
                  setFeedbackModalId(null);
                  setFeedbackComment('');
                }}
                className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold"
              >
                Submit Feedback
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
