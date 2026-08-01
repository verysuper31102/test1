import React from 'react';
import { ShieldCheck, Award, FileCheck, CheckCircle2, X, ExternalLink, Lock } from 'lucide-react';
import { COMPANY_LICENSE } from '../data/mockData';

interface LicenseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LicenseModal: React.FC<LicenseModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden border border-sky-100 animate-in fade-in zoom-in duration-200 my-8">
        {/* Modal Header */}
        <div className="bg-sky-900 text-white p-6 sm:p-8 flex items-start justify-between relative overflow-hidden border-b border-sky-800">
          <div className="absolute top-0 right-0 translate-x-8 -translate-y-8 w-40 h-40 bg-blue-500/20 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400/20 text-amber-300 rounded-full text-xs font-semibold tracking-wide border border-amber-300/30 mb-3">
              <Award className="w-3.5 h-3.5" />
              政府立案 ‧ 官方核准
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              勞動部私立就業服務機構許可證與評鑑證明
            </h2>
            <p className="text-sky-100 text-sm mt-1">
              公開透明之合法執照與評鑑等級，保障雇主與求職者全方位權益
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-sky-200 hover:text-white hover:bg-sky-800 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto text-slate-800">
          {/* Main License Badge */}
          <div className="bg-sky-50 border border-sky-200 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <div>
                <span className="text-xs font-bold text-blue-900 tracking-wider uppercase">勞動部許可證字號</span>
                <p className="text-2xl font-extrabold text-slate-900">{COMPANY_LICENSE.permitNumber}</p>
                <p className="text-sm font-medium text-slate-700 mt-0.5">{COMPANY_LICENSE.companyName}</p>
              </div>
            </div>
            <div className="bg-emerald-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-xs flex items-center gap-2 shrink-0">
              <Award className="w-4 h-4 text-amber-300" />
              {COMPANY_LICENSE.grade}
            </div>
          </div>

          {/* License Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-sky-50/50 border border-sky-200 space-y-1">
              <span className="text-xs text-slate-500 font-medium">許可設立日期</span>
              <p className="text-sm font-semibold text-slate-900">{COMPANY_LICENSE.issueDate}</p>
            </div>
            <div className="p-4 rounded-xl bg-sky-50/50 border border-sky-200 space-y-1">
              <span className="text-xs text-slate-500 font-medium">有效期限</span>
              <p className="text-sm font-semibold text-slate-900">{COMPANY_LICENSE.expiryDate}</p>
            </div>
            <div className="p-4 rounded-xl bg-sky-50/50 border border-sky-200 space-y-1">
              <span className="text-xs text-slate-500 font-medium">實收資本額</span>
              <p className="text-sm font-semibold text-slate-900">{COMPANY_LICENSE.capital}</p>
            </div>
            <div className="p-4 rounded-xl bg-sky-50/50 border border-sky-200 space-y-1">
              <span className="text-xs text-slate-500 font-medium">負責人 / 就業服務專業人員</span>
              <p className="text-sm font-semibold text-slate-900">{COMPANY_LICENSE.responsiblePerson}</p>
            </div>
          </div>

          {/* Verification Steps */}
          <div className="border-t border-sky-100 pt-6 space-y-3">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Lock className="w-4 h-4 text-blue-600" />
              如何防範非法仲介？三步驟認明政府合規機構
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3 bg-sky-50/50 border border-sky-200 rounded-lg text-xs space-y-1">
                <div className="font-bold text-blue-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  1. 核對許可證正本
                </div>
                <p className="text-slate-600">合規仲介營業場所必懸掛勞動部頒發之許可證正本。</p>
              </div>
              <div className="p-3 bg-sky-50/50 border border-sky-200 rounded-lg text-xs space-y-1">
                <div className="font-bold text-blue-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  2. 查驗專業人員證書
                </div>
                <p className="text-slate-600">顧問均考取國家考試合格就業服務乙級技術士證照。</p>
              </div>
              <div className="p-3 bg-sky-50/50 border border-sky-200 rounded-lg text-xs space-y-1">
                <div className="font-bold text-blue-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  3. 簽訂標準定型化契約
                </div>
                <p className="text-slate-600">全程使用勞動部定型化契約，明訂服務費與退費機制。</p>
              </div>
            </div>
          </div>

          {/* External Verification Banner */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-amber-900">
            <div className="flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-amber-600 shrink-0" />
              <span>您可直接至<b className="text-slate-900">勞動部勞動力發展署「私立就業服務機構查詢系統」</b>輸入許可字號 <b className="text-amber-800 font-bold">3288</b> 進行線上即時查核。</span>
            </div>
            <a
              href="https://meps.wda.gov.tw"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-semibold inline-flex items-center gap-1 shrink-0 transition-colors"
            >
              勞動部官方查詢系統
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-sky-50/50 p-4 px-6 border-t border-sky-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-xs cursor-pointer"
          >
            關閉視窗
          </button>
        </div>
      </div>
    </div>
  );
};
