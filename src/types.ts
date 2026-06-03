export type Level = 1 | 2 | 3 | 4;

export interface QuizQuestion {
  question: string;
  letter?: string;
  options: [string, string];
  correctIndex: 0 | 1;
  triggerAtSecond: number;
}

export interface Video {
  id: string;
  youtubeId: string;
  title: string;
  thumbnail: string;
  category: string;
  channelTitle?: string;
  quizzes: QuizQuestion[];
}
