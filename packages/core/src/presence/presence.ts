export interface PresenceController {
  /**
   * Wait for the node's exit animation to finish. Returns a cleanup function.
   * Call it when the component switches to closed; the callback runs once,
   * immediately when there is no animation or the user prefers reduced motion.
   */
  watch(node: HTMLElement | null): () => void;
}

function parseTime(value: string): number {
  if (!value) return 0;
  return value
    .split(',')
    .map((part) => part.trim())
    .reduce((max, part) => {
      if (part.endsWith('ms')) return Math.max(max, Number.parseFloat(part) || 0);
      if (part.endsWith('s')) return Math.max(max, (Number.parseFloat(part) || 0) * 1000);
      return max;
    }, 0);
}

/**
 * Keep an element mounted until its exit animation finishes. Falls back to the
 * computed animation duration plus a small buffer, and completes immediately
 * when there is no animation or the user prefers reduced motion.
 */
export function createPresence(onExitComplete: () => void): PresenceController {
  return {
    watch(node: HTMLElement | null): () => void {
      if (!node) {
        const frame = window.requestAnimationFrame(() => onExitComplete());
        return () => window.cancelAnimationFrame(frame);
      }

      const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const style = window.getComputedStyle(node);
      const duration = prefersReducedMotion
        ? 0
        : Math.max(parseTime(style.animationDuration), parseTime(style.transitionDuration));

      if (duration <= 0) {
        const frame = window.requestAnimationFrame(() => onExitComplete());
        return () => window.cancelAnimationFrame(frame);
      }

      let finished = false;
      const finish = (): void => {
        if (finished) return;
        finished = true;
        onExitComplete();
      };

      const handleAnimationEnd = (event: AnimationEvent): void => {
        if (event.target === node) finish();
      };
      const handleTransitionEnd = (event: TransitionEvent): void => {
        if (event.target === node) finish();
      };

      const timeout = window.setTimeout(finish, duration + 50);
      node.addEventListener('animationend', handleAnimationEnd);
      node.addEventListener('transitionend', handleTransitionEnd);

      return () => {
        window.clearTimeout(timeout);
        node.removeEventListener('animationend', handleAnimationEnd);
        node.removeEventListener('transitionend', handleTransitionEnd);
      };
    },
  };
}
