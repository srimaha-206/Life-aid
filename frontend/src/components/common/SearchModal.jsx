import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Activity, AlertCircle } from 'lucide-react';
import { fetchConditions } from '../../services/api.js';

export function SearchModal({ isOpen, onClose, onSelectCondition }) {
  const [query, setQuery] = useState('');
  const [conditions, setConditions] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      fetchConditions().then(data => {
        setConditions(data || []);
        setFiltered(data || []);
      }).catch(err => console.error(err));
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setFiltered(conditions);
    } else {
      const q = query.toLowerCase().trim();
      const res = conditions.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      );
      setFiltered(res);
    }
  }, [query, conditions]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Search Bar */}
        <div className="relative border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center">
          <Search className="w-5 h-5 text-slate-400 mr-3 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search emergency condition or symptoms (e.g. bleeding, burn, fever, choking)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400 outline-none text-base sm:text-lg"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400 mr-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
          >
            <span className="text-xs font-semibold px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">ESC</span>
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1.5">
          {filtered.length > 0 ? (
            filtered.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  onSelectCondition(c.id);
                  onClose();
                }}
                className="w-full text-left p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between group transition border border-transparent hover:border-slate-200"
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg mt-0.5 ${
                    c.category === 'Emergency'
                      ? 'bg-emergency-50 text-emergency-600 dark:bg-emergency-950/50'
                      : 'bg-brand-50 text-brand-600 dark:bg-brand-950/50'
                  }`}>
                    {c.category === 'Emergency' ? (
                      <AlertCircle className="w-5 h-5" />
                    ) : (
                      <Activity className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-slate-900 dark:text-slate-100 group-hover:text-brand-600">
                        {c.name}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        c.category === 'Emergency'
                          ? 'bg-emergency-100 text-emergency-800'
                          : 'bg-brand-100 text-brand-800'
                      }`}>
                        {c.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                      {c.shortDescription}
                    </p>
                  </div>
                </div>

                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-600 group-hover:translate-x-1 transition-transform" />
              </button>
            ))
          ) : (
            <div className="p-8 text-center text-slate-500">
              <p className="text-base font-semibold">No conditions found for "{query}"</p>
              <p className="text-xs mt-1">Try searching for keywords like burn, cut, fever, sprain, or collapse.</p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="bg-slate-50 dark:bg-slate-800/50 px-4 py-2 text-xs text-slate-500 flex justify-between items-center border-t border-slate-200 dark:border-slate-800">
          <span>{filtered.length} condition guides available</span>
          <span>Press Enter or click to start triage</span>
        </div>
      </div>
    </div>
  );
}
