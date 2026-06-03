import React, { useState } from 'react';
import { saveApiKey, searchVideos } from '../services/youtubeApi';
import styles from './ApiKeySetup.module.css';

interface Props {
  onSaved: (key: string) => void;
}

export const ApiKeySetup: React.FC<Props> = ({ onSaved }) => {
  const [key, setKey] = useState('');
  const [testing, setTesting] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'info' | 'input'>('info');

  const handleSave = async () => {
    if (!key.trim()) { setError('Please paste your API key.'); return; }
    setTesting(true);
    setError('');
    try {
      await searchVideos('kids song', key.trim(), 1);
      saveApiKey(key.trim());
      onSaved(key.trim());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid API key. Please try again.');
    } finally {
      setTesting(false);
    }
  };

  if (step === 'info') {
    return (
      <div className={styles.page}>
        <div className={styles.card}>
          <div className={styles.icon}>🎬</div>
          <h1 className={styles.title}>Get Unlimited Videos!</h1>
          <p className={styles.sub}>
            To load lots of YouTube videos for kids, we need a free YouTube API key.
            It takes about 2 minutes to set up!
          </p>

          <ol className={styles.steps}>
            <li>
              <span className={styles.num}>1</span>
              <span>Go to <strong>console.cloud.google.com</strong> and sign in with a Google account</span>
            </li>
            <li>
              <span className={styles.num}>2</span>
              <span>Create a new project (or select an existing one)</span>
            </li>
            <li>
              <span className={styles.num}>3</span>
              <span>Go to <strong>APIs & Services → Library</strong> and enable <strong>YouTube Data API v3</strong></span>
            </li>
            <li>
              <span className={styles.num}>4</span>
              <span>Go to <strong>APIs & Services → Credentials → Create Credentials → API Key</strong></span>
            </li>
            <li>
              <span className={styles.num}>5</span>
              <span>Copy the key and paste it below — it's <strong>free</strong> (10,000 searches/day)</span>
            </li>
          </ol>

          <button className={styles.primaryBtn} onClick={() => setStep('input')}>
            I have my API key →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.icon}>🔑</div>
        <h1 className={styles.title}>Paste Your API Key</h1>
        <p className={styles.sub}>Your key is stored only on this device and never sent anywhere except YouTube.</p>

        <input
          className={styles.input}
          type="text"
          placeholder="AIza..."
          value={key}
          onChange={e => { setKey(e.target.value); setError(''); }}
          onKeyDown={e => e.key === 'Enter' && handleSave()}
          autoFocus
          spellCheck={false}
        />

        {error && <p className={styles.error}>⚠️ {error}</p>}

        <div className={styles.actions}>
          <button className={styles.backBtn} onClick={() => setStep('info')}>← Back</button>
          <button className={styles.primaryBtn} onClick={handleSave} disabled={testing}>
            {testing ? 'Testing key…' : 'Save & Load Videos 🚀'}
          </button>
        </div>
      </div>
    </div>
  );
};
