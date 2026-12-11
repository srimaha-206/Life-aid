import React, { useState } from 'react';
import { ShieldCheck, Search, PhoneCall, Menu, X, Hospital, BookOpen, AlertCircle, Info } from 'lucide-react';
import { AccessibilityControls } from './AccessibilityControls.jsx';
import { useEmergency } from '../../context/EmergencyContext.jsx';

export function Header({ currentView, setView, onOpenSearch }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openEmergencyCallModal, currentNumbers } = useEmergency();

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'emergency-guide', label: 'Emergency Guide', icon: AlertCircle },
    { id: 'minor-illness', label: 'Minor Illness' },
    { id: 'hospitals', label: 'Nearby Hospitals', icon: Hospital },
    { id: 'directory', label: 'First-Aid Guide', icon: BookOpen },
    { id: 'about', label: 'About', icon: Info },
  ];

  const handleNavClick = (id) => {
    setView(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emergency-600 to-emergency-700 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                  LIFE<span className="text-emergency-600">AID</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-emergency-100 text-emergency-800 dark:bg-emergency-900/60 dark:text-emergency-300">
                  Triage 2.0
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 -mt-0.5 hidden sm:block">
                Emergency First Response & Homecare Guidance
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition ${
                    isActive
                      ? 'bg-brand-50 text-brand-700 dark:bg-slate-800 dark:text-brand-400 font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="hidden sm:flex items-center space-x-2.5">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-medium text-slate-500 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-700 transition"
              aria-label="Search Conditions"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search</span>
              <kbd className="text-[10px] bg-white dark:bg-slate-700 px-1.5 py-0.5 rounded border shadow-2xs">⌘K</kbd>
            </button>

            {/* Accessibility Controls */}
            <AccessibilityControls />

            {/* Emergency CTA */}
            <button
              onClick={() => openEmergencyCallModal('Emergency Services', currentNumbers.universal || '112')}
              className="flex items-center space-x-1.5 bg-emergency-600 hover:bg-emergency-700 text-white px-3.5 py-2 rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition active:scale-95"
            >
              <PhoneCall className="w-4 h-4 fill-current animate-pulse" />
              <span>EMERGENCY HELP</span>
            </button>
          </div>

          {/* Mobile Hamburger & Search */}
          <div className="flex sm:hidden items-center space-x-1">
            <button
              onClick={onOpenSearch}
              className="p-2 text-slate-600 hover:text-slate-900 rounded-lg"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-700 dark:text-slate-200 rounded-lg focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold ${
                  currentView === item.id
                    ? 'bg-brand-50 text-brand-700 dark:bg-slate-800 font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <AccessibilityControls />
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openEmergencyCallModal('Emergency Services', currentNumbers.universal || '112');
              }}
              className="flex items-center space-x-1.5 bg-emergency-600 text-white px-3.5 py-2 rounded-lg text-sm font-bold shadow"
            >
              <PhoneCall className="w-4 h-4 fill-current" />
              <span>CALL {currentNumbers.universal || '112'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
