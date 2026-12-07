import { useEffect, useRef, useState } from 'react';

/** رقم يعدّ تصاعديًا من صفر عند الظهور (يحترم تقليل الحركة). */
export function CountUp({ value, duration = 1100 }) {
  const target = Number(value) || 0;
  const [n, setN] = useState(0);
  const raf = useRef(0);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setN(target); return undefined; }
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setN(Math.round(target * (1 - (1 - p) ** 3)));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration]);

  return <>{n.toLocaleString('ar-EG')}</>;
}
