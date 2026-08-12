import React, { useState, useEffect } from 'react';
import {
  FileText,
  Sparkles,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Clock,
  Send,
  MessageSquare,
  Upload,
  RefreshCw,
  Copy,
  Check,
  User,
  Building
} from 'lucide-react';
import { CircularNotice } from '../types';

interface CircularSummarizerProps {
  circulars: CircularNotice[];
  selectedCircularId?: string | null;
  onAskInChat: (question: string) => void;
}

export const CircularSummarizer: React.FC<CircularSummarizerProps> = ({
  circulars,
  selectedCircularId,
  onAskInChat,
}) => {
  const [activeCircularId, setActiveCircularId] = useState<string>(
    selectedCircularId || (circulars[0]?.id ?? '')
  );
  const [customText, setCustomText] = useState('');
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summaryData, setSummaryData] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  // Sync selected circular
  useEffect(() => {
    if (selectedCircularId) {
      setActiveCircularId(selectedCircularId);
      setIsCustomMode(false);
    }
  }, [selectedCircularId]);

  const activeNotice = circulars.find((c) => c.id === activeCircularId);

  // Auto load pre-computed summary or trigger on change
  useEffect(() => {
    if (!isCustomMode && activeNotice?.summary) {
      setSummaryData(activeNotice.summary);
    }
  }, [activeNotice, isCustomMode]);

  const handleRunSummary = async () => {
    setIsSummarizing(true);
    try {
      const payload = isCustomMode
        ? { circularText: customText, title: 'Custom Uploaded Campus Notice' }
        : { circularId: activeCircularId, title: activeNotice?.title };

      const res = await fetch('/api/summarize-circular', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success && data.summary) {
        setSummaryData(data.summary);
      }
    } catch (err) {
      console.error('Error summarizing circular:', err);
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleCopySummary = () => {
    if (!summaryData) return;
    const text = `EXECUTIVE SUMMARY: ${summaryData.overview}\n\nDEADLINES:\n${summaryData.keyDeadlines.map((d: string) => `- ${d}`).join('\n')}\n\nACTION ITEMS:\n${summaryData.actionItems.map((a: string) => `[ ] ${a}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                <FileText className="w-4 h-4" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                AI Campus Circular & Notice Summarizer
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-xl">
              Extract key deadlines, student action items, and executive briefings from official university circulars, academic notices, and exam notifications.
            </p>
          </div>

          {/* Mode Switch */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl shrink-0">
            <button
              id="btn-mode-official"
              onClick={() => {
                setIsCustomMode(false);
                if (activeNotice?.summary) setSummaryData(activeNotice.summary);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                !isCustomMode
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Official Circulars
            </button>
            <button
              id="btn-mode-custom"
              onClick={() => {
                setIsCustomMode(true);
                setSummaryData(null);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                isCustomMode
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Paste / Custom Text
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Source Notice */}
        <div className="lg:col-span-5 space-y-4">
          {!isCustomMode ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs space-y-3">
              <label className="text-xs font-bold text-slate-700 block">
                Select Official Notice:
              </label>
              <div className="space-y-2">
                {circulars.map((circ) => {
                  const isSelected = circ.id === activeCircularId;
                  return (
                    <button
                      key={circ.id}
                      id={`btn-select-circ-${circ.id}`}
                      onClick={() => {
                        setActiveCircularId(circ.id);
                        if (circ.summary) setSummaryData(circ.summary);
                      }}
                      className={`w-full text-left p-3 rounded-xl border transition-all ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/50 shadow-2xs'
                          : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                        <span className="font-semibold text-slate-700">{circ.circularNo}</span>
                        <span>{circ.date}</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-900 line-clamp-2">{circ.title}</h4>
                      <div className="flex items-center justify-between mt-2 text-[11px]">
                        <span className="text-slate-500">{circ.department}</span>
                        <span className="font-bold text-indigo-700 uppercase text-[10px]">{circ.urgency}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Raw Preview Box */}
              {activeNotice && (
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-700">Official Notice Text:</span>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-700 max-h-56 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                    {activeNotice.rawContent}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Custom Paste Mode */
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-3">
              <label className="text-xs font-bold text-slate-700 block">
                Paste Campus Notice / Announcement Content:
              </label>
              <textarea
                rows={12}
                id="textarea-custom-circular"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Paste the official circular, email notice, or policy text here to extract deadlines and student action items..."
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:bg-white focus:outline-none leading-relaxed"
              />

              <button
                id="btn-run-custom-summary"
                disabled={!customText.trim() || isSummarizing}
                onClick={handleRunSummary}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
              >
                {isSummarizing ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    AI Analyzing Document...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Generate AI Summary
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Right Column: AI Structured Summary */}
        <div className="lg:col-span-7">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-5 h-full flex flex-col justify-between">
            <div>
              {/* Summary Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <h3 className="text-sm font-bold text-slate-900">
                    CampusAI Executive Briefing
                  </h3>
                </div>

                {summaryData && (
                  <button
                    id="btn-copy-summary"
                    onClick={handleCopySummary}
                    className="text-xs text-slate-500 hover:text-slate-800 font-medium flex items-center gap-1"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Summary'}</span>
                  </button>
                )}
              </div>

              {/* Summary Body */}
              {isSummarizing ? (
                <div className="py-16 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="w-10 h-10 rounded-full border-3 border-indigo-600 border-t-transparent animate-spin" />
                  <p className="text-xs font-semibold text-slate-700">
                    Gemini 3.6 Flash is extracting key milestones & requirements...
                  </p>
                </div>
              ) : summaryData ? (
                <div className="space-y-4 pt-4">
                  {/* Overview */}
                  <div className="p-4 bg-indigo-50/50 border border-indigo-100 rounded-xl">
                    <span className="text-xs font-bold text-indigo-900 block mb-1">
                      📌 Executive Overview
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      {summaryData.overview}
                    </p>
                  </div>

                  {/* Deadlines Timeline */}
                  {summaryData.keyDeadlines && summaryData.keyDeadlines.length > 0 && (
                    <div className="p-4 bg-rose-50/40 border border-rose-100 rounded-xl">
                      <span className="text-xs font-bold text-rose-900 flex items-center gap-1.5 mb-2">
                        <Clock className="w-3.5 h-3.5 text-rose-600" />
                        Critical Dates & Deadlines
                      </span>
                      <ul className="space-y-1.5">
                        {summaryData.keyDeadlines.map((deadline: string, idx: number) => (
                          <li key={idx} className="text-xs text-slate-800 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                            <span>{deadline}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Action Checklist */}
                  {summaryData.actionItems && summaryData.actionItems.length > 0 && (
                    <div className="p-4 bg-emerald-50/40 border border-emerald-100 rounded-xl">
                      <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5 mb-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Mandatory Action Checklist for Students
                      </span>
                      <ul className="space-y-2">
                        {summaryData.actionItems.map((action: string, idx: number) => (
                          <li key={idx} className="text-xs text-slate-800 flex items-start gap-2">
                            <input
                              type="checkbox"
                              id={`chk-action-${idx}`}
                              className="mt-0.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                            />
                            <span>{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Contact Person */}
                  {summaryData.contactPerson && (
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs flex items-center gap-2 text-slate-700">
                      <User className="w-4 h-4 text-slate-400" />
                      <span>In-Charge: <strong>{summaryData.contactPerson}</strong></span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-16 text-center text-slate-400 text-xs">
                  Select a circular or paste text on the left and click "Generate AI Summary".
                </div>
              )}
            </div>

            {/* Bottom Actions: Ask Bot */}
            {summaryData && (
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500">Have questions about this notice?</span>
                <button
                  id="btn-ask-about-circular"
                  onClick={() =>
                    onAskInChat(
                      `I have questions regarding "${activeNotice?.title || 'this circular'}". Can you clarify the deadlines and fee penalties?`
                    )
                  }
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Ask CampusAI in Chat
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
