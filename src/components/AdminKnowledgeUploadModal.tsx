import React, { useState, useEffect } from 'react';
import {
  X,
  UploadCloud,
  Calendar,
  BookOpen,
  FileText,
  Briefcase,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  Eye,
  FileCheck,
  Building2,
  Clock,
  MapPin,
  Tag
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CampusGuideline, ExamScheduleItem, KnowledgeRequest } from '../types';

interface AdminKnowledgeUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadGuideline: (guideline: any) => Promise<void>;
  onUploadExam: (exam: any) => Promise<void>;
  onAddFaq?: (faq: any) => Promise<void>;
  pendingRequests?: KnowledgeRequest[];
  initialType?: 'guideline' | 'timetable' | 'circular' | 'placement';
  resolvedRequestId?: string | null;
  prefillTitle?: string;
}

export const AdminKnowledgeUploadModal: React.FC<AdminKnowledgeUploadModalProps> = ({
  isOpen,
  onClose,
  onUploadGuideline,
  onUploadExam,
  onAddFaq,
  pendingRequests = [],
  initialType = 'guideline',
  resolvedRequestId = null,
  prefillTitle,
}) => {
  const [docType, setDocType] = useState<'guideline' | 'timetable' | 'circular'>(
    initialType === 'timetable' ? 'timetable' : 'guideline'
  );
  const [targetRequestId, setTargetRequestId] = useState<string>(resolvedRequestId || '');
  const [uploadMode, setUploadMode] = useState<'manual' | 'ai_paste'>('manual');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAiParsing, setIsAiParsing] = useState(false);
  const [rawTextToParse, setRawTextToParse] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Guideline Form State
  const [guidelineData, setGuidelineData] = useState({
    title: prefillTitle || '',
    code: '',
    category: 'Academic Regulations',
    effectiveYear: '2026-2027',
    department: 'Dean of Academic Affairs',
    summary: '',
    keyPointsText: '',
    fullText: '',
    pdfUrl: 'https://iare.ac.in/academic-regulations',
    tagsText: 'Autonomous, Regulations, IARE',
  });

  // Timetable / Exam Form State
  const [examData, setExamData] = useState({
    courseCode: 'AE501',
    courseName: prefillTitle || 'Aerodynamics II & Flight Dynamics',
    examType: 'CIE Midterm-1',
    department: 'Aeronautical Engineering',
    semester: '5',
    date: '2026-10-14',
    time: '09:30 AM - 12:30 PM',
    roomVenue: 'Sarvepalli Radhakrishnan Block (Room 302)',
    facultyInCharge: 'Dr. V. R. K. Prasad (CoE Office)',
  });

  // Sync selected request if provided
  useEffect(() => {
    if (resolvedRequestId) {
      setTargetRequestId(resolvedRequestId);
      const matched = pendingRequests.find((r) => r.id === resolvedRequestId);
      if (matched) {
        if (matched.requestedType === 'timetable') {
          setDocType('timetable');
          setExamData((prev) => ({ ...prev, courseName: matched.topic }));
        } else {
          setDocType('guideline');
          setGuidelineData((prev) => ({ ...prev, title: matched.topic, department: matched.department || prev.department }));
        }
      }
    } else if (prefillTitle) {
      if (initialType === 'timetable') {
        setExamData((prev) => ({ ...prev, courseName: prefillTitle }));
      } else {
        setGuidelineData((prev) => ({ ...prev, title: prefillTitle }));
      }
    }
  }, [resolvedRequestId, prefillTitle, pendingRequests, initialType]);

  if (!isOpen) return null;

  // Handle AI Auto-Parser
  const handleAiParse = async () => {
    if (!rawTextToParse.trim()) return;
    setIsAiParsing(true);

    try {
      const res = await fetch('/api/admin/ai-parse-document', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          docType,
          rawText: rawTextToParse,
        }),
      });

      const data = await res.json();
      if (data.success && data.parsed) {
        const p = data.parsed;
        if (docType === 'guideline') {
          setGuidelineData({
            title: p.title || guidelineData.title,
            code: p.code || guidelineData.code,
            category: p.category || guidelineData.category,
            effectiveYear: p.effectiveYear || guidelineData.effectiveYear,
            department: p.department || guidelineData.department,
            summary: p.summary || guidelineData.summary,
            keyPointsText: Array.isArray(p.keyPoints) ? p.keyPoints.join('\n') : guidelineData.keyPointsText,
            fullText: rawTextToParse,
            pdfUrl: guidelineData.pdfUrl,
            tagsText: Array.isArray(p.tags) ? p.tags.join(', ') : guidelineData.tagsText,
          });
        } else if (docType === 'timetable') {
          if (p.examsList && p.examsList.length > 0) {
            const first = p.examsList[0];
            setExamData({
              courseCode: first.courseCode || examData.courseCode,
              courseName: first.courseName || examData.courseName,
              examType: first.examType || examData.examType,
              department: first.department || examData.department,
              semester: first.semester ? String(first.semester) : examData.semester,
              date: first.date || examData.date,
              time: first.time || examData.time,
              roomVenue: first.roomVenue || examData.roomVenue,
              facultyInCharge: examData.facultyInCharge,
            });
          } else {
            setExamData((prev) => ({
              ...prev,
              courseName: p.title || prev.courseName,
            }));
          }
        }
        setUploadMode('manual');
        confetti({ particleCount: 30, spread: 50 });
      }
    } catch (err) {
      console.error('Failed to AI parse document:', err);
    } finally {
      setIsAiParsing(false);
    }
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (docType === 'guideline') {
        if (!guidelineData.title || !guidelineData.summary) return;
        await onUploadGuideline({
          title: guidelineData.title,
          code: guidelineData.code || `IARE-${Date.now().toString().slice(-4)}`,
          category: guidelineData.category,
          effectiveYear: guidelineData.effectiveYear,
          department: guidelineData.department,
          summary: guidelineData.summary,
          keyPoints: guidelineData.keyPointsText
            .split('\n')
            .map((p) => p.trim())
            .filter(Boolean),
          fullText: guidelineData.fullText || guidelineData.summary,
          pdfUrl: guidelineData.pdfUrl,
          tags: guidelineData.tagsText
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean),
          resolvedRequestId: targetRequestId || undefined,
        });
      } else if (docType === 'timetable') {
        if (!examData.courseCode || !examData.courseName) return;
        await onUploadExam({
          courseCode: examData.courseCode,
          courseName: examData.courseName,
          examType: examData.examType,
          department: examData.department,
          semester: Number(examData.semester) || 5,
          date: examData.date,
          time: examData.time,
          roomVenue: examData.roomVenue,
          facultyInCharge: examData.facultyInCharge,
          resolvedRequestId: targetRequestId || undefined,
        });
      }

      setIsSuccess(true);
      confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 1800);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 relative my-8 animate-in fade-in zoom-in-95 duration-200">
        <button
          id="btn-close-admin-upload"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {isSuccess ? (
          <div className="py-12 text-center space-y-3">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Knowledge Successfully Published!</h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              The new {docType} is now live in the <strong>IARE Knowledge Base</strong> and instantly indexed into the Gemini AI Chatbot brain.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2">
                <span className="p-2 bg-indigo-100 text-indigo-700 rounded-xl">
                  <UploadCloud className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Admin Knowledge & Document Studio</h3>
                  <p className="text-xs text-slate-500">
                    Upload official academic regulations, exam timetables, or resolve student knowledge requests.
                  </p>
                </div>
              </div>
            </div>

            {/* Doc Type Selector */}
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              {[
                { id: 'guideline', label: 'Academic Guideline / Policy', icon: BookOpen },
                { id: 'timetable', label: 'Exam / Class Timetable', icon: Calendar },
              ].map((tab) => {
                const Icon = tab.icon;
                const isSelected = docType === tab.id;
                return (
                  <button
                    type="button"
                    key={tab.id}
                    onClick={() => setDocType(tab.id as any)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}

              <div className="ml-auto flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setUploadMode('manual')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                    uploadMode === 'manual' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
                  }`}
                >
                  Form Mode
                </button>
                <button
                  type="button"
                  onClick={() => setUploadMode('ai_paste')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors flex items-center gap-1 ${
                    uploadMode === 'ai_paste' ? 'bg-indigo-600 text-white shadow-2xs' : 'text-indigo-600'
                  }`}
                >
                  <Sparkles className="w-3 h-3" /> AI Smart Parse
                </button>
              </div>
            </div>

            {/* Link to Pending Knowledge Request if any */}
            {pendingRequests.length > 0 && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-1.5 text-amber-900 font-medium">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Fulfill a student knowledge request?</span>
                </div>
                <select
                  value={targetRequestId}
                  onChange={(e) => {
                    setTargetRequestId(e.target.value);
                    const matched = pendingRequests.find((r) => r.id === e.target.value);
                    if (matched) {
                      if (matched.requestedType === 'timetable') {
                        setDocType('timetable');
                        setExamData((prev) => ({ ...prev, courseName: matched.topic }));
                      } else {
                        setDocType('guideline');
                        setGuidelineData((prev) => ({ ...prev, title: matched.topic, department: matched.department }));
                      }
                    }
                  }}
                  className="px-2.5 py-1 bg-white border border-amber-300 rounded-lg text-xs text-amber-950 font-semibold focus:outline-none"
                >
                  <option value="">-- None (Standalone Document) --</option>
                  {pendingRequests.map((r) => (
                    <option key={r.id} value={r.id}>
                      [{r.requestedType.toUpperCase()}] {r.topic.slice(0, 35)}... ({r.studentName})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* AI PASTE & PARSE MODE */}
            {uploadMode === 'ai_paste' && (
              <div className="space-y-3 bg-indigo-50/60 p-4 rounded-2xl border border-indigo-100">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-indigo-900 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                    Paste Raw Notice / PDF Text / Circular:
                  </span>
                  <span className="text-[10px] text-indigo-600">Gemini will auto-structure into fields</span>
                </div>
                <textarea
                  rows={6}
                  value={rawTextToParse}
                  onChange={(e) => setRawTextToParse(e.target.value)}
                  placeholder={`Paste circular or notice text here, e.g.:\n"INSTITUTE OF AERONAUTICAL ENGINEERING\nACADEMIC CALENDAR 2026-27 - UG-24 REGULATIONS\nAttendance Requirement: Minimum 75% attendance is required. Students below 65% are detained..."`}
                  className="w-full p-3 bg-white border border-indigo-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-[11px]"
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleAiParse}
                    disabled={isAiParsing || !rawTextToParse.trim()}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
                  >
                    {isAiParsing ? (
                      <span>AI Parsing Document...</span>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" /> Auto-Extract & Fill Form
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* MANUAL FORM: GUIDELINE MODE */}
            {uploadMode === 'manual' && docType === 'guideline' && (
              <div className="space-y-3.5 max-h-[50vh] overflow-y-auto pr-1">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      Document Title <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={guidelineData.title}
                      onChange={(e) => setGuidelineData({ ...guidelineData, title: e.target.value })}
                      placeholder="e.g. UG-24 Autonomous Academic Regulations"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Ref Code</label>
                    <input
                      type="text"
                      value={guidelineData.code}
                      onChange={(e) => setGuidelineData({ ...guidelineData, code: e.target.value })}
                      placeholder="e.g. IARE-UG24-ACAD"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Category</label>
                    <select
                      value={guidelineData.category}
                      onChange={(e) => setGuidelineData({ ...guidelineData, category: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Academic Regulations">Academic Regulations</option>
                      <option value="Attendance & Condonation">Attendance & Condonation</option>
                      <option value="Examination & Grading">Examination & Grading</option>
                      <option value="Placements & Internships">Placements & Internships</option>
                      <option value="Hostel & Discipline">Hostel & Discipline</option>
                      <option value="Anti-Ragging">Anti-Ragging Policy</option>
                      <option value="Library & Labs">Library & Aero Labs</option>
                      <option value="Fee & Scholarships">Fee & Scholarships</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Department</label>
                    <input
                      type="text"
                      value={guidelineData.department}
                      onChange={(e) => setGuidelineData({ ...guidelineData, department: e.target.value })}
                      placeholder="e.g. Examination Branch (CoE)"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Effective Batch</label>
                    <input
                      type="text"
                      value={guidelineData.effectiveYear}
                      onChange={(e) => setGuidelineData({ ...guidelineData, effectiveYear: e.target.value })}
                      placeholder="2026-2027"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    Executive Summary / Core Rule <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={guidelineData.summary}
                    onChange={(e) => setGuidelineData({ ...guidelineData, summary: e.target.value })}
                    placeholder="Clear 2-3 sentence overview that the AI will quote to students..."
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                    <span>Key Regulatory Points (One per line)</span>
                    <span className="text-[10px] text-slate-400">Shown as checklist items</span>
                  </label>
                  <textarea
                    rows={3}
                    value={guidelineData.keyPointsText}
                    onChange={(e) => setGuidelineData({ ...guidelineData, keyPointsText: e.target.value })}
                    placeholder={`• 75% minimum aggregate attendance required\n• Condonation fee ₹1,500 for 65%-74.9%\n• Medical certificates must be certified by civil surgeon`}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-[11px]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Official PDF Download URL</label>
                    <input
                      type="url"
                      value={guidelineData.pdfUrl}
                      onChange={(e) => setGuidelineData({ ...guidelineData, pdfUrl: e.target.value })}
                      placeholder="https://iare.ac.in/sites/default/files/..."
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Tags (comma separated)</label>
                    <input
                      type="text"
                      value={guidelineData.tagsText}
                      onChange={(e) => setGuidelineData({ ...guidelineData, tagsText: e.target.value })}
                      placeholder="Autonomous, Attendance, CGPA, SAMVIDH"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* MANUAL FORM: TIMETABLE MODE */}
            {uploadMode === 'manual' && docType === 'timetable' && (
              <div className="space-y-3.5 max-h-[50vh] overflow-y-auto pr-1">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      Course Code <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={examData.courseCode}
                      onChange={(e) => setExamData({ ...examData, courseCode: e.target.value })}
                      placeholder="e.g. CS502 / AE501"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-bold"
                    />
                  </div>
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      Course / Subject Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={examData.courseName}
                      onChange={(e) => setExamData({ ...examData, courseName: e.target.value })}
                      placeholder="e.g. Design & Analysis of Algorithms"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Exam Type</label>
                    <select
                      value={examData.examType}
                      onChange={(e) => setExamData({ ...examData, examType: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="CIE Midterm-1">CIE Midterm-1</option>
                      <option value="CIE Midterm-2">CIE Midterm-2</option>
                      <option value="Semester End Exam (SEE)">Semester End Exam (SEE)</option>
                      <option value="Lab Practical Exam">Lab Practical Exam</option>
                      <option value="Supplementary / Makeup">Supplementary / Makeup</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Department</label>
                    <select
                      value={examData.department}
                      onChange={(e) => setExamData({ ...examData, department: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Aeronautical Engineering">Aeronautical (AE)</option>
                      <option value="Computer Science & Engg">CSE</option>
                      <option value="CSE (AI & ML)">CSE (AI & ML)</option>
                      <option value="CSE (Data Science)">CSE (Data Science)</option>
                      <option value="ECE">ECE</option>
                      <option value="EEE">EEE</option>
                      <option value="Mechanical Engg">Mechanical</option>
                      <option value="Civil Engg">Civil</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Semester</label>
                    <select
                      value={examData.semester}
                      onChange={(e) => setExamData({ ...examData, semester: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                        <option key={s} value={s}>
                          Semester {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Exam Date</label>
                    <input
                      type="date"
                      required
                      value={examData.date}
                      onChange={(e) => setExamData({ ...examData, date: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Timing Shift</label>
                    <input
                      type="text"
                      value={examData.time}
                      onChange={(e) => setExamData({ ...examData, time: e.target.value })}
                      placeholder="09:30 AM - 12:30 PM"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Room / Venue Block</label>
                    <input
                      type="text"
                      value={examData.roomVenue}
                      onChange={(e) => setExamData({ ...examData, roomVenue: e.target.value })}
                      placeholder="e.g. Sarvepalli Radhakrishnan Block Room 302"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Faculty In-Charge / Panel</label>
                    <input
                      type="text"
                      value={examData.facultyInCharge}
                      onChange={(e) => setExamData({ ...examData, facultyInCharge: e.target.value })}
                      placeholder="Dr. S. K. Murthy (CoE Panel)"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Actions */}
            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                id="btn-confirm-admin-upload"
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-indigo-600/20"
              >
                {isSubmitting ? (
                  <span>Publishing Knowledge...</span>
                ) : (
                  <>
                    <FileCheck className="w-3.5 h-3.5" /> Publish to Live AI & Portal
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
