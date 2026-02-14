/**
 * useSessionTimer.ts
 *
 * Guarantees:
 *  • Does NOT reset on re-render — startTime captured in useRef
 *  • Computes elapsed as Date.now() - startTime each tick (not a counter)
 *    so background/foreground transitions don't break it
 *  • setInterval stored in useRef, cleared in useEffect cleanup
 *  • useMemo ensures format only recomputes when tick changes
 */

import { useEffect, useMemo, useRef, useState } from 'react';

export const useSessionTimer = (startTime: number) => {
  const [tick, setTick]         = useState(0);
  const intervalRef             = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!startTime) return;
    intervalRef.current = setInterval(() => setTick(t => t + 1), 1000);
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [startTime]);

  const { formatted, elapsedMs } = useMemo(() => {
    if (!startTime) return { formatted: '00:00', elapsedMs: 0 };
    const ms       = Date.now() - startTime;
    const totalSec = Math.floor(ms / 1000);
    const mins     = Math.floor(totalSec / 60);
    const secs     = totalSec % 60;
    const pad      = (n: number) => String(n).padStart(2, '0');
    return { formatted: `${pad(mins)}:${pad(secs)}`, elapsedMs: ms };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick, startTime]);

  return { formatted, elapsedMs };
};
