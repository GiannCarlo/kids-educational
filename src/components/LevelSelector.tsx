import React from 'react';
import type { Level } from '../types';
import { LEVEL_META } from '../data/levels';
import styles from './LevelSelector.module.css';

interface Props {
  level: Level;
  onChange: (l: Level) => void;
}

export const LevelSelector: React.FC<Props> = ({ level, onChange }) => (
  <div className={styles.bar}>
    <span className={styles.barLabel}>Choose Level:</span>
    <div className={styles.cards}>
      {LEVEL_META.map(m => (
        <button
          key={m.id}
          className={`${styles.card} ${level === m.id ? styles.active : ''}`}
          style={level === m.id ? { background: m.gradient, borderColor: 'transparent' } : {}}
          onClick={() => onChange(m.id)}
        >
          <span className={styles.emoji}>{m.emoji}</span>
          <span className={styles.label}>{m.label}</span>
          <span className={styles.name}>{m.name}</span>
        </button>
      ))}
    </div>
  </div>
);
