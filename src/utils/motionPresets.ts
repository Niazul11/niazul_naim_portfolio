export const MOTION_EASE = [0.16, 1, 0.3, 1] as const;

export const SECTION_HEADER_INITIAL = { opacity: 0, y: 10 } as const;
export const SECTION_HEADER_VISIBLE = { opacity: 1, y: 0 } as const;

export const CARD_INITIAL = { opacity: 0, y: 10 } as const;
export const CARD_VISIBLE = { opacity: 1, y: 0 } as const;

export const CONTENT_REVEAL_INITIAL = { opacity: 0, y: 10 } as const;
export const CONTENT_REVEAL_VISIBLE = { opacity: 1, y: 0 } as const;

export const ENTRY_VIEWPORT = { once: true, amount: 0.05 } as const;

export function getStaggerTransition(index: number, baseDuration = 0.22, stepDelay = 0.04) {
  const clampedIndex = Math.max(0, index);
  return {
    duration: baseDuration,
    delay: Math.min(clampedIndex * stepDelay, 0.14),
    ease: MOTION_EASE,
  };
}

export interface RevealObserverInput {
  isIntersecting: boolean;
  boundingTop: number;
  alreadyRevealed: boolean;
  once?: boolean;
  disabled?: boolean;
}

export function shouldRevealFromObserver({
  isIntersecting,
  boundingTop,
  alreadyRevealed,
  once = true,
  disabled = false,
}: RevealObserverInput): boolean {
  if (disabled) {
    return true;
  }
  if (once && alreadyRevealed) {
    return true;
  }
  if (isIntersecting) {
    return true;
  }
  if (Number.isFinite(boundingTop) && boundingTop < 0) {
    return true;
  }
  return false;
}

export function getContentRevealMotion(
  isRevealed: boolean,
  delayIndex = 0,
  duration = 0.24
) {
  return {
    initial: false as const,
    animate: isRevealed ? CONTENT_REVEAL_VISIBLE : CONTENT_REVEAL_INITIAL,
    transition: getStaggerTransition(delayIndex, duration, 0.04),
  };
}

export const SOCIAL_LINK_TAP = {
  scale: 0.96,
  rotate: 0,
  y: 0,
} as const;

export const SOCIAL_LINK_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 24,
};

export function getSocialHoverPose(index: number) {
  return {
    scale: 1.06,
    rotate: index % 2 === 0 ? -3 : 3,
    y: -1,
  };
}
