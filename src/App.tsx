import React, { useState } from 'react';
import type { Video, Level } from './types';
import { VideoList } from './components/VideoList';
import { VideoPlayer } from './components/VideoPlayer';
import { ApiKeySetup } from './components/ApiKeySetup';
import { getApiKey } from './services/youtubeApi';

const App: React.FC = () => {
  const [apiKey,        setApiKey]        = useState(() => getApiKey());
  const [level,         setLevel]         = useState<Level>(1);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [suggestions,   setSuggestions]   = useState<Video[]>([]);

  if (!apiKey) {
    return <ApiKeySetup onSaved={setApiKey} />;
  }

  if (selectedVideo) {
    return (
      <VideoPlayer
        video={selectedVideo}
        suggestions={suggestions}
        level={level}
        onBack={() => setSelectedVideo(null)}
      />
    );
  }

  return (
    <VideoList
      apiKey={apiKey}
      level={level}
      onLevelChange={setLevel}
      onSelect={(video, videos) => {
        setSuggestions(videos.filter(v => v.id !== video.id));
        setSelectedVideo(video);
      }}
      onChangeKey={() => setApiKey('')}
    />
  );
};

export default App;
