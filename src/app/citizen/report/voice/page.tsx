'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Mic, MicOff, Pause, Play, Square, ArrowRight, AlertTriangle, Info } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SVIIndicator, UrgencyIndicator } from '@/components/ui/SVIIndicator';
import { cn, formatDuration, delay } from '@/lib/utils';
import { AI_DISCLAIMER, SVI_LABEL, AI_PROCESSING_MESSAGES } from '@/lib/constants';

/* ============================================
   VOICE REPORTING PAGE
   Golden demo scenario — most important screen
   ============================================ */

// Demo transcript segments (Hindi with progressive reveal)
const TRANSCRIPT_SEGMENTS = [
  { text: 'मुझे पिछले कुछ दिनों से...', delay: 1500 },
  { text: 'मुझे पिछले कुछ दिनों से एक स्थानीय अधिकारी से बहुत परेशानी हो रही है।', delay: 3000 },
  { text: 'मुझे पिछले कुछ दिनों से एक स्थानीय अधिकारी से बहुत परेशानी हो रही है। वो बार-बार धमकी दे रहे हैं...', delay: 5000 },
  { text: 'मुझे पिछले कुछ दिनों से एक स्थानीय अधिकारी से बहुत परेशानी हो रही है। वो बार-बार धमकी दे रहे हैं और मैंने पहले भी शिकायत की थी लेकिन कोई कार्रवाई नहीं हुई।', delay: 7500 },
  { text: 'मुझे पिछले कुछ दिनों से एक स्थानीय अधिकारी से बहुत परेशानी हो रही है। वो बार-बार धमकी दे रहे हैं और मैंने पहले भी शिकायत की थी लेकिन कोई कार्रवाई नहीं हुई। मुझे अपनी सुरक्षा की चिंता है…', delay: 10000 },
];

// AI analysis stages
const AI_STAGES = [
  { time: 2000, language: 'Hindi', category: null, urgency: 'low' as const, distress: 'none' as const, svi: 15, signals: [] as string[] },
  { time: 4000, language: 'Hindi', category: 'Harassment', urgency: 'moderate' as const, distress: 'mild' as const, svi: 38, signals: ['Repeated incident described'] },
  { time: 6500, language: 'Hindi', category: 'Harassment', urgency: 'high' as const, distress: 'elevated' as const, svi: 62, signals: ['Repeated incident described', 'Threat-related terms'] },
  { time: 9000, language: 'Hindi', category: 'Harassment', urgency: 'high' as const, distress: 'high' as const, svi: 78, signals: ['Repeated incident described', 'Threat-related terms', 'Previous unresolved complaints'] },
  { time: 11000, language: 'Hindi', category: 'Harassment', urgency: 'high' as const, distress: 'high' as const, svi: 82, signals: ['Fear-related language', 'Threat-related terms', 'Repeated incident described', 'Elevated urgency in speech', 'Previous unresolved complaints'] },
];

