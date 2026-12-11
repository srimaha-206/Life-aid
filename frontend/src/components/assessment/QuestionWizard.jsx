import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { ProgressBar } from './ProgressBar.jsx';
import { QuestionCard } from './QuestionCard.jsx';
import { submitAssessment } from '../../services/api.js';

export function QuestionWizard({ condition, onComplete, onCancel }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!condition || !condition.questions || condition.questions.length === 0) {
    return (
      <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md">
        <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-3" />
        <h3 className="text-lg font-bold">No triage questions found for this condition.</h3>
        <button
          onClick={onCancel}
          className="mt-4 px-4 py-2 bg-slate-800 text-white rounded-xl text-sm"
        >
          Return to Catalog
        </button>
      </div>
    );
  }

  const currentQuestion = condition.questions[currentStepIndex];
  const currentAnswer = answers[currentQuestion.id];
  const isLastStep = currentStepIndex === condition.questions.length - 1;

  const handleSelectOption = (value) => {
    setErrorMsg('');
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: value
    }));
  };

  const handleNext = () => {
    if (!currentAnswer) {
      setErrorMsg('Please select an option before continuing.');
      return;
    }

    if (!isLastStep) {
      setCurrentStepIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    setErrorMsg('');
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onCancel();
    }
  };

  const handleSubmit = async () => {
    if (!currentAnswer) {
      setErrorMsg('Please select an option before completing.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const result = await submitAssessment(condition.id, answers);
      onComplete(result);
    } catch (err) {
      console.error('Assessment submission error:', err);
      setErrorMsg(err.message || 'Failed to calculate risk level. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-6 sm:py-10 px-4">
      {/* Top Navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={handleBack}
          className="flex items-center space-x-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{currentStepIndex === 0 ? 'Cancel Assessment' : 'Previous Step'}</span>
        </button>

        <span className="text-xs font-medium text-slate-400">
          Rule-Based Triage Assessment
        </span>
      </div>

      {/* Progress Bar */}
      <ProgressBar
        currentStep={currentStepIndex}
        totalSteps={condition.questions.length}
        conditionName={condition.name}
      />

      {/* Question Card */}
      <QuestionCard
        question={currentQuestion}
        selectedValue={currentAnswer}
        onSelectOption={handleSelectOption}
      />

      {/* Error Message */}
      {errorMsg && (
        <div className="mt-4 p-3.5 bg-emergency-50 dark:bg-emergency-950/50 border border-emergency-200 dark:border-emergency-800 text-emergency-700 dark:text-emergency-300 text-xs sm:text-sm font-semibold rounded-xl flex items-center space-x-2 animate-shake">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Bottom Actions */}
      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleBack}
          className="px-5 py-3.5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition text-sm"
        >
          {currentStepIndex === 0 ? 'Back to Conditions' : 'Back'}
        </button>

        <button
          type="button"
          disabled={isSubmitting}
          onClick={handleNext}
          className={`flex-1 py-3.5 px-6 rounded-2xl font-black text-sm sm:text-base text-white shadow-lg transition-all flex items-center justify-center space-x-2 active:scale-95 ${
            isLastStep
              ? 'bg-emergency-600 hover:bg-emergency-700 shadow-emergency-600/30'
              : 'bg-brand-600 hover:bg-brand-700 shadow-brand-600/30'
          }`}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Evaluating Rule Engine...</span>
            </>
          ) : isLastStep ? (
            <>
              <CheckCircle className="w-5 h-5" />
              <span>EVALUATE RISK & GET GUIDANCE</span>
            </>
          ) : (
            <>
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
