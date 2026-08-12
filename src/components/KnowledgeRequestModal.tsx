import React, { useState } from 'react';
import {
  X,
  Send,
  FileQuestion,
  Calendar,
  BookOpen,
  FileText,
  Briefcase,
  CheckCircle2,
  Sparkles,
  Building2,
  User,
  Hash
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { KnowledgeRequest } from '../types';

interface KnowledgeRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitRequest: (req: {
    studentName: string;
    rollNo: string;
    requestedType: 'timetable' | 'guideline' | 'circular' | 'placement' | 'general_doc';
    topic: string;
    department: string;
    notes?: string;
  }) => Promise<void>;
  initialType?: 'timetable' | 'guideline' | 'circular' | 'placement' | 'general_doc';
  initialTopic?: string;
}

export const KnowledgeRequestModal: React.FC<KnowledgeRequestModalProps> = ({
  isOpen,
  onClose,
  onSubmitRequest,
  initialType = 'timetable',
  initialTopic = '',
}) => {
  const [requestedType, setRequestedType] = useState<'timetable' | 'guideline' | 'circular' | 'placement' | 'general_doc'>(initialType);
  const [topic, setTopic] = useState(initialTopic);
  const [department, setDepartment] = useState('Department of CSE');
  const [studentName, setStudentName] = useState('Charan Mood');
  const [rollNo, setRollNo] = useState('23951A0589');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsSubmitting(true);
    try {
      await onSubmitRequest({
        studentName,
        rollNo,
        requestedType,
        topic: topic.trim(),
        department,
        notes: notes.trim(),
      });
      setIsSuccess(true);
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        setTopic('');
        setNotes('');
      }, 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const typeOptions = [
    { id: 'timetable', label: 'Exam / Class Timetable', icon: Calendar, desc: 'CIE Midterm, SEE, Lab & Makeup Schedules' },
    { id: 'guideline', label: 'Academic Guideline / Regulation', icon: BookOpen, desc: 'AR23/24 Rules, Attendance, Condonation, Honors' },
    { id: 'circular', label: 'Official Circular / Notice', icon: FileText, desc: 'Departmental orders, fee circulars, event memos' },
    { id: 'placement', label: 'PAT Placement Drive Info', icon: Briefcase, desc: 'Company criteria, CTC slabs, coding cutoff' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-100 relative animate-in fade-in zoom-in-95 duration-200">
        <button
          id="btn-close-knowledge-request"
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
            <h3 className="text-xl font-bold text-slate-900">Request Sent to Admin!</h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Your request for <strong>"{topic}"</strong> has been queued for IARE administrators and Examination Branch officers. Once uploaded, the AI will notify you instantly!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-2 bg-sky-100 text-sky-700 rounded-xl">
                  <FileQuestion className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Request Missing Timetable or Guideline</h3>
                  <p className="text-xs text-slate-500">
                    Submit a query to IARE administrators to upload an official schedule or regulation.
                  </p>
                </div>
              </div>
            </div>

            {/* Document Type Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">What document are you asking for?</label>
              <div className="grid grid-cols-2 gap-2">
                {typeOptions.map((item) => {
                  const Icon = item.icon;
                  const isSelected = requestedType === item.id;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setRequestedType(item.id as any)}
                      className={`p-3 rounded-2xl text-left border transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-sky-500 bg-sky-50/70 text-sky-900 ring-2 ring-sky-400/30'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className={`w-4 h-4 ${isSelected ? 'text-sky-600' : 'text-slate-500'}`} />
                        <span className="text-xs font-bold">{item.label}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-tight">{item.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Topic Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                <span>Specific Topic / Course / Regulation Name <span className="text-rose-500">*</span></span>
                <span className="text-[10px] font-normal text-slate-400">e.g. 3rd Year CIE-2 Midterm Timetable</span>
              </label>
              <input
                type="text"
                required
                id="input-req-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. B.Tech Aeronautical 5th Sem Aerodynamics-II Lab SEE Schedule"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all font-medium"
              />
            </div>

            {/* Student Info & Department */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-slate-400" /> Department / Branch
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="Department of Aeronautical Engineering">Aeronautical Engineering (AE)</option>
                  <option value="Department of CSE">Computer Science & Engg (CSE)</option>
                  <option value="Department of CSE (AI & ML)">CSE (AI & ML)</option>
                  <option value="Department of CSE (Data Science)">CSE (Data Science)</option>
                  <option value="Department of ECE">Electronics & Comm (ECE)</option>
                  <option value="Department of EEE">Electrical & Electronics (EEE)</option>
                  <option value="Department of Mechanical Engineering">Mechanical Engineering (ME)</option>
                  <option value="Department of Civil Engineering">Civil Engineering (CE)</option>
                  <option value="Examination Branch (CoE)">Examination Branch (CoE)</option>
                  <option value="Placement & Training (PAT) Cell">PAT Placement Cell</option>
                  <option value="Hostel Administration">Hostel Administration</option>
                  <option value="Dean of Academic Affairs">Dean of Academic Affairs</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                  <Hash className="w-3.5 h-3.5 text-slate-400" /> Student Roll Number
                </label>
                <input
                  type="text"
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                  placeholder="e.g. 23951A0589"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            {/* Additional Notes */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Additional Details / Remarks</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Mention semester, specific subject code, or deadline if urgent..."
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !topic.trim()}
                id="btn-submit-knowledge-request"
                className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-sky-600/20"
              >
                {isSubmitting ? (
                  <span>Sending Request...</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" /> Submit to College Admin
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
