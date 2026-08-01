import React, { useState } from 'react';
import { MessageSquare, Phone, Calculator, ChevronUp, X, ShieldCheck } from 'lucide-react';

interface FloatingContactProps {
  onNavigate: (sectionId: string) => void;
}

export const FloatingContact: React.FC<FloatingContactProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3">
      {isOpen && (
        <div className="bg-white text-slate-900 rounded-2xl border border-sky-100 shadow-xl p-4 space-y-2.5 text-xs w-64 animate-in slide-in-from-bottom duration-200">
          <div className="flex items-center justify-between border-b border-sky-100 pb-2">
            <span className="font-bold text-blue-900 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              即時諮詢管道
            </span>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>

          <a
            href="tel:0225683288"
            className="p-2.5 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold flex items-center gap-2 text-white transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>免費專線 (02) 2568-3288</span>
          </a>

          <a
            href="https://line.me"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 bg-emerald-600 hover:bg-emerald-700 rounded-xl font-bold flex items-center gap-2 text-white transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>加入 LINE 官方客服</span>
          </a>

          <button
            onClick={() => {
              onNavigate('calculator');
              setIsOpen(false);
            }}
            className="w-full p-2.5 bg-sky-50 hover:bg-sky-100 rounded-xl font-bold flex items-center gap-2 text-blue-900 transition-colors border border-sky-200 cursor-pointer"
          >
            <Calculator className="w-4 h-4 text-amber-600" />
            <span>移工配額線上試算</span>
          </button>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-blue-700 hover:bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-all cursor-pointer border-2 border-white/20 hover:scale-105 active:scale-95"
        aria-label="開啟即時聯絡清單"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>
    </div>
  );
};
