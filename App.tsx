
import React, { useState, useCallback, useRef } from 'react';
import { Language, VoiceName, TTSState } from './types';
import { VOICE_PROFILES, STYLE_PRESETS, MAX_TOKENS } from './constants';
import { ttsService } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<TTSState>({
    text: '',
    language: Language.ENGLISH,
    voice: VoiceName.ZEPHYR,
    style: 'Narrative',
    isProcessing: false,
    audioUrl: null,
    error: null,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleGenerate = async () => {
    if (!state.text.trim()) {
      setState(prev => ({ ...prev, error: 'Please enter some text to synthesize.' }));
      return;
    }

    if (state.text.length > MAX_TOKENS) {
      setState(prev => ({ ...prev, error: `Text exceeds the maximum limit of ${MAX_TOKENS} tokens.` }));
      return;
    }

    setState(prev => ({ ...prev, isProcessing: true, error: null, audioUrl: null }));

    try {
      const url = await ttsService.generateTTS(
        state.text,
        state.language,
        state.voice,
        state.style
      );
      setState(prev => ({ ...prev, audioUrl: url, isProcessing: false }));
    } catch (err: any) {
      setState(prev => ({ ...prev, error: err.message, isProcessing: false }));
    }
  };

  const updateField = (field: keyof TTSState, value: any) => {
    setState(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        {/* Header */}
        <header className="bg-indigo-600 px-8 py-6 text-white flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">PolyVoice TTS Studio</h1>
            <p className="text-indigo-100 text-sm mt-1">Professional Grade AI Speech Synthesis</p>
          </div>
          <div className="hidden sm:flex space-x-2">
            <span className="bg-indigo-500 text-xs px-2 py-1 rounded border border-indigo-400">Gemini 2.5 Flash</span>
            <span className="bg-indigo-500 text-xs px-2 py-1 rounded border border-indigo-400">Multi-Lingual</span>
          </div>
        </header>

        <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Controls */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Target Content</label>
              <textarea
                value={state.text}
                onChange={(e) => updateField('text', e.target.value)}
                placeholder={state.language === Language.TELUGU ? "ఇక్కడ వచనాన్ని టైప్ చేయండి..." : "Type or paste your text here..."}
                className="w-full h-48 p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none text-slate-800"
              />
              <div className="flex justify-between mt-2 text-xs text-slate-400">
                <span>{state.text.length} characters</span>
                <span>Max {MAX_TOKENS} tokens</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Language</label>
                <div className="flex p-1 bg-slate-100 rounded-lg">
                  <button
                    onClick={() => updateField('language', Language.ENGLISH)}
                    className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all ${state.language === Language.ENGLISH ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    English (US)
                  </button>
                  <button
                    onClick={() => updateField('language', Language.TELUGU)}
                    className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all ${state.language === Language.TELUGU ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Telugu (IN)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Speaking Style</label>
                <select
                  value={state.style}
                  onChange={(e) => updateField('style', e.target.value)}
                  className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 focus:ring-2 focus:ring-indigo-500"
                >
                  {STYLE_PRESETS.map(style => (
                    <option key={style} value={style}>{style}</option>
                  ))}
                  <option value="Custom">Custom Prompted...</option>
                </select>
              </div>
            </div>
          </div>

          {/* Voice Sidebar */}
          <div className="space-y-6 bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Voice Profiles</h3>
            <div className="space-y-3">
              {VOICE_PROFILES.map(profile => (
                <button
                  key={profile.id}
                  onClick={() => updateField('voice', profile.name)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${state.voice === profile.name ? 'bg-white border-indigo-500 shadow-md ring-1 ring-indigo-500' : 'bg-transparent border-slate-200 hover:border-indigo-300 hover:bg-white'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-semibold text-sm ${state.voice === profile.name ? 'text-indigo-600' : 'text-slate-700'}`}>{profile.label}</span>
                    {state.voice === profile.name && <i className="fas fa-check-circle text-indigo-500"></i>}
                  </div>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{profile.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="bg-slate-50 px-8 py-6 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <button
              onClick={handleGenerate}
              disabled={state.isProcessing}
              className={`w-full sm:w-auto px-10 py-3 rounded-full font-bold text-white shadow-lg transition-all flex items-center justify-center space-x-3 ${state.isProcessing ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-0.5 active:translate-y-0'}`}
            >
              {state.isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Synthesizing...</span>
                </>
              ) : (
                <>
                  <i className="fas fa-magic"></i>
                  <span>Generate Speech</span>
                </>
              )}
            </button>

            {state.audioUrl && !state.isProcessing && (
              <div className="flex-1 w-full sm:w-auto flex flex-col sm:flex-row items-center gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <audio
                  ref={audioRef}
                  src={state.audioUrl}
                  controls
                  className="w-full sm:max-w-xs"
                />
                <a
                  href={state.audioUrl}
                  download={`polyvoice-${state.language}-${Date.now()}.wav`}
                  className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-800 font-semibold px-4 py-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 transition-colors"
                >
                  <i className="fas fa-download"></i>
                  <span>Download WAV</span>
                </a>
              </div>
            )}
          </div>

          {state.error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-100 text-red-600 rounded-lg flex items-center space-x-3 text-sm animate-in shake duration-500">
              <i className="fas fa-exclamation-triangle"></i>
              <span>{state.error}</span>
            </div>
          )}
        </div>
      </div>

      <footer className="mt-8 text-slate-400 text-xs text-center space-y-2">
        <p>© 2024 PolyVoice TTS Studio • Built with Gemini 2.5 AI</p>
        <p>Supports English (en-US) and Telugu (te-IN) Content</p>
      </footer>
    </div>
  );
};

export default App;
