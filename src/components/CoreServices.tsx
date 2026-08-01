import React, { useState } from 'react';
import { Building2, Users, ShieldAlert, Check, ArrowRight, Sparkles, Factory, HardHat, HeartPulse, Sprout, Briefcase, FileText } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/mockData';

interface CoreServicesProps {
  onNavigate: (sectionId: string) => void;
}

export const CoreServices: React.FC<CoreServicesProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<string>('foreign-workers');

  const selectedCategory = SERVICE_CATEGORIES.find((c) => c.id === activeTab) || SERVICE_CATEGORIES[0];

  const getSubServiceIcon = (name: string) => {
    if (name.includes('製造')) return <Factory className="w-5 h-5 text-blue-600" />;
    if (name.includes('營造')) return <HardHat className="w-5 h-5 text-amber-600" />;
    if (name.includes('看護')) return <HeartPulse className="w-5 h-5 text-rose-600" />;
    if (name.includes('農業')) return <Sprout className="w-5 h-5 text-emerald-600" />;
    if (name.includes('獵才')) return <Briefcase className="w-5 h-5 text-indigo-600" />;
    return <FileText className="w-5 h-5 text-sky-600" />;
  };

  return (
    <section id="services" className="py-16 bg-white text-slate-900 border-b border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold border border-blue-200">
            <Building2 className="w-4 h-4 text-blue-700" />
            服務項目 ‧ Clarity of Services
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            專業 ‧ 嚴謹 ‧ 全方位人力資源與移工引進
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            依據您的身份與需求，提供客製化企業外勞招募引進、宿舍生活照顧、本國人才獵才派遣與勞動法規顧問。
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 border-b border-sky-100 pb-4">
          {SERVICE_CATEGORIES.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-5 py-3 rounded-xl font-bold text-sm sm:text-base transition-all flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'bg-sky-50 hover:bg-sky-100/80 text-slate-700 border border-sky-200/80'
                }`}
              >
                <span>{cat.title}</span>
                <span className={`text-xs px-2 py-0.5 rounded-md font-semibold ${
                  isActive ? 'bg-blue-800 text-blue-100' : 'bg-sky-200/70 text-slate-800'
                }`}>
                  {cat.targetAudience === 'B2B' ? '企業雇主' : cat.targetAudience === 'B2C' ? '求職/移工' : '綜合類別'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Details Box */}
        <div className="bg-sky-50/50 border border-sky-100 rounded-2xl p-6 sm:p-8 space-y-8 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left overview */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold text-blue-900 uppercase tracking-widest bg-blue-100 px-2.5 py-1 rounded border border-blue-200">
                {selectedCategory.subtitle}
              </span>
              <h3 className="text-2xl font-bold text-slate-900">{selectedCategory.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{selectedCategory.description}</p>

              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">核心服務特色</h4>
                <div className="space-y-1.5">
                  {selectedCategory.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 border border-emerald-200">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onNavigate('contact')}
                  className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  專案諮詢與需求預約
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Sub-Services Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {selectedCategory.subServices.map((sub, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-xl border border-sky-100 shadow-xs hover:border-blue-300 hover:shadow-md transition-all space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-sky-50 shrink-0 border border-sky-100">
                        {getSubServiceIcon(sub.name)}
                      </div>
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base">{sub.name}</h4>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{sub.description}</p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex flex-wrap gap-1">
                      {sub.tags.map((t, ti) => (
                        <span key={ti} className="text-[10px] bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded border border-slate-200">
                          #{t}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => onNavigate('contact')}
                      className="w-full py-2 bg-sky-50 hover:bg-blue-600 text-blue-900 hover:text-white text-xs font-bold rounded-lg transition-colors border border-sky-200 text-center cursor-pointer"
                    >
                      線上諮詢此項目 ➔
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Special Source Country Advantage Callout for Migrant Workers */}
          {activeTab === 'foreign-workers' && (
            <div className="bg-sky-900 text-white rounded-xl p-5 border border-sky-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
              <div className="space-y-1 text-center md:text-left">
                <span className="font-bold text-amber-300 text-sm">國外源頭直接選工優勢（印尼、越南、菲律賓、泰國）</span>
                <p className="text-sky-100">
                  我們與四國海外頂級認證訓練中心直接對接，提供多語系線上面試系統、專精技術實作測驗與來台前繁體中文講習。
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="bg-sky-800 px-3 py-1.5 rounded-lg font-bold border border-sky-700 text-sky-100">印尼 🇮🇩</span>
                <span className="bg-sky-800 px-3 py-1.5 rounded-lg font-bold border border-sky-700 text-sky-100">越南 🇻🇳</span>
                <span className="bg-sky-800 px-3 py-1.5 rounded-lg font-bold border border-sky-700 text-sky-100">菲律賓 🇵🇭</span>
                <span className="bg-sky-800 px-3 py-1.5 rounded-lg font-bold border border-sky-700 text-sky-100">泰國 🇹🇭</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
