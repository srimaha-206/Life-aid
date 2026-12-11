import React, { useState, useEffect } from 'react';
import { BookOpen, Search, ShieldAlert, Activity, ArrowRight, Eye } from 'lucide-react';
import { fetchConditions } from '../services/api.js';

export function DirectoryPage({ onOpenGuide, onStartTriage }) {
  const [conditions, setConditions] = useState([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  useEffect(() => {
    fetchConditions().then((data) => setConditions(data || []));
  }, []);

  const filtered = conditions.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.shortDescription.toLowerCase().includes(search.toLowerCase());
    const matchesCat =
      categoryFilter === 'all' || c.category.toLowerCase() === categoryFilter.toLowerCase();
    return matchesSearch && matchesCat;
  });

  return (
    <div className="max-w-7xl mx-auto py-6 sm:py-10 px-4 sm:px-6 lg:px-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-brand-600 bg-brand-50 dark:bg-brand-950/60 px-3.5 py-1 rounded-full">
          <BookOpen className="w-4 h-4" />
          <span>Clinical First-Aid Encyclopedia</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          First-Aid Reference Directory
        </h1>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
          Browse verified emergency protocols, action steps, precautions, and red-flag signs for all 12 supported medical conditions.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search encyclopedia (e.g. burn, bleed, seizure)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 border border-slate-200 dark:border-slate-700 outline-none focus:border-brand-500"
          />
        </div>

        <div className="flex space-x-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setCategoryFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex-shrink-0 ${
              categoryFilter === 'all'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            All Conditions
          </button>
          <button
            onClick={() => setCategoryFilter('emergency')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex-shrink-0 ${
              categoryFilter === 'emergency'
                ? 'bg-emergency-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            Emergencies
          </button>
          <button
            onClick={() => setCategoryFilter('minor illness')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex-shrink-0 ${
              categoryFilter === 'minor illness'
                ? 'bg-brand-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            Minor Illness
          </button>
        </div>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((c) => {
          const isEmergency = c.category === 'Emergency';
          return (
            <div
              key={c.id}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                    isEmergency
                      ? 'bg-emergency-100 text-emergency-800 dark:bg-emergency-900/60 dark:text-emergency-300'
                      : 'bg-brand-100 text-brand-800 dark:bg-brand-900/60 dark:text-brand-300'
                  }`}>
                    {c.category}
                  </span>
                  <span className="text-xs text-slate-400">
                    {c.questions ? `${c.questions.length} triage questions` : 'Protocol ready'}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {c.name}
                </h3>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                  {c.shortDescription}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => onOpenGuide(c.id)}
                  className="py-2 px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-center space-x-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Guide</span>
                </button>

                <button
                  onClick={() => onStartTriage(c.id)}
                  className={`py-2 px-3 rounded-xl font-black text-xs text-white transition flex items-center justify-center space-x-1 ${
                    isEmergency
                      ? 'bg-emergency-600 hover:bg-emergency-700'
                      : 'bg-brand-600 hover:bg-brand-700'
                  }`}
                >
                  <span>Triage Quiz</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
