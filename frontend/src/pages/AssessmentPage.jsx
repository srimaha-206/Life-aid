import React, { useState, useEffect } from 'react';
import { fetchConditionById } from '../services/api.js';
import { QuestionWizard } from '../components/assessment/QuestionWizard.jsx';
import { AlertCircle, Loader2 } from 'lucide-react';

export function AssessmentPage({ conditionId, onComplete, onCancel }) {
  const [condition, setCondition] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (conditionId) {
      setLoading(true);
      setError('');
      fetchConditionById(conditionId)
        .then((data) => setCondition(data))
        .catch((err) => {
          console.error(err);
          setError(`Unable to load condition details: ${err.message}`);
        })
        .finally(() => setLoading(false));
    }
  }, [conditionId]);

  if (loading) {
    return (
      <div className="py-24 text-center space-y-3">
        <Loader2 className="w-10 h-10 text-brand-600 animate-spin mx-auto" />
        <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
          Loading condition triage questions...
        </p>
      </div>
    );
  }

  if (error || !condition) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-emergency-500 mx-auto" />
        <h3 className="text-lg font-bold text-slate-800 dark:text-white">
          {error || 'Condition not found'}
        </h3>
        <button
          onClick={onCancel}
          className="px-5 py-2.5 bg-slate-800 text-white rounded-xl text-xs font-bold"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <QuestionWizard
      condition={condition}
      onComplete={onComplete}
      onCancel={onCancel}
    />
  );
}
