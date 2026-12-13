import React, { useEffect, useState } from 'react';

interface AnimatedCounterProps {
  target: number;
  startFrom?: number;
  prefix?: string;
  suffix?: string;
  active: boolean;
  duration?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  startFrom = 0,
  prefix = '',
  suffix = '',
  active,
  duration = 1200,
}) => {
  const [value, setValue] = useState(startFrom);

  useEffect(() => {
    if (!active) return;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out matching the crisp Dribbble roll-up
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startFrom + (target - startFrom) * eased);
      setValue(current);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, target, startFrom, duration]);

  return (
    <span className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  );
};
