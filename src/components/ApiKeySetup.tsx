import React, { useState, lazy, Suspense } from 'react';
import { saveApiKey, searchVideos } from '../services/youtubeApi';
import styles from './ApiKeySetup.module.css';

// Lazy-load the QR scanner so the 370KB decoder only downloads when needed
const QrScanner = lazy(() => import('./QrScanner').then(m => ({ default: m.QrScanner })));

interface Props {
  onSaved: (key: string) => void;
}

export const ApiKeySetup: React.FC<Props> = ({ onSaved }) => {
  const [key,        setKey]        = useState('');
  const [testing,    setTesting]    = useState(false);
  const [error,      setError]      = useState('');
  const [step,       setStep]       = useState<'info' | 'input'>('info');
  const [showScanner, setShowScanner] = useState(false);

  const handleSave = async (apiKey = key) => {
    if (!apiKey.trim()) { setError('Please paste your API key.'); return; }
    setTesting(true);
    setError('');
    try {
      await searchVideos('kids song', apiKey.trim(), 1);
      saveApiKey(apiKey.trim());
      onSaved(apiKey.trim());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid API key. Please try again.');
    } finally {
      setTesting(false);
    }
  };

  const handleQrScan = (text: string) => {
    setShowScanner(false);
    setKey(text);
    setError('');
    // Auto-test and save the scanned key
    handleSave(text);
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
              <span>Go to <strong>APIs &amp; Services → Library</strong> and enable <strong>YouTube Data API v3</strong></span>
            </li>
            <li>
              <span className={styles.num}>4</span>
              <span>Go to <strong>APIs &amp; Services → Credentials → Create Credentials → API Key</strong></span>
            </li>
            <li>
              <span className={styles.num}>5</span>
              <span>Copy the key and paste it — or generate a QR code and scan it. It's <strong>free</strong> (10,000 searches/day)</span>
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
        <h1 className={styles.title}>Enter Your API Key</h1>
        <p className={styles.sub}>Stored only on this device — never sent anywhere except YouTube.</p>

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

        {/* QR scan option */}
        <div className={styles.orDivider}><span>or</span></div>

        <button className={styles.qrBtn} onClick={() => setShowScanner(true)}>
          <span className={styles.qrIcon}>📷</span>
          Scan QR Code
        </button>

        <p className={styles.qrHint}>
          Generate a QR code from your API key at any free QR generator site, then scan it here.
        </p>

        <div className={styles.actions}>
          <button className={styles.backBtn} onClick={() => setStep('info')}>← Back</button>
          <button className={styles.primaryBtn} onClick={() => handleSave()} disabled={testing}>
            {testing ? 'Testing key…' : 'Save & Load Videos 🚀'}
          </button>
        </div>
      </div>

      {showScanner && (
        <Suspense fallback={null}>
          <QrScanner
            onScan={handleQrScan}
            onClose={() => setShowScanner(false)}
          />
        </Suspense>
      )}
    </div>
  );
};
