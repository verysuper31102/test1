import React, { useState } from 'react';
import { Heart, Globe, PhoneCall, ShieldCheck, AlertTriangle, Send, CheckCircle2, Lock } from 'lucide-react';
import { MIGRANT_CARE_TRANSLATIONS } from '../data/mockData';
import { Language } from '../types';

interface MigrantWorkerCareProps {
  currentLang?: Language;
  onLanguageChange?: (lang: Language) => void;
}

export const MigrantWorkerCare: React.FC<MigrantWorkerCareProps> = ({ currentLang = 'zh-TW', onLanguageChange }) => {
  const [complaintOpen, setComplaintOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [workerName, setWorkerName] = useState('');
  const [workerPhone, setWorkerPhone] = useState('');
  const [workerLang, setWorkerLang] = useState('Indonesian');
  const [issueType, setIssueType] = useState('Salary / Pay Slip');
  const [issueDetail, setIssueDetail] = useState('');

  const t = MIGRANT_CARE_TRANSLATIONS[currentLang] || MIGRANT_CARE_TRANSLATIONS['zh-TW'];

  const handleLangSwitch = (lang: Language) => {
    if (onLanguageChange) {
      onLanguageChange(lang);
    }
  };

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setComplaintOpen(false);
      setWorkerName('');
      setWorkerPhone('');
      setIssueDetail('');
    }, 2500);
  };

  return (
    <section id="migrant-care" className="py-16 bg-white text-slate-900 relative overflow-hidden border-b border-sky-100">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 space-y-10">
        {/* Header & Language Switcher */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-sky-100 pb-8">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-900 text-xs font-bold border border-rose-200">
              <Heart className="w-4 h-4 text-rose-600" />
              移工權益與關懷 ‧ Migrant Worker Welfare
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {t.title}
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm max-w-2xl">
              {t.subtitle}
            </p>
          </div>

          {/* Multi-lingual Language Selector Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-sky-50 p-1.5 rounded-2xl border border-sky-200">
            <button
              onClick={() => handleLangSwitch('zh-TW')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                currentLang === 'zh-TW' ? 'bg-blue-600 text-white' : 'text-slate-700 hover:text-blue-700'
              }`}
            >
              🇹🇼 中文
            </button>
            <button
              onClick={() => handleLangSwitch('en')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                currentLang === 'en' ? 'bg-blue-600 text-white' : 'text-slate-700 hover:text-blue-700'
              }`}
            >
              🇺🇸 English
            </button>
            <button
              onClick={() => handleLangSwitch('id')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                currentLang === 'id' ? 'bg-blue-600 text-white' : 'text-slate-700 hover:text-blue-700'
              }`}
            >
              🇮🇩 Indonesia
            </button>
            <button
              onClick={() => handleLangSwitch('vi')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                currentLang === 'vi' ? 'bg-blue-600 text-white' : 'text-slate-700 hover:text-blue-700'
              }`}
            >
              🇻🇳 Tiếng Việt
            </button>
          </div>
        </div>

        {/* 1955 Direct Emergency Banner */}
        <div className="bg-gradient-to-r from-sky-900 via-sky-800 to-blue-900 text-white rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <PhoneCall className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider">
                1955 24H Toll-Free Protection Hotline / 免費申訴專線
              </span>
              <p className="text-sm sm:text-base font-bold text-white mt-0.5">{t.hotlineBanner}</p>
            </div>
          </div>

          <button
            onClick={() => setComplaintOpen(!complaintOpen)}
            className="w-full sm:w-auto px-5 py-3 bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-bold rounded-xl transition-all shrink-0 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <Lock className="w-4 h-4" />
            {t.complaintButton}
          </button>
        </div>

        {/* Rights Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.rights.map((r, idx) => (
            <div
              key={idx}
              className="bg-sky-50/50 border border-sky-100 rounded-2xl p-6 space-y-3 hover:border-blue-300 transition-colors shadow-2xs"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">{r.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>

        {/* Confidential Complaint Drawer / Form */}
        {complaintOpen && (
          <div className="bg-sky-50/80 border border-sky-200 rounded-2xl p-6 sm:p-8 space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center gap-2 text-rose-700 font-bold text-sm">
              <Lock className="w-4 h-4" />
              秘密求助與問題反饋 (Confidential Worker Assistance Request)
            </div>

            {submitted ? (
              <div className="p-6 bg-white border border-emerald-200 rounded-xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-slate-900 text-base">Request Submitted Confidentiality!</h4>
                <p className="text-xs text-slate-600">
                  Our bilingual advisor will contact you privately within 24 hours. Your information is 100% protected.
                </p>
              </div>
            ) : (
              <form onSubmit={handleComplaintSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold block">Your Name / 姓名 *</label>
                    <input
                      type="text"
                      required
                      placeholder="Name"
                      value={workerName}
                      onChange={(e) => setWorkerName(e.target.value)}
                      className="w-full bg-white border border-sky-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold block">Phone / WhatsApp / 電話 *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Phone or WhatsApp number"
                      value={workerPhone}
                      onChange={(e) => setWorkerPhone(e.target.value)}
                      className="w-full bg-white border border-sky-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold block">Language / 母語 *</label>
                    <select
                      value={workerLang}
                      onChange={(e) => setWorkerLang(e.target.value)}
                      className="w-full bg-white border border-sky-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value="Indonesian">Bahasa Indonesia</option>
                      <option value="Vietnamese">Tiếng Việt</option>
                      <option value="Tagalog">Tagalog / English</option>
                      <option value="Thai">ภาษาไทย</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-700 font-bold block">Issue Category / 問題類別</label>
                  <select
                    value={issueType}
                    onChange={(e) => setIssueType(e.target.value)}
                    className="w-full bg-white border border-sky-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="Salary / Pay Slip">薪資發放與明細核對 (Salary & Pay Slip)</option>
                    <option value="Health / Medical">健康檢查與醫療求助 (Health & Medical)</option>
                    <option value="Labor Conflict">雇主/主管溝通協調 (Employer Communication)</option>
                    <option value="Transfer Employer">合意轉換雇主 (Transfer Employer)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-700 font-bold block">Describe Your Situation / 簡述您的情況</label>
                  <textarea
                    rows={3}
                    placeholder="Write details in your native language..."
                    value={issueDetail}
                    onChange={(e) => setIssueDetail(e.target.value)}
                    className="w-full bg-white border border-sky-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setComplaintOpen(false)}
                    className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-lg flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Submit Privately
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
