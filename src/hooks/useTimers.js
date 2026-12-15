import { useCallback, useEffect, useRef } from "react";

/*
 * setTimeout for event handlers: any timer still pending
 * when the component unmounts is cleared.
 */
export function useTimers() {
  const timers = useRef(new Set());

  useEffect(() => {
    const pending = timers.current;

    return () => {
      pending.forEach(clearTimeout);
      pending.clear();
    };
  }, []);

  return useCallback((callback, delay) => {
    const id = setTimeout(() => {
      timers.current.delete(id);
      callback();
    }, delay);

    timers.current.add(id);
    return id;
  }, []);
}
