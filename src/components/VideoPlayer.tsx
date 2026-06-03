import React, { useEffect, useRef, useState, useCallback } from 'react';
import type { Video, QuizQuestion, Level } from '../types';
import { QuizPopup } from './QuizPopup';
import { LEVEL_META } from '../data/levels';
import { generateLevelQuizzes } from '../data/quizBank';
import styles from './VideoPlayer.module.css';

interface Props {
  video: Video;
  suggestions: Video[];
  level: Level;
  onBack: () => void;
}

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

const EMBED_ERRORS = new Set([100, 101, 150]);

export const VideoPlayer: React.FC<Props> = ({ video: initialVideo, suggestions, level, onBack }) => {
  // Allow switching to a suggestion without going back to the list
  const [currentVideo, setCurrentVideo] = useState(initialVideo);

  // Reset when parent sends a completely new video
  useEffect(() => { setCurrentVideo(initialVideo); }, [initialVideo.id]);

  const playerRef    = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const intervalRef  = useRef<ReturnType<typeof setInterval> | null>(null);
  const answeredRef  = useRef<Set<number>>(new Set());
  const quizzesRef   = useRef<QuizQuestion[]>([]);
  const activeRef    = useRef<QuizQuestion | null>(null);

  const [quizzes,    setQuizzes]    = useState<QuizQuestion[]>([]);
  const [activeQuiz, setActiveQuiz] = useState<QuizQuestion | null>(null);
  const [score,      setScore]      = useState(0);
  const [videoError, setVideoError] = useState<string | null>(null);

  const meta = LEVEL_META.find(m => m.id === level) ?? LEVEL_META[0];

  useEffect(() => { activeRef.current = activeQuiz; }, [activeQuiz]);

  const buildQuizzes = useCallback((duration: number) => {
    const dur   = duration > 10 ? duration : 300;
    const count = Math.min(15, Math.max(1, Math.floor(dur / 60)));
    const qs    = generateLevelQuizzes(level, count, dur);
    quizzesRef.current = qs;
    setQuizzes(qs);
  }, [level]);

  const checkForQuiz = useCallback(() => {
    const player = playerRef.current;
    if (!player || activeRef.current) return;
    const t: number = player.getCurrentTime?.() ?? 0;
    for (const q of quizzesRef.current) {
      if (!answeredRef.current.has(q.triggerAtSecond) && t >= q.triggerAtSecond) {
        player.pauseVideo?.();
        setActiveQuiz(q);
        activeRef.current = q;
        break;
      }
    }
  }, []);

  useEffect(() => {
    answeredRef.current = new Set();
    quizzesRef.current  = [];
    activeRef.current   = null;
    setQuizzes([]);
    setActiveQuiz(null);
    setScore(0);
    setVideoError(null);

    let generated = false;
    const tryBuild = (p: any) => {
      if (generated) return;
      const dur: number = p.getDuration?.() ?? 0;
      if (dur <= 10) return;
      generated = true;
      buildQuizzes(dur);
    };

    const init = () => {
      if (!containerRef.current) return;
      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId:    currentVideo.youtubeId,
        playerVars: {
          autoplay: 1,
          rel: 0,              // no suggested/related videos
          modestbranding: 1,   // minimal YouTube branding
          disablekb: 0,        // allow keyboard controls
          origin: window.location.origin,
          fs: 0,               // disable fullscreen (prevents YouTube navigation)
          controls: 1,         // show standard controls
        },
        events: {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onReady: (e: any) => { e.target.playVideo(); tryBuild(e.target); },
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onStateChange: (e: any) => {
            if (e.data === window.YT.PlayerState.PLAYING) {
              tryBuild(e.target);
              if (intervalRef.current) clearInterval(intervalRef.current);
              intervalRef.current = setInterval(checkForQuiz, 1000);
            } else {
              if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
            }
          },
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onError: (e: any) => {
            if (intervalRef.current) clearInterval(intervalRef.current);
            setVideoError(EMBED_ERRORS.has(e.data)
              ? 'This video has embedding disabled. Try another!'
              : 'This video is unavailable. Please try another one!');
          },
        },
      });
    };

    if (window.YT?.Player) { init(); }
    else {
      window.onYouTubeIframeAPIReady = init;
      if (!document.getElementById('yt-api-script')) {
        const tag = document.createElement('script');
        tag.id = 'yt-api-script';
        tag.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(tag);
      }
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      playerRef.current?.destroy?.();
      playerRef.current = null;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentVideo.youtubeId, level]);

  useEffect(() => {
    if (activeQuiz) return;
    if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
    const state = playerRef.current?.getPlayerState?.();
    if (state === window.YT?.PlayerState?.PLAYING) {
      intervalRef.current = setInterval(checkForQuiz, 1000);
    }
  }, [activeQuiz, checkForQuiz]);

  const handleCorrect = () => {
    if (activeRef.current) answeredRef.current.add(activeRef.current.triggerAtSecond);
    setScore(s => s + 1);
    setActiveQuiz(null);
    activeRef.current = null;
    playerRef.current?.playVideo?.();
  };

  const handleSuggestion = (v: Video) => {
    setCurrentVideo(v);
    // Scroll to top of player
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const otherVideos = suggestions.filter(v => v.id !== currentVideo.id);

  return (
    <div className={styles.page}>
      {/* ── Header ── */}
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={onBack}>← Back</button>
        <h2 className={styles.title}>{currentVideo.title}</h2>
        <div className={styles.levelBadge} style={{ background: meta.gradient }}>
          {meta.emoji} {meta.label}
        </div>
        <div className={styles.scoreBadge}>
          ⭐ {score} / {quizzes.length || '…'}
        </div>
      </div>

      {videoError ? (
        <div className={styles.errorBox}>
          <div className={styles.errorEmoji}>😔</div>
          <p className={styles.errorMsg}>{videoError}</p>
          <button className={styles.backBtn} onClick={onBack}>← Pick another video</button>
        </div>
      ) : (
        <>
          {/* ── Player ── */}
          <div className={styles.playerWrap}>
            <div className={styles.playerInner}>
              <div ref={containerRef} className={styles.ytContainer} />
              {/* Transparent overlay blocks the YouTube title link (top bar) */}
              <div className={styles.blockTop} />
              {/* Transparent overlay blocks the YouTube logo link (bottom-right) */}
              <div className={styles.blockLogo} />
            </div>
          </div>

          {/* ── Quiz hint ── */}
          <div className={styles.quizHint}>
            {quizzes.length > 0
              ? `💡 ${quizzes.length} question${quizzes.length !== 1 ? 's' : ''} coming — answer them to keep watching!`
              : '⏳ Loading quiz questions…'}
          </div>

          {/* ── Suggestion videos ── */}
          {otherVideos.length > 0 && (
            <div className={styles.suggestions}>
              <h3 className={styles.sugTitle}>📺 Watch Next</h3>
              <div className={styles.sugScroll}>
                {otherVideos.map(v => (
                  <button key={v.id} className={styles.sugCard} onClick={() => handleSuggestion(v)}>
                    <div className={styles.sugThumbWrap}>
                      <img src={v.thumbnail} alt={v.title} className={styles.sugThumb} />
                      <span className={styles.sugPlay}>▶</span>
                    </div>
                    <div className={styles.sugInfo}>
                      <p className={styles.sugVideoTitle}>{v.title}</p>
                      <p className={styles.sugChannel}>{v.channelTitle}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {activeQuiz && (
        <QuizPopup quiz={activeQuiz} level={level} onCorrect={handleCorrect} />
      )}
    </div>
  );
};
