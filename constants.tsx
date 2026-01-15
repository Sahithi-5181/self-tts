
import { VoiceName, VoiceProfile } from './types';

export const MAX_TOKENS = 8192;

export const VOICE_PROFILES: VoiceProfile[] = [
  { id: '1', name: VoiceName.KORE, label: 'Kore', description: 'Bright, energetic, and clear.' },
  { id: '2', name: VoiceName.PUCK, label: 'Puck', description: 'Youthful, friendly, and soft.' },
  { id: '3', name: VoiceName.CHARON, label: 'Charon', description: 'Deep, authoritative, and calm.' },
  { id: '4', name: VoiceName.ZEPHYR, label: 'Zephyr', description: 'Airy, warm, and comforting.' },
  { id: '5', name: VoiceName.FENRIR, label: 'Fenrir', description: 'Strong, resonant, and steady.' }
];

export const STYLE_PRESETS = [
  'Narrative',
  'Storytelling',
  'Deep/Emotional',
  'Professional/Corporate',
  'Cheerful/Upbeat',
  'Whispering/Intimate'
];
