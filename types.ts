
export enum Language {
  ENGLISH = 'en-US',
  TELUGU = 'te-IN'
}

export enum VoiceName {
  KORE = 'Kore',
  PUCK = 'Puck',
  CHARON = 'Charon',
  ZEPHYR = 'Zephyr',
  FENRIR = 'Fenrir'
}

export interface VoiceProfile {
  id: string;
  name: VoiceName;
  label: string;
  description: string;
}

export interface TTSState {
  text: string;
  language: Language;
  voice: VoiceName;
  style: string;
  isProcessing: boolean;
  audioUrl: string | null;
  error: string | null;
}
