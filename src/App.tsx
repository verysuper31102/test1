/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustCompliance } from './components/TrustCompliance';
import { CoreServices } from './components/CoreServices';
import { QuotaCalculator } from './components/QuotaCalculator';
import { ProcessTimeline } from './components/ProcessTimeline';
import { MigrantWorkerCare } from './components/MigrantWorkerCare';
import { ResourcesDownloads } from './components/ResourcesDownloads';
import { AboutSection } from './components/AboutSection';
import { FAQSection } from './components/FAQSection';
import { ContactForm } from './components/ContactForm';
import { FloatingContact } from './components/FloatingContact';
import { Footer } from './components/Footer';
import { LicenseModal } from './components/LicenseModal';
import { Language } from './types';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('zh-TW');
  const [isLicenseModalOpen, setIsLicenseModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { themeMode, isDark, setThemeMode } = useTheme();

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 selection:bg-blue-100 selection:text-blue-900 transition-colors duration-200">
      {/* Navigation Header */}
      <Header
        currentLang={currentLang}
        onLanguageChange={(lang) => setCurrentLang(lang)}
        onOpenLicenseModal={() => setIsLicenseModalOpen(true)}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        themeMode={themeMode}
        onThemeModeChange={setThemeMode}
        isDark={isDark}
      />


      {/* Main Content Sections */}
      <main>
        {/* Hero Banner Section */}
        <Hero
          currentLang={currentLang}
          onNavigate={handleNavigate}
          onOpenLicenseModal={() => setIsLicenseModalOpen(true)}
        />

        {/* Government Compliance & Trust Section */}
        <TrustCompliance
          currentLang={currentLang}
          onOpenLicenseModal={() => setIsLicenseModalOpen(true)}
        />

        {/* 3 Core Services Gateway */}
        <CoreServices onNavigate={handleNavigate} />

        {/* Interactive Migrant Worker Quota & Procedure Calculator */}
        <QuotaCalculator
          currentLang={currentLang}
          onNavigate={handleNavigate}
        />

        {/* Visualized Step-by-Step Process */}
        <ProcessTimeline />

        {/* Multi-lingual Migrant Worker Care Hub */}
        <MigrantWorkerCare
          currentLang={currentLang}
          onLanguageChange={(lang) => setCurrentLang(lang)}
        />

        {/* Downloadable Resources & Legal News */}
        <ResourcesDownloads currentLang={currentLang} />

        {/* About Us, License Verification & Branch Offices */}
        <AboutSection
          onOpenLicenseModal={() => setIsLicenseModalOpen(true)}
        />

        {/* Filterable FAQ */}
        <FAQSection />

        {/* Online Booking & Consultation Form */}
        <ContactForm currentLang={currentLang} />
      </main>

      {/* Corporate Footer */}
      <Footer
        onOpenLicenseModal={() => setIsLicenseModalOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Floating Instant Contact Widget */}
      <FloatingContact onNavigate={handleNavigate} />

      {/* License Inspection Modal */}
      <LicenseModal
        isOpen={isLicenseModalOpen}
        onClose={() => setIsLicenseModalOpen(false)}
      />
    </div>
  );
}
