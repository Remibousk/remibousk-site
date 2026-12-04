import Image from 'next/image';
import { recentRelease } from '@/data/recentRelease';
import styles from './RecentRelease.module.css';

/**
 * Optional “Recent release” spotlight between the intro statement and SUMM.
 * Driven by `recentRelease` in src/data/recentRelease.ts — `null` renders nothing.
 * Whole card is one external link; no entrance animation.
 */
export default function RecentRelease() {
  if (!recentRelease) return null;

  const {
    heading,
    title,
    date,
    summary,
    url,
    linkLabel,
    media,
  } = recentRelease;

  const accessibleName = `${heading}: ${title}. ${summary} ${linkLabel} (opens in a new tab)`;

  return (
    <section
      className={styles.section}
      aria-labelledby="recent-release-heading"
    >
      <a
        className={styles.link}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={accessibleName}
      >
        <div className={styles.copy}>
          <h2 className={styles.heading} id="recent-release-heading">
            {heading}
          </h2>
          <p className={styles.summary}>{summary}</p>
          <time className={styles.visuallyHidden} dateTime={date}>
            {recentRelease.dateLabel}
          </time>
          <span className={styles.cta} aria-hidden="true">
            <span className={styles.ctaLabel}>{linkLabel}</span>
            <svg
              className={styles.ctaArrow}
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 13L13 5M6.5 5H13V11.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
        <div className={styles.media}>
          {media.type === 'image' ? (
            <Image
              className={styles.mediaAsset}
              src={media.src}
              alt={media.alt}
              width={media.width}
              height={media.height}
              sizes="(max-width: 809px) 100vw, 560px"
              loading="lazy"
            />
          ) : (
            <video
              className={styles.mediaAsset}
              src={media.src}
              poster={media.poster}
              width={media.width}
              height={media.height}
              muted
              loop
              playsInline
              preload="none"
              aria-label={media.alt}
            />
          )}
        </div>
      </a>
    </section>
  );
}
