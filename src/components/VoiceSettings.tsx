import React, { useState, useEffect, useRef } from 'react';
import { getElKey, getElVoice, saveElKey, saveElVoice, clearElKey, EL_VOICES, speakText, cancelSpeech } from '../services/tts';
import styles from './VoiceSettings.module.css';

interface Props {
  onClose: () => void;
}

export const VoiceSettings: React.FC<Props> = ({ onClose }) => {
  const [key, setKey]         = useState(getElKey);
  const [voice, setVoice]     = useState(getElVoice);
  const [testing, setTesting] = useState(false);
  const [saved, setSaved]     = useState(!!getElKey());
  const [error, setError]     = useState('');
  const overlayRef            = useRef<HTMLDivElement>(null);

  // Close on backdrop click
  const handleOverlay = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  useEffect(() => () => { cancelSpeech(); }, []);

  const handleSave = async () => {
    if (!key.trim()) { setError('Please enter an ElevenLabs API key.'); return; }
    setTesting(true);
    setError('');
    try {
      saveElKey(key.trim());
      saveElVoice(voice);
      // test with a short phrase
      await speakText('Hello! I am ready!');
      setSaved(true);
    } catch {
      setError('Could not connect. Check your API key and try again.');
      clearElKey();
      setSaved(false);
    } finally {
      setTesting(false);
    }
  };

  const handleRemove = () => {
    clearElKey();
    setKey('');
    setSaved(false);
    setError('');
  };

  const handleVoicePreview = async (id: string) => {
    cancelSpeech();
    const cur = getElKey();
    if (!cur) return;
    saveElVoice(id);
    setVoice(id);
    const name = EL_VOICES.find(v => v.id === id)?.name ?? '';
    await speakText(`Hi! I'm ${name}. I'll be your reading voice!`);
  };

  return (
    <div className={styles.overlay} ref={overlayRef} onClick={handleOverlay}>
      <div className={styles.panel}>
        <button className={styles.closeBtn} onClick={onClose}>✕</button>

        <h2 className={styles.title}>🎙️ Voice Settings</h2>

        {/* Status badge */}
        <div className={`${styles.badge} ${saved ? styles.badgeOn : styles.badgeOff}`}>
          {saved ? '✅ ElevenLabs active — human voice' : '⚠️ Using browser voice (robotic)'}
        </div>

        <p className={styles.desc}>
          ElevenLabs gives you a natural, human-sounding voice for the quiz.<br />
          Free plan: <strong>10,000 characters / month</strong> — more than enough for daily use.
        </p>

        <a
          className={styles.link}
          href="https://elevenlabs.io"
          target="_blank"
          rel="noopener noreferrer"
        >
          Get free API key at elevenlabs.io →
        </a>

        <label className={styles.label}>API Key</label>
        <input
          className={styles.input}
          type="password"
          placeholder="sk_..."
          value={key}
          onChange={e => { setKey(e.target.value); setError(''); setSaved(false); }}
          spellCheck={false}
        />

        {error && <p className={styles.error}>⚠️ {error}</p>}

        {/* Voice picker */}
        <label className={styles.label}>Voice</label>
        <div className={styles.voices}>
          {EL_VOICES.map(v => (
            <button
              key={v.id}
              className={`${styles.voiceBtn} ${voice === v.id ? styles.voiceActive : ''}`}
              onClick={() => handleVoicePreview(v.id)}
              title={`Preview ${v.name}`}
            >
              <span className={styles.voiceName}>{v.name}</span>
              <span className={styles.voiceDesc}>{v.desc}</span>
              {voice === v.id && <span className={styles.voiceTick}>✓</span>}
            </button>
          ))}
        </div>
        <p className={styles.previewHint}>Click a voice to hear a preview (requires saved key)</p>

        <div className={styles.actions}>
          {saved && (
            <button className={styles.removeBtn} onClick={handleRemove}>Remove Key</button>
          )}
          <button className={styles.saveBtn} onClick={handleSave} disabled={testing}>
            {testing ? 'Testing…' : saved ? '✓ Saved' : 'Save & Test'}
          </button>
        </div>
      </div>
    </div>
  );
};
