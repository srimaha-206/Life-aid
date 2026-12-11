import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Pause, Play, RotateCcw, Headphones } from 'lucide-react';

export function AudioNarrator({ steps = [], summary = '' }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setIsSupported(true);
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!isSupported || steps.length === 0) return null;

  const speakText = (text, onEndCallback) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95; // Calm, clear pacing for stressful situations
    utterance.pitch = 1.0;
    utterance.onend = () => {
      if (onEndCallback) onEndCallback();
    };
    utterance.onerror = () => {
      setIsPlaying(false);
    };
    window.speechSynthesis.speak(utterance);
  };

  const startNarration = () => {
    setIsPlaying(true);
    setCurrentStepIndex(0);

    // Speak introduction summary then steps sequentially
    const fullNarrative = [
      `Emergency First Aid Guidance. ${summary}`,
      ...steps.map((s, idx) => `Step ${idx + 1}: ${s}`)
    ];

    let i = 0;
    const playNext = () => {
      if (i < fullNarrative.length) {
        setCurrentStepIndex(i === 0 ? 0 : i - 1);
        speakText(fullNarrative[i], () => {
          i++;
          playNext();
        });
      } else {
        setIsPlaying(false);
        setCurrentStepIndex(-1);
      }
    };

    playNext();
  };

  const stopNarration = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setCurrentStepIndex(-1);
  };

  return (
    <div className="bg-brand-50/80 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-800/80 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-brand-600 text-white rounded-xl shadow-xs">
          <Headphones className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Hands-Free Voice Instructions (Audio Narrator)
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Listen to step-by-step guidance aloud while keeping your hands free on the patient.
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        {isPlaying ? (
          <button
            onClick={stopNarration}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-brand-700 hover:bg-brand-800 text-white rounded-xl text-xs font-bold shadow transition"
          >
            <Pause className="w-3.5 h-3.5 fill-current" />
            <span>Stop Audio</span>
          </button>
        ) : (
          <button
            onClick={startNarration}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow transition active:scale-95"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Read Instructions Aloud</span>
          </button>
        )}
      </div>
    </div>
  );
}
