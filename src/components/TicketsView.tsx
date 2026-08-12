import React, { useState } from 'react';
import {
  Ticket,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertCircle,
  MessageSquare,
  Send,
  User,
  Building,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SupportTicket, IntentType } from '../types';

interface TicketsViewProps {
  tickets: SupportTicket[];
  onCreateTicket: (ticketData: any) => Promise<void>;
  onReplyTicket: (ticketId: string, replyText: string) => Promise<void>;
  onAskBot: (question: string) => void;
}

export const TicketsView: React.FC<TicketsViewProps> = ({
  tickets,
  onCreateTicket,
  onReplyTicket,
  onAskBot,
}) => {
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(tickets[0] || null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [replyInput, setReplyInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    studentName: 'Charan Mood',
    rollNo: '23951A0589',
    email: 'moodcharan240@gmail.com',
    category: 'exams' as IntentType,
    subject: '',
    description: '',
    priority: 'medium' as const,
  });

  const filteredTickets = tickets.filter((t) => {
    const matchStatus = filterStatus === 'all' || t.status === filterStatus;
    const matchSearch =
      t.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.assignedDepartment.toLowerCase().includes(searchTerm.toLowerCase());
    return matchStatus && matchSearch;
  });

  const handleSubmitNewTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.subject || !formData.description) return;

    await onCreateTicket(formData);
    confetti({ particleCount: 30, spread: 60 });
    setShowCreateModal(false);
    setFormData({
      studentName: 'Charan Mood',
      rollNo: '23951A0589',
      email: 'moodcharan240@gmail.com',
      category: 'exams',
      subject: '',
      description: '',
      priority: 'medium',
    });
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || !replyInput.trim()) return;

    await onReplyTicket(selectedTicket.id, replyInput.trim());
    setReplyInput('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Ticket className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Campus Helpdesk & Support Tickets
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Track issues escalated from CampusAI chatbot or create formal inquiries for examination, fee, or hostel officers.
          </p>
        </div>

        <button
          id="btn-create-new-ticket"
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs shrink-0"
        >
          <Plus className="w-4 h-4" />
          Create Support Ticket
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Tickets List */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs space-y-3">
            {/* Filter & Search */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  id="input-ticket-search"
                  placeholder="Search by ID, subject..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <select
                id="select-ticket-status"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-slate-800 focus:outline-none"
              >
                <option value="all">All Status</option>
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>

            {/* List */}
            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {filteredTickets.length === 0 ? (
                <div className="py-12 text-center text-xs text-slate-400">
                  No support tickets found matching criteria.
                </div>
              ) : (
                filteredTickets.map((t) => {
                  const isSelected = selectedTicket?.id === t.id;
                  return (
                    <button
                      key={t.id}
                      id={`ticket-item-${t.id}`}
                      onClick={() => setSelectedTicket(t)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/50 shadow-xs'
                          : 'border-slate-200 bg-slate-50/40 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className="font-bold text-indigo-700">{t.id}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                            t.status === 'open'
                              ? 'bg-amber-100 text-amber-800'
                              : t.status === 'in_progress'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {t.status.replace('_', ' ')}
                        </span>
                      </div>

                      <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{t.subject}</h4>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{t.description}</p>

                      <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2">
                        <span>{t.assignedDepartment}</span>
                        <span className="font-medium capitalize text-slate-600">{t.priority} Priority</span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Ticket Conversation Thread */}
        <div className="lg:col-span-7">
          {selectedTicket ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs flex flex-col justify-between h-full min-h-[500px]">
              <div>
                {/* Header */}
                <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                        {selectedTicket.id}
                      </span>
                      <span className="text-xs text-slate-400">
                        {new Date(selectedTicket.createdAt).toLocaleDateString()}
                      </span>
                      <span className="text-xs font-semibold px-2 py-0.5 bg-slate-100 text-slate-700 rounded">
                        {selectedTicket.assignedDepartment}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mt-1.5">
                      {selectedTicket.subject}
                    </h3>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                      selectedTicket.status === 'open'
                        ? 'bg-amber-100 text-amber-800'
                        : selectedTicket.status === 'in_progress'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {selectedTicket.status.replace('_', ' ')}
                  </span>
                </div>

                {/* Ticket Details Box */}
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl my-4 text-xs text-slate-700 grid grid-cols-2 gap-2">
                  <div>Student: <strong className="text-slate-900">{selectedTicket.studentName} ({selectedTicket.rollNo})</strong></div>
                  <div>Email: <strong className="text-slate-900">{selectedTicket.email}</strong></div>
                  <div>Category: <strong className="text-slate-900 capitalize">{selectedTicket.category}</strong></div>
                  <div>Priority: <strong className="text-slate-900 capitalize">{selectedTicket.priority}</strong></div>
                </div>

                {/* Messages Thread */}
                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {selectedTicket.messages.map((m) => (
                    <div
                      key={m.id}
                      className={`p-3 rounded-xl text-xs ${
                        m.sender === 'student'
                          ? 'bg-indigo-50/60 border border-indigo-100 text-indigo-950 ml-6'
                          : m.sender === 'bot'
                          ? 'bg-amber-50/60 border border-amber-100 text-amber-950'
                          : 'bg-slate-100 border border-slate-200 text-slate-900 mr-6'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold mb-1 text-[11px]">
                        <span>{m.senderName}</span>
                        <span className="text-slate-400 font-normal">
                          {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="leading-relaxed">{m.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reply Box */}
              <div className="pt-4 border-t border-slate-100 mt-4">
                <form onSubmit={handleSendReply} className="flex items-center gap-2">
                  <input
                    type="text"
                    id="input-ticket-reply"
                    value={replyInput}
                    onChange={(e) => setReplyInput(e.target.value)}
                    placeholder="Type reply or inquiry update to student..."
                    className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    type="submit"
                    id="btn-send-ticket-reply"
                    disabled={!replyInput.trim()}
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Reply</span>
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-xs text-slate-400">
              Select a ticket on the left to view details and response thread.
            </div>
          )}
        </div>
      </div>

      {/* Create Ticket Modal */}
      {showCreateModal && (
        <div
          id="modal-create-ticket"
          className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900">
              Submit Formal Campus Support Ticket
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Your inquiry will be routed to the respective department officer with automated SLA tracking.
            </p>

            <form onSubmit={handleSubmitNewTicket} className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Student / Requester Name</label>
                  <input
                    type="text"
                    required
                    value={formData.studentName}
                    onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Roll / Employee Number</label>
                  <input
                    type="text"
                    value={formData.rollNo}
                    onChange={(e) => setFormData({ ...formData, rollNo: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as IntentType })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  >
                    <option value="exams">Examinations & Timetable</option>
                    <option value="placements">Placements & CDC</option>
                    <option value="admissions">Admissions & Counseling</option>
                    <option value="hostels">Hostels & Dining Mess</option>
                    <option value="fees_scholarships">Fee Receipts & Scholarships</option>
                    <option value="facilities">Wi-Fi & IT Infrastructure</option>
                    <option value="general">Other Department Query</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  >
                    <option value="low">Low (Standard SLA 24h)</option>
                    <option value="medium">Medium (Standard SLA 12h)</option>
                    <option value="high">High (Standard SLA 4h)</option>
                    <option value="urgent">Urgent (Exam/Fee Deadline)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Subject</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hall ticket barcode missing for CS601"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Detailed Description</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Explain the specific issue, course codes, dates, or assistance required..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"
                />
              </div>

              <div className="mt-6 flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  id="btn-cancel-ticket-modal"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="btn-submit-ticket-form"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors"
                >
                  Submit Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
