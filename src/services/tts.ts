export const EL_KEY_STORAGE   = 'el_api_key';
export const EL_VOICE_STORAGE = 'el_voice_id';

export const getElKey   = () => localStorage.getItem(EL_KEY_STORAGE)   ?? '';
export const getElVoice = () => localStorage.getItem(EL_VOICE_STORAGE) ?? EL_VOICES[0].id;
export const saveElKey   = (k: string) => localStorage.setItem(EL_KEY_STORAGE,   k.trim());
export const saveElVoice = (v: string) => localStorage.setItem(EL_VOICE_STORAGE, v);
export const clearElKey  = () => { localStorage.removeItem(EL_KEY_STORAGE); localStorage.removeItem(EL_VOICE_STORAGE); };

export const EL_VOICES = [
  { id: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel',    desc: 'Warm & calm'         },
  { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Bella',     desc: 'Soft & friendly'     },
  { id: 'MF3mGyEYCl7XYWbV9V6O', name: 'Elli',      desc: 'Young & energetic'   },
  { id: 'AZnzlk1XvdvUeBnXmlld', name: 'Domi',      desc: 'Confident & bright'  },
  { id: 'jBpfuIE2acCO8z3wKNLl', name: 'Gigi',      desc: 'Childlike & playful' },
] as const;

let currentAudio: HTMLAudioElement | null = null;

export function cancelSpeech() {
  currentAudio?.pause();
  currentAudio = null;
  window.speechSynthesis?.cancel();
}

// ── ElevenLabs ─────────────────────────────────────────────────────────────

async function speakElevenLabs(text: string, onDone?: () => void): Promise<void> {
  const apiKey = getElKey();
  const voiceId = getElVoice();

  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: 'POST',
    headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text,
      model_id: 'eleven_multilingual_v2',
      voice_settings: { stability: 0.45, similarity_boost: 0.80, style: 0.30, use_speaker_boost: true },
    }),
  });

  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${await res.text()}`);

  const blob = await res.blob();
  const url  = URL.createObjectURL(blob);
  currentAudio = new Audio(url);

  await new Promise<void>(resolve => {
    const finish = () => { URL.revokeObjectURL(url); currentAudio = null; resolve(); };
    currentAudio!.onended = finish;
    currentAudio!.onerror = finish;
    currentAudio!.play().catch(finish);
  });

  onDone && setTimeout(onDone, 380);
}

// ── Web Speech (smart voice selection) ─────────────────────────────────────

function getBestVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  return (
    // Edge / Windows: Microsoft neural "Natural" voices
    voices.find(v => v.lang.startsWith('en') && /natural/i.test(v.name))              ??
    // Chrome: Google cloud voices
    voices.find(v => v.lang === 'en-US' && /google/i.test(v.name))                    ??
    // macOS premium (Siri-quality) voices
    voices.find(v => v.lang.startsWith('en') && /samantha|karen|serena|moira/i.test(v.name)) ??
    // Any online (cloud) English voice
    voices.find(v => v.lang === 'en-US' && !v.localService)                            ??
    voices.find(v => v.lang.startsWith('en') && !v.localService)                       ??
    // Offline fallback
    voices.find(v => v.lang === 'en-US')                                               ??
    voices.find(v => v.lang.startsWith('en'))                                          ??
    null
  );
}

function speakWebSpeech(text: string, onDone?: () => void) {
  if (!window.speechSynthesis) { onDone && setTimeout(onDone, 500); return; }
  window.speechSynthesis.cancel();

  const utter    = new SpeechSynthesisUtterance(text);
  utter.rate     = 0.88;
  utter.pitch    = 1.08;
  utter.volume   = 1;

  if (onDone) {
    let fallback: ReturnType<typeof setTimeout>;
    const finish = () => { clearTimeout(fallback); setTimeout(onDone, 380); };
    utter.onend  = finish;
    utter.onerror = finish;
    fallback = setTimeout(onDone, 8000);
  }

  const trySpeak = () => {
    const v = getBestVoice();
    if (v) utter.voice = v;
    window.speechSynthesis.speak(utter);
  };

  if (window.speechSynthesis.getVoices().length > 0) {
    trySpeak();
  } else {
    window.speechSynthesis.addEventListener('voiceschanged', trySpeak, { once: true });
  }
}

// ── Public API ──────────────────────────────────────────────────────────────

export async function speakText(text: string, onDone?: () => void) {
  if (getElKey()) {
    try {
      await speakElevenLabs(text, onDone);
      return;
    } catch (err) {
      console.warn('ElevenLabs TTS failed, falling back to Web Speech:', err);
    }
  }
  speakWebSpeech(text, onDone);
}
