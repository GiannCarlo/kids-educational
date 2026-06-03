export const API_KEY_STORAGE = 'yt_api_key';

export const getApiKey = () => localStorage.getItem(API_KEY_STORAGE) ?? '';
export const saveApiKey = (key: string) => localStorage.setItem(API_KEY_STORAGE, key.trim());
export const clearApiKey = () => localStorage.removeItem(API_KEY_STORAGE);

export interface YTSearchItem {
  videoId: string;
  title: string;
  thumbnail: string;
  channelTitle: string;
}

function decodeHtml(html: string): string {
  const el = document.createElement('textarea');
  el.innerHTML = html;
  return el.value;
}

export async function searchVideos(
  query: string,
  apiKey: string,
  maxResults = 20,
): Promise<YTSearchItem[]> {
  const params = new URLSearchParams({
    part: 'snippet',
    q: query,
    type: 'video',
    videoEmbeddable: 'true',
    safeSearch: 'strict',
    relevanceLanguage: 'en',
    key: apiKey,
    maxResults: String(maxResults),
  });

  const res = await fetch(`https://www.googleapis.com/youtube/v3/search?${params}`);
  const data = await res.json();

  if (!res.ok) {
    const msg = data?.error?.message ?? 'YouTube API error';
    throw new Error(msg);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (data.items ?? []).filter((item: any) => item.id?.videoId).map((item: any) => ({
    videoId: item.id.videoId,
    title: decodeHtml(item.snippet.title),
    thumbnail:
      item.snippet.thumbnails?.medium?.url ??
      item.snippet.thumbnails?.default?.url ??
      `https://img.youtube.com/vi/${item.id.videoId}/mqdefault.jpg`,
    channelTitle: item.snippet.channelTitle,
  }));
}

export const CATEGORY_SEARCHES: { category: string; emoji: string; query: string }[] = [
  { category: 'All',      emoji: '🌟', query: 'kids educational songs nursery rhymes preschool toddler' },
   { category: 'Mickey Mouse', emoji: '🐭', query: 'mickey mouse clubhouse disney junior kids' },
  { category: 'Songs',    emoji: '🎵', query: 'nursery rhymes kids songs toddler preschool' },
  { category: 'Math',     emoji: '🔢', query: 'counting numbers 1 to 10 kids educational preschool' },
  { category: 'Letters',  emoji: '🔤', query: 'alphabet ABC phonics song kids educational' },
  { category: 'Colors',   emoji: '🎨', query: 'learn colors for toddlers kids educational' },
  { category: 'Animals',  emoji: '🐾', query: 'animal sounds for kids preschool educational' },
  { category: 'Shapes',   emoji: '🔷', query: 'shapes for kids educational song preschool' },
  { category: 'Science',  emoji: '🔬', query: 'science for kids easy educational preschool' },
  { category: 'Stories',  emoji: '📚', query: 'short animated story for kids bedtime' },
  { category: 'Dance',    emoji: '💃', query: 'kids dance along songs fun movement' },
  { category: 'Nature',        emoji: '🌿', query: 'nature animals documentary for kids' },
 
];
