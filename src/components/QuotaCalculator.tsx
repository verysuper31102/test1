import React, { useState, useMemo } from 'react';
import { Calculator, CheckCircle2, AlertCircle, FileText, Download, ArrowRight, ShieldCheck, Clock, Users, Building, HelpCircle } from 'lucide-react';
import { Language } from '../types';
import { I18N_STRINGS } from '../utils/i18n';

interface QuotaCalculatorProps {
  currentLang?: Language;
  onNavigate: (sectionId: string) => void;
}

export const QuotaCalculator: React.FC<QuotaCalculatorProps> = ({ currentLang = 'zh-TW', onNavigate }) => {
  const t = I18N_STRINGS[currentLang] || I18N_STRINGS['zh-TW'];
  const [sector, setSector] = useState<'manufacturing' | 'construction' | 'caregiver' | 'agriculture'>('manufacturing');
  const [mfgGrade, setMfgGrade] = useState<'A_plus' | 'A' | 'B' | 'C' | 'D'>('A');
  const [totalTaiwanese, setTotalTaiwanese] = useState<number>(30);
  const [extraRate, setExtraRate] = useState<number>(5); // 0, 5, 10, 15

  // Calculations
  const calculationResult = useMemo(() => {
    if (sector === 'caregiver') {
      return {
        baseRatePercent: 100,
        baseQuota: 1,
        extraQuota: 0,
        totalQuota: 1,
        maxCapPercent: 100,
        estimatedDays: 35,
        steps: ['病症診斷評估或免評估資格核對', '長照中心求職登記', '勞動部招募許可申請', '國外選工與體檢簽證', '入境接機與履約管理'],
        checklist: [
          '申請人（雇主）與被照顧者身分證正反面影本',
          '戶口名簿影本（證明親屬關係）',
          '醫院開立之病症及失能診斷證明書（或身心障礙證明影本）',
          '長照中心求職登記證明'
        ]
      };
    }

    if (sector === 'construction') {
      return {
        baseRatePercent: 30,
        baseQuota: Math.floor(totalTaiwanese * 0.3),
        extraQuota: 0,
        totalQuota: Math.floor(totalTaiwanese * 0.3),
        maxCapPercent: 30,
        estimatedDays: 50,
        steps: ['工程契約審查與目的事業主管機關認定', '國內求職登記', '勞動部招募許可核發', '國外引進與安全講習', '入境健康檢查與居留證辦理'],
        checklist: [
          '公共工程或大型民間建案工程合約書影本',
          '目的事業主管機關認定函',
          '公司登記證明文件及營造業登記證',
          '最近一期勞工保險投保人數清冊'
        ]
      };
    }

    if (sector === 'agriculture') {
      return {
        baseRatePercent: 35,
        baseQuota: Math.floor(totalTaiwanese * 0.35),
        extraQuota: 0,
        totalQuota: Math.max(1, Math.floor(totalTaiwanese * 0.35)),
        maxCapPercent: 35,
        estimatedDays: 40,
        steps: ['農業部/農會初審資格證明', '公立就業服務機構國內招募', '勞動部核發聘僱許可', '國外選工與專案入境', '團體保險與住宿管理'],
        checklist: [
          '農地所有權狀或合法租賃契約證明',
          '農業部或各縣市政府審查合格證明文件',
          '負責人身分證與農民保險/勞保證明',
          '農產品生產及經營計劃書'
        ]
      };
    }

    // Manufacturing 3K5級制
    let gradeRate = 25;
    if (mfgGrade === 'A_plus') gradeRate = 35;
    if (mfgGrade === 'A') gradeRate = 25;
    if (mfgGrade === 'B') gradeRate = 20;
    if (mfgGrade === 'C') gradeRate = 15;
    if (mfgGrade === 'D') gradeRate = 10;

    const baseQ = Math.floor(totalTaiwanese * (gradeRate / 100));
    const extraQ = Math.floor(totalTaiwanese * (extraRate / 100));
    const calculatedTotal = baseQ + extraQ;
    const maxAllowableCap = Math.floor(totalTaiwanese * 0.40); // 40% cap
    const finalQuota = Math.min(calculatedTotal, maxAllowableCap);

    return {
      baseRatePercent: gradeRate,
      baseQuota: baseQ,
      extraQuota: extraQ,
      totalQuota: finalQuota,
      maxCapPercent: 40,
      estimatedDays: 45,
      steps: ['工業局/目的事業主管機關3K認定', '公立就服務機構國內求職登記', '勞動部招募許可函發放', '海外國外選工與視訊面試', '入境檢驗與廠區生活輔導'],
      checklist: [
        '公司登記證明文件與工廠登記證明',
        '最近一期勞工保險投保人數清冊 (含最近12個月平均)',
        '經濟部工業局特定辛苦工程 (3K) 認定函',
        '企業環境保護與消防安全合格證明'
      ]
    };
  }, [sector, mfgGrade, totalTaiwanese, extraRate]);

  return (
    <section id="calculator" className="py-16 bg-sky-50/50 text-slate-900 relative overflow-hidden border-b border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 space-y-12">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-200">
            <Calculator className="w-4 h-4 text-amber-600" />
            {t.calculator.tag}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.calculator.title}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {t.calculator.subtitle}
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Form Left Column */}
          <div className="lg:col-span-6 bg-white border border-sky-100 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
            {/* Sector Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                1. 選擇申辦產業與類別
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSector('manufacturing')}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all text-left flex items-center gap-2 cursor-pointer ${
                    sector === 'manufacturing'
                      ? 'bg-blue-600 text-white border-blue-500 shadow-xs'
                      : 'bg-sky-50/50 text-slate-700 border-sky-200 hover:bg-sky-100'
                  }`}
                >
                  <Building className="w-4 h-4 shrink-0" />
                  製造業 (3K5級制)
                </button>
                <button
                  type="button"
                  onClick={() => setSector('construction')}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all text-left flex items-center gap-2 cursor-pointer ${
                    sector === 'construction'
                      ? 'bg-blue-600 text-white border-blue-500 shadow-xs'
                      : 'bg-sky-50/50 text-slate-700 border-sky-200 hover:bg-sky-100'
                  }`}
                >
                  <Users className="w-4 h-4 shrink-0" />
                  營造業 / 公共工程
                </button>
                <button
                  type="button"
                  onClick={() => setSector('caregiver')}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all text-left flex items-center gap-2 cursor-pointer ${
                    sector === 'caregiver'
                      ? 'bg-blue-600 text-white border-blue-500 shadow-xs'
                      : 'bg-sky-50/50 text-slate-700 border-sky-200 hover:bg-sky-100'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  機構 / 家庭看護
                </button>
                <button
                  type="button"
                  onClick={() => setSector('agriculture')}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all text-left flex items-center gap-2 cursor-pointer ${
                    sector === 'agriculture'
                      ? 'bg-blue-600 text-white border-blue-500 shadow-xs'
                      : 'bg-sky-50/50 text-slate-700 border-sky-200 hover:bg-sky-100'
                  }`}
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  農業 / 養殖
                </button>
              </div>
            </div>

            {/* Sector Specific Inputs */}
            {sector === 'manufacturing' && (
              <>
                {/* 3K Grade Selection */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                    2. 製造業 3K 5級制核配等級
                  </label>
                  <select
                    value={mfgGrade}
                    onChange={(e) => setMfgGrade(e.target.value as any)}
                    className="w-full bg-sky-50/50 border border-sky-200 text-slate-900 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="A_plus">A+ 級 (特定辛苦程度高，核配 35%)</option>
                    <option value="A">A 級 (傳統 3K 產業，核配 25%)</option>
                    <option value="B">B 級 (一般製造業，核配 20%)</option>
                    <option value="C">C 級 (輕微辛苦，核配 15%)</option>
                    <option value="D">D 級 (核配 10%)</option>
                  </select>
                </div>

                {/* Extra Quota percentage */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                    3. Extra 3K 附加案加價增額率 (多繳納就安費)
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[0, 5, 10, 15].map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setExtraRate(rate)}
                        className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          extraRate === rate
                            ? 'bg-amber-500 text-slate-950 border-amber-400'
                            : 'bg-sky-50 text-slate-700 border-sky-200 hover:bg-sky-100'
                        }`}
                      >
                        +{rate}%
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Taiwanese Employee Count Slider (For B2B) */}
            {sector !== 'caregiver' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    本國最近 12 個月平均投保員工人數
                  </label>
                  <span className="text-lg font-extrabold text-blue-900 bg-blue-100 px-3 py-1 rounded-lg border border-blue-200">
                    {totalTaiwanese} 人
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="500"
                  step="5"
                  value={totalTaiwanese}
                  onChange={(e) => setTotalTaiwanese(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>5 人</span>
                  <span>100 人</span>
                  <span>250 人</span>
                  <span>500 人</span>
                </div>
              </div>
            )}

            {sector === 'caregiver' && (
              <div className="p-4 bg-sky-50/50 rounded-xl border border-sky-200 text-xs space-y-2">
                <div className="font-bold text-blue-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  家庭看護申請基準
                </div>
                <p className="text-slate-600">
                  每位合規被照顧者原則上可申請 1 名專職看護工。若被照顧者為重度身心障礙且具特殊照護需求，得專案申請雙看護工。
                </p>
              </div>
            )}

            <div className="pt-2 text-xs text-slate-500 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-slate-400 shrink-0" />
              <span>試算數據依勞動部最新公告公式計算，實際核配名額以勞動部官方招募許可函為準。</span>
            </div>
          </div>

          {/* Results Box Right Column */}
          <div className="lg:col-span-6 bg-white border border-sky-100 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between border-b border-sky-100 pb-4">
              <div>
                <span className="text-xs text-slate-500 font-bold uppercase">即時試算結果</span>
                <h3 className="text-xl font-bold text-slate-900">預估可申請移工總額度</h3>
              </div>
              <div className="text-right">
                <span className="text-3xl sm:text-4xl font-extrabold text-amber-600">
                  {calculationResult.totalQuota}
                </span>
                <span className="text-xs font-bold text-slate-600 ml-1">名</span>
              </div>
            </div>

            {/* Breakdown Stats */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-sky-50/50 rounded-xl border border-sky-100 space-y-1">
                <span className="text-slate-500">基本核配比率 ({calculationResult.baseRatePercent}%)</span>
                <p className="text-base font-bold text-slate-900">{calculationResult.baseQuota} 人</p>
              </div>
              <div className="p-3 bg-sky-50/50 rounded-xl border border-sky-100 space-y-1">
                <span className="text-slate-500">Extra 附加案增額</span>
                <p className="text-base font-bold text-amber-600">+{calculationResult.extraQuota} 人</p>
              </div>
              <div className="p-3 bg-sky-50/50 rounded-xl border border-sky-100 space-y-1">
                <span className="text-slate-500">預估申辦全流程天數</span>
                <p className="text-base font-bold text-emerald-600 flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  約 {calculationResult.estimatedDays} 天
                </p>
              </div>
              <div className="p-3 bg-sky-50/50 rounded-xl border border-sky-100 space-y-1">
                <span className="text-slate-500">移工上限天花板 (40%)</span>
                <p className="text-base font-bold text-sky-700">受上限保護合規</p>
              </div>
            </div>

            {/* Customized Document Checklist */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
                <span>應備文件初審清單 (System Checklist)</span>
                <span className="text-[10px] text-emerald-600 font-bold">✓ 免費顧問核對</span>
              </h4>
              <div className="bg-sky-50/50 p-4 rounded-xl border border-sky-100 space-y-2 text-xs">
                {calculationResult.checklist.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onNavigate('contact')}
                className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                帶入試算結果 ‧ 預約專人免費到府評估
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
