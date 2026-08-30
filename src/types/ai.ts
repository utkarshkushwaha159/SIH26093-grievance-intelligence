/* ============================================
   TypeScript Types — AI Analysis Domain
   ============================================ */

export interface AIAnalysisState {
  stage: 'idle' | 'listening' | 'processing' | 'analyzing' | 'complete';
  language?: string;
  category?: string;
  urgency: 'low' | 'moderate' | 'high' | 'critical';
  distressLevel: 'none' | 'mild' | 'elevated' | 'high';
  sviScore: number;
  signals: AIObservedSignal[];
  whyThisMatters?: string;
  transcript?: string;
  processingMessages: string[];
  confidence: number;
}

export interface AIObservedSignal {
  id: string;
  label: string;
  type: 'fear' | 'threat' | 'urgency' | 'repeated' | 'vulnerability' | 'distress';
  detected: boolean;
  severity: 'low' | 'moderate' | 'high';
}

export interface SilentModeResponse {
  safetyStatus: 'safe' | 'unsafe' | 'need_help' | null;
  category?: string;
  urgencyLevel: 'low' | 'moderate' | 'high' | 'critical';
  additionalText?: string;
  timestamp: string;
}

export interface VoiceRecordingState {
  isRecording: boolean;
  isPaused: boolean;
  duration: number;
  waveformData: number[];
  transcript: string;
  isTranscribing: boolean;
}

export type AIProcessingMessage =
  | 'Understanding your message…'
  | 'Extracting key details…'
  | 'Checking related cases…'
  | 'Preparing your case brief…'
  | 'Analyzing urgency indicators…'
  | 'Connecting with historical intelligence…';
