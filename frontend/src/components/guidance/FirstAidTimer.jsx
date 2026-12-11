import React, { useState, useEffect, useRef } from 'react';
import { Timer, Play, Pause, RotateCcw, Volume2, VolumeX, Activity } from 'lucide-react';

export function FirstAidTimer({ timerConfig }) {
  if (!timerConfig) return null;

  const initialDuration = timerConfig.durationSeconds || 300;
  const [timeLeft, setTimeLeft] = useState(initialDuration);
  const [isRunning, setIsRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);

  const timerRef = useRef(null);
  const metronomeRef = useRef(null);
  const audioContextRef = useRef(null);

  // Play synthetic web audio beep without needing external audio files
  const playBeep = (freq = 880, type = 'sine', duration = 0.15) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioCtx();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn('Audio synthesis unavailable:', e);
    }
  };

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            setIsCompleted(true);
            playBeep(587.33, 'triangle', 0.5);
            setTimeout(() => playBeep(880, 'triangle', 0.8), 300);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning, timeLeft]);

  // CPR Metronome Beat if cadenceBpm is present
  useEffect(() => {
    if (isRunning && timerConfig.cadenceBpm) {
      const intervalMs = (60 / timerConfig.cadenceBpm) * 1000;
      metronomeRef.current = setInterval(() => {
        playBeep(440, 'square', 0.05);
      }, intervalMs);
    } else {
      clearInterval(metronomeRef.current);
    }
    return () => clearInterval(metronomeRef.current);
  }, [isRunning, timerConfig.cadenceBpm, soundEnabled]);

  const toggleTimer = () => {
    if (timeLeft === 0) {
      setTimeLeft(initialDuration);
      setIsCompleted(false);
    }
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(initialDuration);
    setIsCompleted(false);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const progressPercent = ((initialDuration - timeLeft) / initialDuration) * 100;

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-6 sm:p-8 border border-slate-700 shadow-xl space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 bg-brand-500/20 text-brand-400 rounded-xl">
            <Timer className="w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold">
              {timerConfig.title || 'First-Aid Action Timer'}
            </h3>
            <p className="text-xs text-slate-400">
              {timerConfig.description || 'Time your first-aid intervention for clinical efficacy.'}
            </p>
          </div>
        </div>

        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="p-2 text-slate-400 hover:text-white rounded-lg transition"
          title={soundEnabled ? 'Mute Chimes' : 'Enable Chimes'}
        >
          {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-slate-600" />}
        </button>
      </div>

      {/* Big Digital Display */}
      <div className="text-center py-4">
        <div className="text-5xl sm:text-6xl font-black font-mono tracking-widest text-brand-400">
          {formattedTime}
        </div>
        {timerConfig.cadenceBpm && (
          <div className="mt-2 inline-flex items-center space-x-2 text-xs font-bold text-amber-400 bg-amber-950/60 px-3 py-1 rounded-full border border-amber-800/80">
            <Activity className={`w-4 h-4 ${isRunning ? 'animate-bounce' : ''}`} />
            <span>CPR Metronome: {timerConfig.cadenceBpm} BPM (Hard & Fast)</span>
          </div>
        )}
        {isCompleted && (
          <p className="mt-2 text-xs font-bold text-emerald-400 animate-pulse">
            ✓ PROTOCOL TIME COMPLETE! Reassess patient condition.
          </p>
        )}
      </div>

      {/* Progress Line */}
      <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
        <div
          className="bg-brand-500 h-full rounded-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-4 pt-2">
        <button
          onClick={toggleTimer}
          className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-black text-sm shadow-lg transition active:scale-95 ${
            isRunning
              ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
              : 'bg-brand-600 hover:bg-brand-500 text-white'
          }`}
        >
          {isRunning ? (
            <>
              <Pause className="w-4 h-4 fill-current" />
              <span>PAUSE</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>{timeLeft === 0 ? 'RESTART' : 'START TIMER'}</span>
            </>
          )}
        </button>

        <button
          onClick={resetTimer}
          className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-2xl border border-slate-700 transition"
          title="Reset"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
