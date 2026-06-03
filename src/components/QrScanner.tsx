import React, { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import styles from './QrScanner.module.css';

interface Props {
  onScan: (text: string) => void;
  onClose: () => void;
}

const READER_ID = 'qr-scan-box';

export const QrScanner: React.FC<Props> = ({ onScan, onClose }) => {
  const [camError, setCamError] = useState('');
  const [scanned,  setScanned]  = useState(false);
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const isRunning  = useRef(false);

  const stopScanner = async () => {
    if (isRunning.current && scannerRef.current) {
      try { await scannerRef.current.stop(); } catch { /* ignore */ }
      isRunning.current = false;
    }
  };

  useEffect(() => {
    const scanner = new Html5Qrcode(READER_ID, { verbose: false });
    scannerRef.current = scanner;

    scanner.start(
      { facingMode: 'environment' },
      { fps: 12, qrbox: { width: 220, height: 220 } },
      (text) => {
        // Success — stop camera and return the scanned text
        setScanned(true);
        stopScanner().then(() => {
          setTimeout(() => onScan(text.trim()), 600);
        });
      },
      () => { /* scan errors are normal, ignore */ },
    ).then(() => {
      isRunning.current = true;
    }).catch(() => {
      setCamError('Camera access denied or not available. Allow camera permission and try again.');
    });

    return () => { stopScanner(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClose = () => {
    stopScanner().then(onClose);
  };

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && handleClose()}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={handleClose}>✕</button>

        <h3 className={styles.title}>📷 Scan QR Code</h3>
        <p className={styles.sub}>
          Point your camera at a QR code that contains your YouTube API key.
        </p>

        {camError ? (
          <div className={styles.errorBox}>
            <p className={styles.errorText}>⚠️ {camError}</p>
            <p className={styles.errorHint}>Type the key manually on the previous screen.</p>
          </div>
        ) : scanned ? (
          <div className={styles.successBox}>
            <div className={styles.successIcon}>✅</div>
            <p className={styles.successText}>QR Code detected!</p>
          </div>
        ) : (
          <div className={styles.readerWrap}>
            {/* html5-qrcode renders the camera feed here */}
            <div id={READER_ID} className={styles.reader} />
            <div className={styles.scanFrame} />
          </div>
        )}

        <p className={styles.hint}>
          💡 Create a QR code at any free QR generator site using your API key as the text.
        </p>

        <button className={styles.cancelBtn} onClick={handleClose}>Cancel</button>
      </div>
    </div>
  );
};
