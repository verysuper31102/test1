import React, { useState } from 'react';
import { Clock, CheckCircle2, Building2, UserCheck, Plane, FileCheck, ArrowRight, ShieldCheck, HeartHandshake } from 'lucide-react';

export const ProcessTimeline: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'employer' | 'jobseeker'>('employer');

  const employerSteps = [
    {
      step: '01',
      title: '需求評估與現場會勘',
      duration: '1-3 天',
      actor: '誠信專業顧問',
      desc: '評估企業員工人數與產業別，試算移工配額上限；家庭看護則協助初審病症診斷或免評估資格。',
      highlights: ['免費到府或到廠會勘', '配額試算與法規諮詢', '客製化招募計畫書']
    },
    {
      step: '02',
      title: '國內求職登記與主管機關送件',
      duration: '7-14 天',
      actor: '本機構行政法務團隊',
      desc: '依法先於公立就業服務機構刊登本國招募，無足額報到後協助向勞動部勞動力發展署申請招募許可函。',
      highlights: ['公立就服站求職登記代辦', '工業局3K證明與文件準備', '勞動部招募許可審查代追蹤']
    },
    {
      step: '03',
      title: '國外選工與雙語視訊面試',
      duration: '7-10 天',
      actor: '雇主與海外培訓中心',
      desc: '與印尼、越南、菲律賓、泰國官方認證培訓中心合作，提供履歷嚴審、專長實作測驗與履歷視訊面試。',
      highlights: ['海外直接視訊面試', '體能與技術實作測驗', '來台前繁體中文講習']
    },
    {
      step: '04',
      title: '簽證辦理與出境專案體檢',
      duration: '14-20 天',
      actor: '海外合作機構與駐外館處',
      desc: '安排選定移工至官方指定醫院進行完整健康檢查，向台灣駐外館處辦理工作簽證與專案出境文件。',
      highlights: ['傳染病與體檢嚴格排查', '駐外館處簽證辦理', '勞動契約認證簽署']
    },
    {
      step: '05',
      title: '專車接機與入境履約生活管理',
      duration: '入境當日及全程',
      actor: '專職雙語生活輔導員',
      desc: '機場專車接機、安排3日健康檢查與居留證辦理，並由四國雙語輔導員定期到廠/到府提供生活照顧與工作指導。',
      highlights: ['機場溫馨專車接送', '定期雙語到廠諮詢', '24小時緊急求助專線']
    }
  ];

  const jobseekerSteps = [
    {
      step: '01',
      title: '免費登記與履歷建立',
      duration: '即時',
      actor: '求職者與諮詢顧問',
      desc: '求職者填寫基本個人經歷與期望薪資，本機構專員提供免費職涯評估與履歷健檢服務。',
      highlights: ['求職服務全程免費', '隱私安全保護', '職涯適性評估']
    },
    {
      step: '02',
      title: '精準職缺媒合與面試安排',
      duration: '2-5 天',
      actor: '誠信獵才媒合專員',
      desc: '依據您的專業技能與期望地區，媒合合規上市櫃企業或優質家庭，安排實體或線上對談。',
      highlights: ['嚴選合規優質企業', '薪資福利透明公開', '面試前技巧輔導']
    },
    {
      step: '03',
      title: '錄用通知與合規報到',
      duration: '3-7 天',
      actor: '求職者與新雇主',
      desc: '協助確認勞動契約細節、勞健保投保與團體保險，確保符合勞基法最高薪資福利標準。',
      highlights: ['合規勞健保與勞退', '標準勞動契約核對', '順利安心報到']
    }
  ];

  const steps = activeMode === 'employer' ? employerSteps : jobseekerSteps;

  return (
    <section id="process" className="py-16 bg-sky-50/50 text-slate-900 border-y border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold border border-blue-200">
            <Clock className="w-4 h-4 text-blue-700" />
            透明申辦流程 ‧ Transparent Process
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            步驟清晰 ‧ 掌握進度 ‧ 高效媒合
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            我們將複雜行政審查流程標準化，由專職行政與雙語團隊全程追蹤進度，減少您的溝通時間成本。
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex justify-center">
          <div className="inline-flex bg-white p-1.5 rounded-2xl border border-sky-200 gap-1 text-sm font-bold shadow-2xs">
            <button
              onClick={() => setActiveMode('employer')}
              className={`px-6 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
                activeMode === 'employer'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-700 hover:text-blue-700'
              }`}
            >
              <Building2 className="w-4 h-4" />
              企業雇主引進流程 (B2B)
            </button>
            <button
              onClick={() => setActiveMode('jobseeker')}
              className={`px-6 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
                activeMode === 'jobseeker'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-700 hover:text-blue-700'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              求職者媒合流程 (B2C)
            </button>
          </div>
        </div>

        {/* Vertical Visual Timeline */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-sky-100 p-6 sm:p-8 shadow-xs hover:border-blue-300 hover:shadow-md transition-all relative overflow-hidden"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-sky-100 pb-4 mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white font-black text-xl flex items-center justify-center shrink-0 shadow-md shadow-blue-500/20">
                    {item.step}
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-blue-900 bg-blue-100 px-2.5 py-0.5 rounded border border-blue-200">
                      負責角色：{item.actor}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">{item.title}</h3>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-50 text-slate-800 font-bold text-xs rounded-full border border-sky-200 shrink-0">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                  預估耗時：{item.duration}
                </div>
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">{item.desc}</p>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-sky-100">
                {item.highlights.map((h, hi) => (
                  <span key={hi} className="text-xs bg-emerald-50 text-emerald-800 font-medium px-2.5 py-1 rounded-lg border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {h}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Process Guarantee Callout */}
        <div className="bg-slate-800 border border-slate-700 text-white rounded-2xl p-6 text-center max-w-3xl mx-auto space-y-2 shadow-lg">
          <h4 className="font-bold text-lg text-amber-400">全程進度簡訊與線上即時追蹤</h4>
          <p className="text-slate-300 text-xs sm:text-sm">
            委託誠信就業服務辦理，專屬顧問將定期主動回報送件進度、文號發放與國外預計入境班機，資訊完全透明不脫節。
          </p>
        </div>
      </div>
    </section>
  );
};
