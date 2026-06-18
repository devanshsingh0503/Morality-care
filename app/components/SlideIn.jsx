'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './SlideIn.module.css';

/**
 * SlideIn — wraps children and animates them into view when they enter
 * the viewport.
 *
 * Props:
 *   direction  — 'up' | 'down' | 'left' | 'right'  (default: 'up')
 *   delay      — CSS delay string, e.g. '0.15s'      (default: '0s')
 *   duration   — CSS duration string                  (default: '0.65s')
 *   threshold  — IntersectionObserver threshold       (default: 0.15)
 *   className  — extra class names to add to wrapper
 */
export default function SlideIn({
  children,
  direction = 'up',
  delay = '0s',
  duration = '0.65s',
  threshold = 0.15,
  className = '',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el); // animate once
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const dirClass = {
    up: styles.fromBottom,
    down: styles.fromTop,
    left: styles.fromLeft,
    right: styles.fromRight,
  }[direction] ?? styles.fromBottom;

  return (
    <div
      ref={ref}
      className={`${styles.slideWrap} ${dirClass} ${visible ? styles.visible : ''} ${className}`}
      style={{ '--slide-duration': duration, '--slide-delay': delay }}
    >
      {children}
    </div>
  );
}
