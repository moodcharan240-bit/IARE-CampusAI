import React, { useState } from 'react';
import {
  Smartphone,
  MessageCircle,
  Globe,
  Layout,
  X,
  Send,
  Sparkles,
  Bot,
  User,
  CheckCheck
} from 'lucide-react';

interface MultiChannelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSendMessage: (msg: string) => void;
}

export const MultiChannelModal: React.FC<MultiChannelModalProps> = ({
  isOpen,
  onClose,
  onSendMessage,
}) => {
  const [channel, setChannel] = useState<'whatsapp' | 'mobile_app' | 'widget' | 'portal'>('whatsapp');
  const [channelInput, setChannelInput] = useState('');

  if (!isOpen) return null;

  return (
    <div
      id="modal-multi-channel-preview"
      className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in"
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Multi-Channel Deployment Simulator</h3>
              <p className="text-xs text-slate-500">Preview CampusAI conversational experience across client channels</p>
            </div>
          </div>

          <button
            id="btn-close-channel-modal"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Channel Selector Pills */}
        <div className="flex items-center gap-2 pt-4 pb-3 overflow-x-auto scrollbar-none">
          {[
            { id: 'whatsapp', label: 'WhatsApp Campus Bot', icon: MessageCircle },
            { id: 'mobile_app', label: 'Native iOS/Android App', icon: Smartphone },
            { id: 'widget', label: 'Website Floating Widget', icon: Globe },
            { id: 'portal', label: 'Student ERP Portal Embed', icon: Layout },
          ].map((c) => {
            const Icon = c.icon;
            const isSelected = channel === c.id;
            return (
              <button
                key={c.id}
                id={`channel-select-${c.id}`}
                onClick={() => setChannel(c.id as any)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>

        {/* Simulation Frame */}
        <div className="flex-1 min-h-[360px] bg-slate-950 rounded-2xl p-4 flex items-center justify-center overflow-hidden">
          {/* 1. WHATSAPP FRAME */}
          {channel === 'whatsapp' && (
            <div className="w-full max-w-sm bg-[#0b141a] border border-[#202c33] rounded-2xl overflow-hidden shadow-2xl flex flex-col text-slate-200">
              {/* WhatsApp Header */}
              <div className="bg-[#202c33] px-3.5 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-sky-600 flex items-center justify-center font-bold text-white text-xs">
                    IARE
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white flex items-center gap-1">
                      IARE CampusAI Bot <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    </h4>
                    <p className="text-[10px] text-slate-400">Official IARE Dundigal Verified</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Chat Bubbles */}
              <div className="p-3 space-y-2.5 text-xs bg-[#0b141a] min-h-[220px]">
                <div className="bg-[#202c33] rounded-xl p-2.5 max-w-[85%] self-start shadow-xs">
                  <span className="font-semibold text-sky-400 block text-[11px]">CampusAI:</span>
                  <p className="text-slate-100 mt-0.5">
                    Hi Charan! 👋 Welcome to IARE Campus Assistance. Reply with:
                  </p>
                  <div className="mt-2 space-y-1 text-[11px] text-slate-300">
                    <p>1️⃣ *CIE / SEE Timetable & Hall Tickets*</p>
                    <p>2️⃣ *Today's Hostel Mess Menu (Bharadwaja / KC)*</p>
                    <p>3️⃣ *Amazon / Qualcomm PAT Placement Drives*</p>
                  </div>
                  <span className="text-[9px] text-slate-500 float-right mt-1">11:42 AM</span>
                </div>

                <div className="bg-[#005c4b] rounded-xl p-2.5 max-w-[80%] self-end ml-auto shadow-xs text-white">
                  <p>When is AE501 Aerodynamics Midterm exam?</p>
                  <span className="text-[9px] text-emerald-200 float-right mt-1 flex items-center gap-0.5">
                    11:43 AM <CheckCheck className="w-3 h-3 text-cyan-300 inline" />
                  </span>
                </div>

                <div className="bg-[#202c33] rounded-xl p-2.5 max-w-[85%] self-start shadow-xs">
                  <span className="font-semibold text-sky-400 block text-[11px]">CampusAI:</span>
                  <p className="text-slate-100 mt-0.5">
                    🗓️ *AE501 Aerodynamics-II Midterm* is on *Oct 12, 2026* (09:30 AM - 11:30 AM) in Aeronautical Block Room 204.
                  </p>
                  <span className="text-[9px] text-slate-500 float-right mt-1">11:43 AM</span>
                </div>
              </div>

              {/* WhatsApp Input */}
              <div className="bg-[#202c33] p-2 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Type a query (e.g. 1, 2, or ask anything)..."
                  value={channelInput}
                  onChange={(e) => setChannelInput(e.target.value)}
                  className="flex-1 bg-[#2a3942] text-xs text-white px-3 py-1.5 rounded-full focus:outline-none"
                />
                <button
                  onClick={() => {
                    if (channelInput) {
                      onSendMessage(channelInput);
                      onClose();
                    }
                  }}
                  className="w-7 h-7 rounded-full bg-sky-600 text-white flex items-center justify-center shrink-0"
                >
                  <Send className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}

          {/* 2. MOBILE APP FRAME */}
          {channel === 'mobile_app' && (
            <div className="w-full max-w-sm bg-slate-900 border-2 border-slate-700 rounded-3xl overflow-hidden shadow-2xl flex flex-col text-slate-200">
              <div className="bg-slate-800 px-4 py-2 flex items-center justify-between text-xs">
                <span className="font-semibold text-white">IARE SAMVIDH Mobile</span>
                <span className="text-[10px] text-sky-400">v3.2</span>
              </div>
              <div className="p-4 space-y-3 min-h-[220px] text-xs">
                <div className="p-3 bg-sky-950/60 border border-sky-800/60 rounded-xl text-sky-100">
                  <span className="font-bold block text-white mb-1">IARE Voice Assistant Active</span>
                  Tap the microphone anywhere in the app to speak queries about attendance, mess menus, or grades.
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 bg-slate-800/80 rounded-xl text-center">
                    <span className="text-[10px] text-slate-400 block">Attendance</span>
                    <span className="text-sm font-bold text-emerald-400">88.5%</span>
                  </div>
                  <div className="p-2.5 bg-slate-800/80 rounded-xl text-center">
                    <span className="text-[10px] text-slate-400 block">Next Class</span>
                    <span className="text-xs font-bold text-white">AE501 (01:45 PM)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. FLOATING WEB WIDGET */}
          {channel === 'widget' && (
            <div className="w-full max-w-sm bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col text-slate-900 border border-slate-200">
              <div className="bg-sky-600 text-white p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4 text-sky-200" />
                  <span className="text-xs font-bold">IARE CampusAI Floating Widget</span>
                </div>
                <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full">Live</span>
              </div>
              <div className="p-3 space-y-2 min-h-[220px] text-xs bg-slate-50">
                <div className="p-2.5 bg-white border border-slate-200 rounded-xl">
                  Embeddable on any IARE sub-portal or admissions landing page via single-line script tag:
                  <code className="block mt-1.5 p-1.5 bg-slate-900 text-cyan-300 rounded text-[10px] font-mono">
                    &lt;script src="https://iare.ac.in/campusai.js"&gt;&lt;/script&gt;
                  </code>
                </div>
              </div>
            </div>
          )}

          {/* 4. STUDENT ERP PORTAL */}
          {channel === 'portal' && (
            <div className="w-full max-w-md bg-slate-900 rounded-2xl p-4 text-xs text-slate-200 space-y-2 border border-slate-800">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-bold text-white">IARE SAMVIDH ERP & BuildIT Dashboard</span>
                <span className="text-emerald-400 font-mono text-[10px]">SAMVIDH_AUTH_OK</span>
              </div>
              <p className="text-slate-400">
                Context-aware assistant automatically syncs student roll number, BuildIT coding challenge status, CIE attendance %, and bus route passes into Gemini context.
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="mt-4 flex items-center justify-end">
          <button
            id="btn-dismiss-channel-modal"
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-colors"
          >
            Done Previewing
          </button>
        </div>
      </div>
    </div>
  );
};