export default function VoiceReportingPage() {
  const router = useRouter();
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [currentAIStage, setCurrentAIStage] = useState(0);
  const [waveformData, setWaveformData] = useState<number[]>(Array(40).fill(0.1));
  const [showAssistance, setShowAssistance] = useState(false);
  const [processingMessage, setProcessingMessage] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [recordingStartTime, setRecordingStartTime] = useState<number | null>(null);

  const ai = AI_STAGES[currentAIStage] || AI_STAGES[0];

  // Timer
  useEffect(() => {
    if (!isRecording || isPaused) return;
    const timer = setInterval(() => setDuration(d => d + 1), 1000);
    return () => clearInterval(timer);
  }, [isRecording, isPaused]);

  // Waveform animation
  useEffect(() => {
    if (!isRecording || isPaused) return;
    const interval = setInterval(() => {
      setWaveformData(Array(40).fill(0).map(() => Math.random() * 0.7 + 0.15));
    }, 120);
    return () => clearInterval(interval);
  }, [isRecording, isPaused]);

  // Demo transcript and AI analysis progression
  useEffect(() => {
    if (!isRecording || isPaused || !recordingStartTime) return;

    const elapsed = Date.now() - recordingStartTime;

    // Update transcript
    for (let i = TRANSCRIPT_SEGMENTS.length - 1; i >= 0; i--) {
      if (elapsed >= TRANSCRIPT_SEGMENTS[i].delay) {
        setTranscript(TRANSCRIPT_SEGMENTS[i].text);
        break;
      }
    }

    // Update AI analysis
    for (let i = AI_STAGES.length - 1; i >= 0; i--) {
      if (elapsed >= AI_STAGES[i].time) {
        setCurrentAIStage(i);
        break;
      }
    }

    // Trigger immediate assistance when SVI becomes high
    if (elapsed >= 9000 && !showAssistance) {
      setShowAssistance(true);
    }

    const check = setInterval(() => {
      const now = Date.now() - (recordingStartTime || 0);
      for (let i = TRANSCRIPT_SEGMENTS.length - 1; i >= 0; i--) {
        if (now >= TRANSCRIPT_SEGMENTS[i].delay) { setTranscript(TRANSCRIPT_SEGMENTS[i].text); break; }
      }
      for (let i = AI_STAGES.length - 1; i >= 0; i--) {
        if (now >= AI_STAGES[i].time) { setCurrentAIStage(i); break; }
      }
      if (now >= 9000 && !showAssistance) setShowAssistance(true);
    }, 500);

    return () => clearInterval(check);
  }, [isRecording, isPaused, recordingStartTime, showAssistance]);

  const startRecording = () => {
    setIsRecording(true);
    setRecordingStartTime(Date.now());
  };

  const stopRecording = async () => {
    setIsRecording(false);
    setWaveformData(Array(40).fill(0.1));

    // Simulate AI processing
    for (const msg of AI_PROCESSING_MESSAGES) {
      setProcessingMessage(msg);
      await delay(1200);
    }
    setIsComplete(true);
  };

  const proceedToPreview = () => {
    router.push('/citizen/report/preview');
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-8">
      <div className="container-full">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* ---- Main Area (3 cols) ---- */}
          <div className="lg:col-span-3">
            <div className="max-w-2xl mx-auto">
              <h1 className="text-heading-2 text-text-primary mb-2">Voice Reporting</h1>
              <p className="text-body text-text-secondary mb-8">
                Speak in your own language. We&rsquo;ll listen, transcribe, and help structure your report.
              </p>

              {/* Microphone Area */}
              <div className="flex flex-col items-center mb-8">
                <div className="relative mb-6">
                  {/* Pulse rings when recording */}
                  {isRecording && !isPaused && (
                    <>
                      <div className="absolute inset-0 rounded-full border-2 border-brand-300 animate-breathe scale-125" />
                      <div className="absolute inset-0 rounded-full border border-brand-200 animate-breathe scale-150" style={{ animationDelay: '0.5s' }} />
                    </>
                  )}

                  <button
                    onClick={isRecording ? stopRecording : startRecording}
                    className={cn(
                      'relative z-10 w-28 h-28 rounded-full flex items-center justify-center transition-all duration-300',
                      isRecording
                        ? 'bg-coral-500 text-white shadow-lg scale-105'
                        : 'bg-brand-600 text-white hover:bg-brand-700 hover:scale-105 shadow-md',
                    )}
                    aria-label={isRecording ? 'Stop recording' : 'Start recording'}
                  >
                    {isRecording ? (
                      <Square className="w-8 h-8" fill="currentColor" />
                    ) : (
                      <Mic className="w-10 h-10" />
                    )}
                  </button>
                </div>

                {/* Status */}
                <div className="text-center mb-4">
                  {isRecording ? (
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-coral-500 rounded-full animate-pulse" />
                      <span className="text-sm font-medium text-coral-600">Recording</span>
                      <span className="text-sm font-mono text-text-tertiary">{formatDuration(duration)}</span>
                    </div>
                  ) : isComplete ? (
                    <span className="text-sm font-medium text-sage-500">Recording complete</span>
                  ) : (
                    <span className="text-sm text-text-secondary">Tap to begin speaking</span>
                  )}
                </div>

                {/* Waveform */}
                {isRecording && (
                  <div className="flex items-center justify-center gap-[2px] h-12 w-full max-w-xs">
                    {waveformData.map((v, i) => (
                      <div
                        key={i}
                        className="w-1 bg-brand-400 rounded-full transition-all duration-100"
                        style={{ height: `${v * 48}px` }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Live Transcript */}
              {transcript && (
                <div className="bg-surface-white rounded-xl border border-border-light p-6 mb-6 animate-fade-in">
                  <p className="text-caption text-text-tertiary mb-3">LIVE TRANSCRIPT</p>
                  <p className="text-body-lg leading-relaxed" style={{ fontFamily: 'var(--font-hindi)' }}>
                    {transcript}
                  </p>
                </div>
              )}

              {/* Processing Messages */}
              {processingMessage && !isComplete && (
                <div className="flex items-center justify-center gap-3 py-8 animate-fade-in">
                  <div className="w-5 h-5 rounded-full border-2 border-brand-200 border-t-brand-500 animate-spin" />
                  <span className="text-body text-text-secondary">{processingMessage}</span>
                </div>
              )}

              {/* Complete — Proceed */}
              {isComplete && (
                <div className="text-center animate-fade-in">
                  <p className="text-body text-text-secondary mb-4">
                    Your report has been analyzed. Review your case before submitting.
                  </p>
                  <Button onClick={proceedToPreview} size="lg" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                    Review Case Preview
                  </Button>
                </div>
              )}

              {/* Immediate Assistance Trigger */}
              {showAssistance && isRecording && (
                <div className="bg-coral-50 border border-coral-200 rounded-xl p-5 mt-6 animate-slide-in-up">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-coral-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-coral-700 mb-1">
                        Your responses indicate that you may need immediate support.
                      </p>
                      <p className="text-sm text-coral-600 mb-3">
                        You can pause recording and get support before continuing.
                      </p>
                      <div className="flex gap-2">
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => { setIsRecording(false); router.push('/citizen/assistance'); }}
                        >
                          Get Support Now
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => setShowAssistance(false)}>
                          Continue Recording
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ---- AI Analysis Panel (2 cols) ---- */}
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-24 space-y-4">
              <div className="bg-surface-white rounded-xl border border-border-light p-5">
                <p className="text-caption text-text-tertiary mb-4">AI ANALYSIS</p>

                {!isRecording && currentAIStage === 0 ? (
                  <p className="text-sm text-text-tertiary py-4 text-center">
                    Analysis will appear when you start speaking.
                  </p>
                ) : (
                  <div className="space-y-5 stagger-children">
                    {/* Language */}
                    {ai.language && (
                      <AnalysisRow label="Language" value={ai.language} />
                    )}

                    {/* Category */}
                    {ai.category && (
                      <AnalysisRow label="Category" value={ai.category} highlight />
                    )}

                    {/* Urgency */}
                    <div>
                      <p className="text-xs text-text-tertiary mb-1.5">Urgency</p>
                      <UrgencyIndicator level={ai.urgency} />
                    </div>

                    {/* Distress */}
                    <div>
                      <p className="text-xs text-text-tertiary mb-1.5">Distress Indicators</p>
                      <span className={cn(
                        'text-sm font-medium',
                        ai.distress === 'high' ? 'text-status-critical' :
                        ai.distress === 'elevated' ? 'text-status-high' :
                        ai.distress === 'mild' ? 'text-status-moderate' : 'text-status-low',
                      )}>
                        {ai.distress === 'none' ? 'None detected' : ai.distress.charAt(0).toUpperCase() + ai.distress.slice(1)}
                      </span>
                    </div>

                    {/* SVI */}
                    <div className="pt-2 border-t border-border-light">
                      <p className="text-xs text-text-tertiary mb-3">{SVI_LABEL}</p>
                      <SVIIndicator score={ai.svi} size="md" showDisclaimer />
                    </div>
                  </div>
                )}
              </div>

              {/* Signals Observed */}
              {ai.signals.length > 0 && (
                <div className="bg-surface-white rounded-xl border border-border-light p-5 animate-slide-in-right">
                  <p className="text-caption text-text-tertiary mb-3">SIGNALS OBSERVED</p>
                  <ul className="space-y-2.5">
                    {ai.signals.map((signal, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
                        <div className="w-1.5 h-1.5 rounded-full bg-coral-400 mt-1.5 flex-shrink-0" />
                        {signal}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Why This Matters */}
              {ai.svi >= 60 && (
                <div className="bg-amber-50 rounded-xl border border-amber-200 p-5 animate-slide-in-right">
                  <div className="flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-amber-700 mb-1">WHY THIS MATTERS</p>
                      <p className="text-sm text-amber-700">
                        Your responses indicate elevated urgency. The system may offer immediate support options.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Disclaimer */}
              <p className="text-xs text-text-tertiary text-center leading-tight px-4">
                {AI_DISCLAIMER}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalysisRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div>
      <p className="text-xs text-text-tertiary mb-1">{label}</p>
      <p className={cn('text-sm font-medium', highlight ? 'text-brand-700' : 'text-text-primary')}>
        {value}
      </p>
    </div>
  );
}
