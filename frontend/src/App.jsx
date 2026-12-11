import React, { useState, useEffect } from 'react';
import { AccessibilityProvider } from './context/AccessibilityContext.jsx';
import { EmergencyProvider } from './context/EmergencyContext.jsx';

import { Header } from './components/common/Header.jsx';
import { Footer } from './components/common/Footer.jsx';
import { EmergencyBar } from './components/common/EmergencyBar.jsx';
import { DisclaimerBanner } from './components/common/DisclaimerBanner.jsx';
import { SearchModal } from './components/common/SearchModal.jsx';
import { EmergencyModal } from './components/emergency/EmergencyModal.jsx';
import { QuickGuideModal } from './components/encyclopedia/QuickGuideModal.jsx';

import { HomePage } from './pages/HomePage.jsx';
import { AssessmentPage } from './pages/AssessmentPage.jsx';
import { ResultPage } from './pages/ResultPage.jsx';
import { HospitalsPage } from './pages/HospitalsPage.jsx';
import { DirectoryPage } from './pages/DirectoryPage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';

export function AppContent() {
  const [currentView, setCurrentView] = useState('home');
  const [activeConditionId, setActiveConditionId] = useState('bleeding');
  const [assessmentResult, setAssessmentResult] = useState(null);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickGuideConditionId, setQuickGuideConditionId] = useState(null);

  // Global keyboard shortcut: Cmd/Ctrl + K opens search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleStartAssessment = (conditionId) => {
    setActiveConditionId(conditionId || 'bleeding');
    setCurrentView('assessment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAssessmentComplete = (result) => {
    setAssessmentResult(result);
    setCurrentView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuickGuide = (conditionId) => {
    setQuickGuideConditionId(conditionId);
  };

  const handleCloseQuickGuide = () => {
    setQuickGuideConditionId(null);
  };

  const handleNavigate = (view) => {
    if (view === 'emergency-guide' || view === 'minor-illness') {
      setCurrentView('home');
      setTimeout(() => {
        const el = document.getElementById('conditions-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      setCurrentView(view);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Universal Emergency Bar */}
      <EmergencyBar />

      {/* Main Header */}
      <Header
        currentView={currentView}
        setView={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Global Medical Disclaimer Banner */}
      <DisclaimerBanner />

      {/* Main Routed Content Area */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage
            onStartAssessment={handleStartAssessment}
            onOpenQuickGuide={handleOpenQuickGuide}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'assessment' && (
          <AssessmentPage
            conditionId={activeConditionId}
            onComplete={handleAssessmentComplete}
            onCancel={() => handleNavigate('home')}
          />
        )}

        {currentView === 'result' && (
          <ResultPage
            assessment={assessmentResult}
            onRestart={() => handleStartAssessment(activeConditionId)}
            onFindHospitals={() => handleNavigate('hospitals')}
          />
        )}

        {currentView === 'hospitals' && (
          <HospitalsPage />
        )}

        {currentView === 'directory' && (
          <DirectoryPage
            onOpenGuide={handleOpenQuickGuide}
            onStartTriage={handleStartAssessment}
          />
        )}

        {currentView === 'about' && (
          <AboutPage
            onStartBleedingDemo={() => handleStartAssessment('bleeding')}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer setView={handleNavigate} />

      {/* Modals & Dialogs */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectCondition={handleStartAssessment}
      />

      <EmergencyModal />

      <QuickGuideModal
        conditionId={quickGuideConditionId}
        isOpen={!!quickGuideConditionId}
        onClose={handleCloseQuickGuide}
        onStartTriage={handleStartAssessment}
      />
    </div>
  );
}

export default function App() {
  return (
    <AccessibilityProvider>
      <EmergencyProvider>
        <AppContent />
      </EmergencyProvider>
    </AccessibilityProvider>
  );
}
