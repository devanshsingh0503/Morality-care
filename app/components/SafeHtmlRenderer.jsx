'use client';

import { useEffect, useState } from 'react';

export default function SafeHtmlRenderer({ html }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      id="safe-html-renderer-container"
      dangerouslySetInnerHTML={{ __html: mounted ? html : '' }}
      suppressHydrationWarning
    />
  );
}
