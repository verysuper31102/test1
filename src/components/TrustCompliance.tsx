import React from 'react';
import { ShieldCheck, Award, FileCheck2, Scale, DollarSign, CheckCircle2, Lock, ExternalLink } from 'lucide-react';
import { COMPANY_LICENSE } from '../data/mockData';
import { Language } from '../types';
import { I18N_STRINGS } from '../utils/i18n';

interface TrustComplianceProps {
  currentLang?: Language;
  onOpenLicenseModal: () => void;
}

export const TrustCompliance: React.FC<TrustComplianceProps> = ({ currentLang = 'zh-TW', onOpenLicenseModal }) => {
  const t = I18N_STRINGS[currentLang] || I18N_STRINGS['zh-TW'];

  const promises = [
    {
      icon: Scale,
      title: t.trust.c1Title,
      desc: t.trust.c1Desc,
      highlight: '許可證字號：' + COMPANY_LICENSE.permitNumber
    },
    {
      icon: DollarSign,
      title: t.trust.c2Title,
      desc: t.trust.c2Desc,
      highlight: COMPANY_LICENSE.grade
    },
    {
      icon: ShieldCheck,
      title: t.trust.c3Title,
      desc: t.trust.c3Desc,
      highlight: '24H Bilingual Support'
    }
  ];

  return (
    <section className="py-16 bg-sky-50/50 border-y border-sky-100 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold border border-blue-200/80">
            <ShieldCheck className="w-4 h-4 text-blue-700" />
            {t.trust.tag}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.trust.title}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {t.trust.subtitle}
          </p>
        </div>

        {/* Highlighted Compliance Certificate Banner */}
        <div className="bg-sky-900 border border-sky-800 text-white rounded-2xl p-6 sm:p-8 shadow-md relative overflow-hidden mb-12">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-sky-500/20 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow-md font-black text-2xl">
                A
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-amber-400/20 text-amber-300 px-2.5 py-0.5 rounded text-xs font-bold border border-amber-300/30">
                    勞動部評鑑 A 級特優機構
                  </span>
                  <span className="text-sky-200 text-xs">| 許可證字號：{COMPANY_LICENSE.permitNumber}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  勞動部正式核准 ‧ 正本查驗公開
                </h3>
                <p className="text-sky-100 text-xs sm:text-sm">
                  我們公開許可證字號、評鑑等級與定型化委任契約範本。您可隨時至勞動部官網線上即時查核。
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={onOpenLicenseModal}
                className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <FileCheck2 className="w-4 h-4" />
                檢視許可證與評鑑證明正本
              </button>
              <a
                href="https://meps.wda.gov.tw"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 bg-sky-800 hover:bg-sky-700 text-sky-100 border border-sky-700 font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center gap-1.5"
              >
                勞動部官方查詢
                <ExternalLink className="w-3.5 h-3.5 text-sky-300" />
              </a>
            </div>
          </div>
        </div>

        {/* 4 Core Promises Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {promises.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-sky-100/90 shadow-xs hover:shadow-md hover:border-blue-300 transition-all space-y-3 relative group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">{p.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
                <div className="pt-2 border-t border-sky-100 flex items-center gap-1 text-[11px] font-bold text-blue-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{p.highlight}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Anti-Fraud / Illegal Agency Comparison */}
        <div className="mt-12 bg-white rounded-2xl border border-sky-100/90 p-6 sm:p-8 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-base sm:text-lg">
            <Lock className="w-5 h-5 text-blue-700" />
            合法仲介 vs 非法靠行仲介 對照表
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-left border-collapse">
              <thead>
                <tr className="bg-sky-50 text-slate-900 font-bold border-b border-sky-200">
                  <th className="p-3">檢核項目</th>
                  <th className="p-3 text-blue-900 bg-blue-50/80 border-x border-blue-200/80">誠信就業服務 (合法A級機構)</th>
                  <th className="p-3 text-rose-900 bg-rose-50/60">非法/地下靠行仲介</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sky-100 text-slate-700">
                <tr>
                  <td className="p-3 font-semibold text-slate-900">勞動部許可執照</td>
                  <td className="p-3 bg-blue-50/30 border-x border-blue-200/50 text-blue-900 font-bold">✓ 具【私署許可字第 3288 號】可官網查驗</td>
                  <td className="p-3 bg-rose-50/20 text-rose-700 font-medium">✕ 無執照，借用他人證書或口頭靠行</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-900">收費機制與發票</td>
                  <td className="p-3 bg-blue-50/30 border-x border-blue-200/50 text-blue-900 font-bold">✓ 依勞動部標準開立發票與收費明細表</td>
                  <td className="p-3 bg-rose-50/20 text-rose-700 font-medium">✕ 名目含糊、現金交易、非法超收規費</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-900">移工失聯遞補保障</td>
                  <td className="p-3 bg-blue-50/30 border-x border-blue-200/50 text-blue-900 font-bold">✓ 法定程序即時通報，並即刻辦理遞補</td>
                  <td className="p-3 bg-rose-50/20 text-rose-700 font-medium">✕ 卸責放任，甚至媒介逃跑移工遭裁罰</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-900">後續雙語輔導服務</td>
                  <td className="p-3 bg-blue-50/30 border-x border-blue-200/50 text-blue-900 font-bold">✓ 印/越/菲/泰專職輔導員 24 小時支援</td>
                  <td className="p-3 bg-rose-50/20 text-rose-700 font-medium">✕ 入境後置之不理，無法溝通處理問題</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
