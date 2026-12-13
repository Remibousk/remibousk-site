'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const TypeDialPanel = dynamic(() => import('./TypeDialPanel'), { ssr: false });

/**
 * Lazy-loaded DialKit typography workbench.
 * - Automatically active in `next dev`.
 * - Zero JS/CSS downloaded for normal production visitors; opt-in on static
 *   exports / preview builds via `?type` in the URL.
 */
export default function TypeDial() {
  const isDev = process.env.NODE_ENV === 'development';
  const [queryEnabled, setQueryEnabled] = useState(false);

  useEffect(() => {
    if (isDev) return;
    if (new URLSearchParams(window.location.search).has('type')) {
      setQueryEnabled(true);
    }
  }, [isDev]);

  if (!isDev && !queryEnabled) return null;
  return <TypeDialPanel />;
}
