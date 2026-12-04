/**
 * Homepage “Recent release” card — optional announcement spotlight.
 * Set to `null` to hide the section without touching page layout.
 */

export type RecentReleaseMedia =
  | {
      type: 'image';
      src: string;
      alt: string;
      width: number;
      height: number;
    }
  | {
      type: 'video';
      src: string;
      poster?: string;
      alt: string;
      width: number;
      height: number;
    };

export interface RecentRelease {
  heading: string;
  title: string;
  date: string;
  dateLabel: string;
  summary: string;
  url: string;
  linkLabel: string;
  media: RecentReleaseMedia;
}

export const recentRelease: RecentRelease | null = {
  heading: 'Recent release',
  title: 'Ask Summ in the Summ app',
  date: '2026-11-25',
  dateLabel: 'November 2026',
  // U+2011 non-breaking hyphens in “end‑to‑end”
  summary:
    'Ask Summ, the assistant I designed end‑to‑end, is now in the Summ app for iPhone and Android. Announced November 2026.',
  url: 'https://summ.com/us/blog/ask-summ-mobile-app',
  linkLabel: 'Read the announcement',
  media: {
    type: 'image',
    src: '/images/ask-summ-chat-soft-bg.png',
    alt: 'The Ask Summ chat on a phone answering “What were my best trades this year?” with a table of three trades and their gains.',
    width: 1074,
    height: 1434,
  },
};
