import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { QuizQuestion, Level } from '../types';
import { LEVEL_META } from '../data/levels';
import { speakText, cancelSpeech } from '../services/tts';
import styles from './QuizPopup.module.css';

interface Props {
  quiz: QuizQuestion;
  level: Level;
  onCorrect: () => void;
}

function forSpeech(text: string): string {
  return text
    .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '')
    .replace(/×/g,      ' times ')
    .replace(/÷/g,      ' divided by ')
    .replace(/−/g,      ' minus ')
    .replace(/\+/g,     ' plus ')
    .replace(/=\s*\?/g, ' equals')
    .replace(/\?/g,     '')
    .replace(/\s+/g,    ' ')
    .trim();
}

function letterColor(letter: string): string {
  const hue = Math.round(((letter.charCodeAt(0) - 65) / 26) * 360);
  return `hsl(${hue}, 72%, 50%)`;
}

export const QuizPopup: React.FC<Props> = ({ quiz, level, onCorrect }) => {
  // order[0] and order[1] are the original quiz.options indices shown at position 0 and 1.
  // Swapping them moves the buttons without changing which answer is correct.
  const [order,    setOrder]    = useState<[0|1, 0|1]>([0, 1]);
  const [selected, setSelected] = useState<0 | 1 | null>(null); // display position
  const [shake,    setShake]    = useState(false);
  const [bounce,   setBounce]   = useState(false);
  const readTimeout             = useRef<ReturnType<typeof setTimeout> | null>(null);

  const meta   = LEVEL_META.find(m => m.id === level) ?? LEVEL_META[0];
  const isMath = level >= 2;

  const readAloud = useCallback(() => {
    const q    = forSpeech(quiz.question);
    const opt0 = forSpeech(quiz.options[0]);
    const opt1 = forSpeech(quiz.options[1]);
    speakText(`${q}... ${opt0}... or... ${opt1}?`);
  }, [quiz]);

  // Reset everything when the quiz changes
  useEffect(() => {
    setOrder([0, 1]);
    setSelected(null);
    setShake(false);
    setBounce(false);
    readTimeout.current = setTimeout(readAloud, 500);
    return () => {
      if (readTimeout.current) clearTimeout(readTimeout.current);
      cancelSpeech();
    };
  }, [quiz, readAloud]);

  const handleChoice = (displayPos: 0 | 1) => {
    if (selected !== null) return;
    const originalIdx = order[displayPos]; // which actual option they picked
    const isCorrect   = originalIdx === quiz.correctIndex;

    setSelected(displayPos);

    if (isCorrect) {
      setBounce(true);
      const word   = forSpeech(quiz.options[originalIdx]);
      const praise = isMath
        ? `Correct! The answer is ${word}! Great job!`
        : `Yes! ${quiz.letter ?? ''} is for ${word}! Amazing job!`;
      speakText(praise, onCorrect);
    } else {
      setShake(true);
      speakText('Oops! Try again!');
      setTimeout(() => {
        // Shuffle positions so kids can't just click the other button blindly
        setOrder(prev => [prev[1], prev[0]]);
        setSelected(null);
        setShake(false);
        readAloud();
      }, 900);
    }
  };

  // Which display position holds the correct answer (after possible swaps)
  const correctDisplayPos = order.indexOf(quiz.correctIndex) as 0 | 1;

  return (
    <div className={styles.overlay}>
      <div className={`${styles.card} ${shake ? styles.shake : ''} ${bounce ? styles.bounceIn : ''}`}>

        <div className={styles.levelBadge} style={{ background: meta.gradient }}>
          {meta.emoji} {meta.label}
        </div>

        <button className={styles.speakBtn} onClick={readAloud} aria-label="Read aloud">
          🔊
        </button>

        {quiz.letter && (
          <div className={styles.letterWrap}>
            <span className={styles.letter} style={{ color: letterColor(quiz.letter) }}>
              {quiz.letter}
            </span>
          </div>
        )}

        {isMath && (
          <div className={styles.mathBox} style={{ background: meta.gradient }}>
            {quiz.question}
          </div>
        )}

        {!quiz.letter && (
          <p className={styles.question}>{quiz.question}</p>
        )}
        {quiz.letter && (
          <p className={styles.question}>{quiz.letter} is for...?</p>
        )}

        <div className={styles.options}>
          {([0, 1] as const).map(displayPos => {
            const originalIdx = order[displayPos];
            const isCorrect   = originalIdx === quiz.correctIndex;
            const stateClass  = selected === displayPos
              ? isCorrect ? styles.correct : styles.wrong
              : '';
            return (
              <button
                key={displayPos}
                className={`${styles.option} ${stateClass}`}
                onClick={() => handleChoice(displayPos)}
                disabled={selected !== null}
              >
                {quiz.options[originalIdx]}
              </button>
            );
          })}
        </div>

        {selected !== null && selected === correctDisplayPos && (
          <p className={styles.feedback}>
            {isMath
              ? `🎉 Correct! The answer is ${forSpeech(quiz.options[quiz.correctIndex])}!`
              : `🎉 Yes! ${quiz.letter ?? ''} is for ${forSpeech(quiz.options[quiz.correctIndex])}!`}
          </p>
        )}
        {selected !== null && selected !== correctDisplayPos && (
          <p className={styles.feedbackWrong}>💪 Try again!</p>
        )}
      </div>
    </div>
  );
};
