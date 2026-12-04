/**
 * Compact “Latest release” card inside the SUMM section.
 * Set to `null` to hide the title and card without touching layout.
 */

export interface RecentRelease {
  sectionTitle: string;
  label: string;
  url: string;
  date: string;
  media: {
    mp4: string;
    webm?: string;
    poster: string;
    alt: string;
    width: number;
    height: number;
  };
}

export const recentRelease: RecentRelease | null = {
  sectionTitle: 'Latest release',
  label: 'Ask Summ for iPhone and Android',
  url: 'https://summ.com/us/blog/ask-summ-mobile-app',
  date: '2026-11-25',
  media: {
    mp4: '/videos/ask-summ-loop.mp4',
    webm: '/videos/ask-summ-loop.webm',
    poster: '/images/ask-summ-loop-poster.jpg',
    alt: 'The Ask Summ chat on a phone: the question "What were my best trades this year?" is typed and sent, and Summ answers with a table of three trades and their gains.',
    width: 720,
    height: 960,
  },
};
