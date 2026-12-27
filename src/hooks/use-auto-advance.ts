import { useEffect, useEffectEvent } from "react";
import { useReducedMotion } from "framer-motion";

// Calls `advance` every `delay` ms, for slideshows. Pass null to stop it.
// Changing `restart` (e.g. the current slide) starts the wait again. Never
// runs for visitors who prefer reduced motion.
export function useAutoAdvance(advance: () => void, delay: number | null, restart?: unknown) {
  const reduceMotion = useReducedMotion();
  const onAdvance = useEffectEvent(advance);

  useEffect(() => {
    if (delay === null || reduceMotion) return;
    const timer = setInterval(() => onAdvance(), delay);
    return () => clearInterval(timer);
  }, [delay, reduceMotion, restart]);
}
