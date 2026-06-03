import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { Video, Level } from '../types';
import { VideoCard } from './VideoCard';
import { VoiceSettings } from './VoiceSettings';
import { LevelSelector } from './LevelSelector';
import { searchVideos, CATEGORY_SEARCHES, clearApiKey } from '../services/youtubeApi';
import { generateQuizzes } from '../data/quizBank';
import { getElKey } from '../services/tts';
import styles from './VideoList.module.css';

interface Props {
  apiKey: string;
  level: Level;
  onLevelChange: (l: Level) => void;
  onSelect: (video: Video, suggestions: Video[]) => void;
  onChangeKey: () => void;
}

function buildVideos(items: Awaited<ReturnType<typeof searchVideos>>, category: string): Video[] {
  return items.map((item, i) => ({
    id:           `yt-${category}-${i}-${item.videoId}`,
    youtubeId:    item.videoId,
    title:        item.title,
    thumbnail:    item.thumbnail,
    category,
    channelTitle: item.channelTitle,
    quizzes:      generateQuizzes(category, 0),
  }));
}

export const VideoList: React.FC<Props> = ({ apiKey, level, onLevelChange, onSelect, onChangeKey }) => {
  const [activeCategory, setActiveCategory] = useState(CATEGORY_SEARCHES[0].category);
  const [searchInput,    setSearchInput]    = useState('');
  const [searchQuery,    setSearchQuery]    = useState('');
  const [cache,          setCache]          = useState<Record<string, Video[]>>({});
  const [loading,        setLoading]        = useState(false);
  const [error,          setError]          = useState('');
  const [showVoice,      setShowVoice]      = useState(false);
  const [hasElKey,       setHasElKey]       = useState(!!getElKey());
  const searchRef = useRef<HTMLInputElement>(null);

  const cacheKey = searchQuery ? `search:${searchQuery}` : activeCategory;

  const fetchVideos = useCallback(async (key: string, query: string, category: string) => {
    if (cache[key]) return;
    setLoading(true);
    setError('');
    try {
      const items = await searchVideos(query, apiKey, 24);
      setCache(prev => ({ ...prev, [key]: buildVideos(items, category) }));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load videos');
    } finally {
      setLoading(false);
    }
  }, [apiKey, cache]);

  useEffect(() => {
    if (searchQuery) {
      fetchVideos(`search:${searchQuery}`, `${searchQuery} for kids`, 'Search');
    } else {
      const entry = CATEGORY_SEARCHES.find(c => c.category === activeCategory);
      if (entry) fetchVideos(activeCategory, entry.query, activeCategory);
    }
  }, [activeCategory, searchQuery, fetchVideos]);

  const handleSearch = () => {
    const q = searchInput.trim();
    if (q) setSearchQuery(q);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchInput('');
    searchRef.current?.focus();
  };

  const handleCategoryClick = (cat: string) => {
    setActiveCategory(cat);
    setSearchQuery('');
    setSearchInput('');
    setError('');
  };

  const videos = cache[cacheKey] ?? [];

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroTop}>
          <div>
            <h1 className={styles.heroTitle}>🌟 Kids Learning Hub</h1>
            <p className={styles.heroSub}>Watch videos &amp; answer fun questions!</p>
          </div>
          <div className={styles.headerBtns}>
            <button
              className={`${styles.voiceBtn} ${hasElKey ? styles.voiceBtnOn : ''}`}
              onClick={() => setShowVoice(true)}
            >
              {hasElKey ? '🎙️ Human Voice' : '🔈 Voice'}
            </button>
            <button className={styles.keyBtn} onClick={() => { clearApiKey(); onChangeKey(); }}>
              🔑 Change Key
            </button>
          </div>
        </div>

        <div className={styles.searchRow}>
          <div className={styles.searchWrap}>
            <span className={styles.searchIcon}>🔍</span>
            <input
              ref={searchRef}
              className={styles.searchInput}
              type="text"
              placeholder="Search YouTube for kids videos…"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
            />
            {searchInput && (
              <button className={styles.clearBtn} onClick={() => setSearchInput('')}>✕</button>
            )}
          </div>
          <button className={styles.searchBtn} onClick={handleSearch}>Search</button>
        </div>
      </header>

      <LevelSelector level={level} onChange={onLevelChange} />

      <div className={styles.filters}>
        {CATEGORY_SEARCHES.map(({ category, emoji }) => (
          <button
            key={category}
            className={`${styles.chip} ${!searchQuery && activeCategory === category ? styles.chipActive : ''}`}
            onClick={() => handleCategoryClick(category)}
          >
            {emoji} {category}
          </button>
        ))}
      </div>

      {searchQuery && (
        <div className={styles.searchBanner}>
          <span>🔍 Results for: <strong>"{searchQuery}"</strong></span>
          <button className={styles.clearSearchBtn} onClick={clearSearch}>✕ Clear</button>
        </div>
      )}

      {loading && (
        <div className={styles.loadingWrap}>
          <div className={styles.spinner} />
          <p className={styles.loadingText}>
            {searchQuery ? `Searching for "${searchQuery}"…` : `Loading ${activeCategory} videos…`}
          </p>
        </div>
      )}

      {!loading && error && (
        <div className={styles.errorWrap}>
          <p className={styles.errorText}>⚠️ {error}</p>
          <button className={styles.retryBtn} onClick={() => {
            setCache(prev => { const n = { ...prev }; delete n[cacheKey]; return n; });
          }}>Try again</button>
          {error.toLowerCase().includes('quota') && (
            <p className={styles.errorHint}>YouTube daily quota exceeded. Try again tomorrow or use a different API key.</p>
          )}
        </div>
      )}

      {!loading && !error && videos.length > 0 && (
        <div className={styles.grid}>
          {videos.map(video => (
            <VideoCard key={video.id} video={video} onClick={v => onSelect(v, videos)} />
          ))}
        </div>
      )}

      {!loading && !error && videos.length === 0 && cache[cacheKey] && (
        <div className={styles.empty}>😕 No videos found. Try a different search!</div>
      )}

      {showVoice && (
        <VoiceSettings onClose={() => { setShowVoice(false); setHasElKey(!!getElKey()); }} />
      )}
    </div>
  );
};
