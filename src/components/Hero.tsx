import React from 'react';
import { ShieldCheck, Award, ArrowRight, Calculator, CheckCircle2, FileCheck, Users, Building2 } from 'lucide-react';
import { COMPANY_LICENSE } from '../data/mockData';
import { Language } from '../types';
import { I18N_STRINGS } from '../utils/i18n';

interface HeroProps {
  currentLang?: Language;
  onNavigate: (sectionId: string) => void;
  onOpenLicenseModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ currentLang = 'zh-TW', onNavigate, onOpenLicenseModal }) => {
  const t = I18N_STRINGS[currentLang] || I18N_STRINGS['zh-TW'];

  return (
    <section id="home" className="relative bg-gradient-to-b from-sky-50/80 via-white to-blue-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden pt-8 pb-16 lg:pt-12 lg:pb-24 border-b border-sky-100 dark:border-slate-800 transition-colors duration-200">
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-200/40 dark:bg-blue-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-blue-200/30 dark:bg-indigo-900/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Government License Pill */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 bg-white dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-xs rounded-full p-1.5 pr-4 text-xs">
              <span className="bg-blue-600 dark:bg-blue-500 text-white px-3 py-1 rounded-full font-bold flex items-center gap-1 shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5" />
                {t.hero.govtBadge}
              </span>
              <span className="text-slate-700 dark:text-slate-300 font-semibold">{COMPANY_LICENSE.permitNumber}</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-full border border-amber-200/60 dark:border-amber-800">
                {COMPANY_LICENSE.grade}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-white">
              {t.hero.mainTitle1} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-sky-600 to-blue-900 dark:from-blue-400 dark:via-sky-300 dark:to-blue-200">
                {t.hero.mainTitle2}
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {t.hero.subtitle}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 text-base cursor-pointer"
              >
                {t.hero.freeConsultBtn}
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => onNavigate('calculator')}
                className="w-full sm:w-auto px-6 py-3.5 bg-white dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 text-blue-950 dark:text-blue-200 border border-sky-200/90 dark:border-slate-700 font-bold rounded-xl shadow-2xs transition-all flex items-center justify-center gap-2 text-base cursor-pointer"
              >
                <Calculator className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                {t.hero.calculatorBtn}
              </button>
            </div>

            {/* Government Proof & Verification Callout */}
            <div className="pt-4 border-t border-sky-100 dark:border-slate-800 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
              <button
                onClick={onOpenLicenseModal}
                className="inline-flex items-center gap-1.5 text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 font-semibold transition-colors cursor-pointer underline underline-offset-4"
              >
                <FileCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                {t.hero.checkLicense}
              </button>
              <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                {t.hero.contractGuaranteed}
              </span>
            </div>
          </div>

          {/* Right Column: Hero Visual Asset with Floating Badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-sky-200/80 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-900">
              <img
                src="/src/assets/images/hero_agency_banner_1785290350332.jpg"
                alt="誠信就業服務機構專業團隊"
                referrerPolicy="no-referrer"
                className="w-full h-80 sm:h-96 object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />

              {/* Floating Badge 1: A-Grade Evaluation */}
              <div className="absolute top-4 right-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-amber-200 dark:border-amber-800 rounded-xl p-3 shadow-lg flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-amber-800 dark:text-amber-400 font-bold">{COMPANY_LICENSE.grade}</div>
                  <div className="text-sm font-extrabold text-slate-900 dark:text-white">{COMPANY_LICENSE.permitNumber}</div>
                </div>
              </div>

              {/* Floating Badge 2: Four Language Support */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-sky-100 dark:border-slate-800 rounded-xl p-3 shadow-lg flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-semibold">
                  <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>印 / 越 / 菲 / 泰 四國駐廠輔導</span>
                </div>
                <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                  24H 緊急應變
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Core Quick Gateways Bar (三大核心服務入口) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            onClick={() => onNavigate('services')}
            className="p-5 bg-white dark:bg-slate-900 hover:bg-sky-50/50 dark:hover:bg-slate-800/80 border border-sky-100/90 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 rounded-2xl transition-all cursor-pointer group space-y-2 shadow-xs hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-blue-700 dark:text-blue-400 group-hover:text-blue-900 dark:group-hover:text-blue-300">B2B ➔</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
              {t.hero.b2bGateway}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t.hero.b2bDesc}
            </p>
          </div>

          <div
            onClick={() => onNavigate('services')}
            className="p-5 bg-white dark:bg-slate-900 hover:bg-sky-50/50 dark:hover:bg-slate-800/80 border border-sky-100/90 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 rounded-2xl transition-all cursor-pointer group space-y-2 shadow-xs hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 group-hover:text-emerald-900 dark:group-hover:text-emerald-300">Talent ➔</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
              {t.hero.localGateway}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t.hero.localDesc}
            </p>
          </div>

          <div
            onClick={() => onNavigate('calculator')}
            className="p-5 bg-white dark:bg-slate-900 hover:bg-sky-50/50 dark:hover:bg-slate-800/80 border border-sky-100/90 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-500 rounded-2xl transition-all cursor-pointer group space-y-2 shadow-xs hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-400 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-colors">
                <Calculator className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-amber-700 dark:text-amber-400">Tool ➔</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
              {t.hero.toolGateway}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t.hero.toolDesc}
            </p>
          </div>
        </div>

        {/* Statistical Metrics */}
        <div className="mt-12 pt-8 border-t border-sky-100 dark:border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl lg:text-4xl font-extrabold text-blue-700 dark:text-blue-400">20+ 年</div>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-1">{t.hero.yearsExp}</div>
          </div>
          <div>
            <div className="text-3xl lg:text-4xl font-extrabold text-emerald-700 dark:text-emerald-400">10,000+</div>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-1">{t.hero.successCases}</div>
          </div>
          <div>
            <div className="text-3xl lg:text-4xl font-extrabold text-amber-700 dark:text-amber-400">A 級特優</div>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-1">{t.hero.topGrade}</div>
          </div>
          <div>
            <div className="text-3xl lg:text-4xl font-extrabold text-sky-700 dark:text-sky-400">100%</div>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-1">{t.hero.feeTransparent}</div>
          </div>
        </div>
      </div>
    </section>
  );
};
