import React, { useState } from 'react';
import { ShieldCheck, Award, Phone, Globe, Menu, X, ChevronRight, Calculator, Sun, Moon, Smartphone } from 'lucide-react';
import { COMPANY_LICENSE } from '../data/mockData';
import { Language } from '../types';
import { ThemeMode } from '../hooks/useTheme';
import { I18N_STRINGS } from '../utils/i18n';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenLicenseModal: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  themeMode: ThemeMode;
  onThemeModeChange: (mode: ThemeMode) => void;
  isDark: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  onOpenLicenseModal,
  activeSection,
  onNavigate,
  themeMode,
  onThemeModeChange,
  isDark,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isThemeDropdownOpen, setIsThemeDropdownOpen] = useState(false);

  const t = I18N_STRINGS[currentLang] || I18N_STRINGS['zh-TW'];

  interface NavItem {
    id: string;
    label: string;
    badge?: string;
  }

  const mainNavItems: NavItem[] = [
    { id: 'home', label: t.nav.home },
    { id: 'services', label: t.nav.services },
    { id: 'calculator', label: t.nav.calculator, badge: t.nav.calculatorBadge },
    { id: 'process', label: t.nav.process },
    { id: 'about', label: t.nav.about },
  ];

  const secondaryNavItems: NavItem[] = [
    { id: 'resources', label: t.nav.resources },
    { id: 'migrant-care', label: t.nav.migrantCare },
    { id: 'contact', label: t.nav.contact },
  ];

  const allNavItems = [...mainNavItems, ...secondaryNavItems];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-sky-100 dark:border-slate-800 shadow-xs transition-colors duration-200">
      {/* Top Compliance Bar */}
      <div className="bg-sky-900 dark:bg-slate-950 text-sky-100 dark:text-slate-300 text-xs py-2 px-4 sm:px-8 border-b border-sky-800/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          {/* License & Rating Tag */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3">
            <button
              onClick={onOpenLicenseModal}
              className="inline-flex items-center gap-1.5 bg-sky-800/90 dark:bg-slate-900 hover:bg-sky-800 dark:hover:bg-slate-800 text-sky-200 dark:text-slate-300 px-2.5 py-0.5 rounded-full border border-sky-700/80 dark:border-slate-700 transition-colors font-medium cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-sky-300 dark:text-blue-400" />
              <span>{t.nav.permitLabel}<strong className="text-white font-bold">{COMPANY_LICENSE.permitNumber}</strong></span>
            </button>
            <span className="hidden md:inline text-sky-700 dark:text-slate-700">|</span>
            <button
              onClick={onOpenLicenseModal}
              className="inline-flex items-center gap-1 text-amber-300 dark:text-amber-400 font-medium hover:underline cursor-pointer"
            >
              <Award className="w-3.5 h-3.5 text-amber-300 dark:text-amber-400" />
              <span>{COMPANY_LICENSE.grade}</span>
            </button>
          </div>

          {/* Phone, Theme Switcher & Multi-Language */}
          <div className="flex items-center gap-3 sm:gap-4 text-xs">
            <a
              href="tel:0225683288"
              className="inline-flex items-center gap-1.5 text-sky-100 dark:text-slate-300 hover:text-white font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-sky-300 dark:text-blue-400" />
              <span>{t.nav.phoneConsult}</span>
            </a>

            <div className="h-3 w-[1px] bg-sky-800 dark:bg-slate-800" />

            {/* Theme Selector (Desktop/Mobile top bar) */}
            <div className="relative">
              <button
                onClick={() => setIsThemeDropdownOpen(!isThemeDropdownOpen)}
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-sky-800/90 dark:bg-slate-800 hover:bg-sky-800 dark:hover:bg-slate-700 text-sky-100 dark:text-slate-200 border border-sky-700 dark:border-slate-700 text-xs font-medium cursor-pointer transition-colors"
                title="切換深淺色或智慧相隨模式"
              >
                {themeMode === 'system' ? (
                  <>
                    <Smartphone className="w-3.5 h-3.5 text-amber-300 dark:text-amber-400" />
                    <span>{isDark ? '系統(深)' : '系統(淺)'}</span>
                  </>
                ) : themeMode === 'dark' ? (
                  <>
                    <Moon className="w-3.5 h-3.5 text-blue-300" />
                    <span>深度模式</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-300" />
                    <span>淺色模式</span>
                  </>
                )}
              </button>

              {/* Theme Selector Dropdown */}
              {isThemeDropdownOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-36 bg-white dark:bg-slate-900 border border-sky-100 dark:border-slate-800 rounded-xl shadow-xl py-1 z-50 text-slate-800 dark:text-slate-200">
                  <button
                    onClick={() => {
                      onThemeModeChange('system');
                      setIsThemeDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs flex items-center gap-2 cursor-pointer transition-colors ${
                      themeMode === 'system'
                        ? 'bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-bold'
                        : 'hover:bg-sky-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>手機系統隨動</span>
                  </button>
                  <button
                    onClick={() => {
                      onThemeModeChange('light');
                      setIsThemeDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs flex items-center gap-2 cursor-pointer transition-colors ${
                      themeMode === 'light'
                        ? 'bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-bold'
                        : 'hover:bg-sky-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5 text-amber-500" />
                    <span>淺色主題</span>
                  </button>
                  <button
                    onClick={() => {
                      onThemeModeChange('dark');
                      setIsThemeDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs flex items-center gap-2 cursor-pointer transition-colors ${
                      themeMode === 'dark'
                        ? 'bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-bold'
                        : 'hover:bg-sky-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5 text-blue-400" />
                    <span>深度/深色主題</span>
                  </button>
                </div>
              )}
            </div>

            <div className="h-3 w-[1px] bg-sky-800 dark:bg-slate-800" />

            {/* Language Dropdown Select */}
            <div className="flex items-center gap-1 text-sky-200 dark:text-slate-300">
              <Globe className="w-3.5 h-3.5 text-sky-300 dark:text-blue-400" />
              <select
                value={currentLang}
                onChange={(e) => onLanguageChange(e.target.value as Language)}
                className="bg-sky-800 dark:bg-slate-800 text-sky-100 dark:text-slate-200 border border-sky-700 dark:border-slate-700 rounded px-2 py-0.5 text-xs focus:outline-none focus:ring-1 focus:ring-sky-400 cursor-pointer"
              >
                <option value="zh-TW">繁體中文</option>
                <option value="en">English</option>
                <option value="id">Bahasa Indonesia</option>
                <option value="vi">Tiếng Việt</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('home')}>
          <div className="w-10 h-10 rounded-xl bg-blue-600 dark:bg-blue-500 text-white flex items-center justify-center font-bold shadow-md shadow-blue-500/20 shrink-0">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg sm:text-xl text-slate-900 dark:text-white tracking-tight">誠信就業服務</span>
              <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800">
                立案特優
              </span>
            </div>
            <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              INTEGRITY EMPLOYMENT SERVICE
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {mainNavItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-2 text-sm font-semibold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-slate-800 border border-blue-200/80 dark:border-slate-700 shadow-2xs'
                    : 'text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 hover:bg-sky-50/80 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
                {item.badge && (
                  <span className="text-[10px] bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 px-1.5 py-0.2 rounded font-bold border border-amber-200 dark:border-amber-800">
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-full" />
                )}
              </button>
            );
          })}

          {/* Secondary Quick Dropdown / Group */}
          <div className="relative group">
            <button className="px-3 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 rounded-xl hover:bg-sky-50/80 dark:hover:bg-slate-800 flex items-center gap-1 cursor-pointer">
              <span>{t.nav.moreNav}</span>
              <ChevronRight className="w-3.5 h-3.5 rotate-90 transition-transform group-hover:rotate-[270deg]" />
            </button>
            <div className="absolute top-full left-0 mt-1 w-36 bg-white dark:bg-slate-900 border border-sky-100 dark:border-slate-800 rounded-xl shadow-xl py-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              {secondaryNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3.5 py-2 text-xs font-medium cursor-pointer transition-colors ${
                    activeSection === item.id
                      ? 'text-blue-700 dark:text-blue-400 font-bold bg-blue-50 dark:bg-slate-800'
                      : 'text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 hover:bg-sky-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => handleNavClick('contact')}
            className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-xl transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {t.nav.onlineBook}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-slate-800"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-sky-100 dark:border-slate-800 px-4 py-4 space-y-3 animate-in slide-in-from-top duration-200 shadow-xl">
          <div className="p-3 bg-sky-50/80 dark:bg-slate-800 border border-sky-100 dark:border-slate-700 rounded-xl text-xs space-y-1 mb-2">
            <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
              <span>許可證：{COMPANY_LICENSE.permitNumber}</span>
              <span className="text-amber-700 dark:text-amber-400 font-bold">{COMPANY_LICENSE.grade}</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-[11px]">誠信立案就業服務股份有限公司 ‧ 四國雙語服務</p>
          </div>

          {/* Mobile Theme Mode Control Segmented Buttons */}
          <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl space-y-1">
            <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">色彩模式切換</span>
            <div className="grid grid-cols-3 gap-1">
              <button
                onClick={() => onThemeModeChange('system')}
                className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer transition-all ${
                  themeMode === 'system'
                    ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>隨手機</span>
              </button>
              <button
                onClick={() => onThemeModeChange('light')}
                className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer transition-all ${
                  themeMode === 'light'
                    ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>淺色</span>
              </button>
              <button
                onClick={() => onThemeModeChange('dark')}
                className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer transition-all ${
                  themeMode === 'dark'
                    ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                <Moon className="w-3.5 h-3.5 text-blue-400" />
                <span>深度</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {allNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors flex items-center justify-between ${
                  activeSection === item.id
                    ? 'bg-blue-600 text-white font-bold shadow-xs'
                    : 'text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="text-[10px] bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 px-1.5 py-0.5 rounded font-bold border border-amber-200 dark:border-amber-700">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-sky-100 dark:border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => handleNavClick('calculator')}
              className="w-full py-2.5 bg-sky-50 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-slate-700 text-blue-900 dark:text-blue-300 text-xs sm:text-sm font-bold rounded-xl text-center flex items-center justify-center gap-2 border border-sky-200 dark:border-slate-700"
            >
              <Calculator className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              移工配額與費用線上試算
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold rounded-xl text-center flex items-center justify-center gap-2 shadow-md shadow-blue-500/20"
            >
              線上預約專人諮詢
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

