'use client';

import { useEffect, useState } from 'react';

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export function PageProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollHeight = document.body.scrollHeight;
      const viewportHeight = window.innerHeight;
      const maxScrollable = scrollHeight - viewportHeight;

      if (maxScrollable <= 0) {
        setProgress(0);
        return;
      }

      const percent = clamp(window.scrollY / maxScrollable, 0, 1);
      setProgress(Math.round(percent * 100));
    };

    const handleScroll = () => {
      requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div className="page-progress" aria-hidden="true">
      <div
        className="page-progress__bar"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  );
}

export default PageProgress;

