import React from 'react';
import type { Video } from '../types';
import styles from './VideoCard.module.css';

interface Props {
  video: Video;
  onClick: (video: Video) => void;
}

const CATEGORY_EMOJI: Record<string, string> = {
  Math: '🔢',
  Letters: '🔤',
  Colors: '🎨',
  Animals: '🐾',
  Shapes: '🔷',
};

export const VideoCard: React.FC<Props> = ({ video, onClick }) => {
  return (
    <button className={styles.card} onClick={() => onClick(video)}>
      <div className={styles.thumbWrap}>
        <img src={video.thumbnail} alt={video.title} className={styles.thumb} />
        <span className={styles.playIcon}>▶</span>
      </div>
      <div className={styles.info}>
        <span className={styles.category}>
          {CATEGORY_EMOJI[video.category] ?? '📚'} {video.category}
        </span>
        <h3 className={styles.title}>{video.title}</h3>
        <span className={styles.age}>{video.channelTitle ?? video.category}</span>
      </div>
    </button>
  );
};
