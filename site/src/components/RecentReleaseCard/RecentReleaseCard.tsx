'use client';

import { useEffect, useRef } from 'react';
import { recentRelease } from '@/data/recentRelease';
import styles from './RecentReleaseCard.module.css';

/**
 * Compact “Latest release” link card inside the SUMM section — title styled
 * like Featured case studies, soft card with muted looping Ask Summ clip.
 * `recentRelease === null` renders nothing.
 */
export default function RecentReleaseCard() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !recentRelease) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      video.pause();
      video.removeAttribute('autoplay');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  if (!recentRelease) return null;

  const { sectionTitle, label, url, media } = recentRelease;

  return (
    <div className={styles.latest}>
      <h2 className={styles.title} id="latest-release-heading">
        {sectionTitle}
      </h2>
      <a
        className={styles.card}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ask Summ for iPhone and Android, read the announcement (opens in a new tab)"
      >
        <span className={styles.media}>
          <video
            ref={videoRef}
            className={styles.video}
            poster={media.poster}
            width={media.width}
            height={media.height}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            {media.webm ? (
              <source src={media.webm} type="video/webm" />
            ) : null}
            <source src={media.mp4} type="video/mp4" />
          </video>
        </span>
        <span className={styles.labelRow}>
          <span className={styles.label}>{label}</span>
          <svg
            className={styles.arrow}
            viewBox="0 0 22 22"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 16L16 6M8 6H16V14"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </a>
    </div>
  );
}
