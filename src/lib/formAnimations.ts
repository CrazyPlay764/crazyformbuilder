import type { Variants } from 'framer-motion';

export interface FormAnimationSettings {
  entrance?: string;
  field?: string;
  background?: string;
  speed?: 'slow' | 'normal' | 'fast';
  button?: string;
}

export const ENTRANCE_OPTIONS = [
  { value: 'none', label: 'None' }, { value: 'fade', label: 'Fade' }, { value: 'slideUp', label: 'Slide up' },
  { value: 'zoom', label: 'Zoom' }, { value: 'flip', label: 'Flip 3D' }, { value: 'bounce', label: 'Bounce' },
  { value: 'blur', label: 'Blur in' }, { value: 'rotate', label: 'Rotate in' },
];
export const FIELD_OPTIONS = [
  { value: 'none', label: 'None' }, { value: 'cascade', label: 'Cascade' }, { value: 'slideSide', label: 'Slide from side' },
  { value: 'pop', label: 'Pop' }, { value: 'wave', label: 'Wave' }, { value: 'blur', label: 'Blur in' },
];
export const BACKGROUND_OPTIONS = [
  { value: 'none', label: 'None' }, { value: 'particles', label: 'Floating particles' }, { value: 'aurora', label: 'Aurora glow' },
  { value: 'stars', label: 'Shooting stars' }, { value: 'bubbles', label: 'Bubbles' },
];
export const BUTTON_OPTIONS = [
  { value: 'none', label: 'None' }, { value: 'pulse', label: 'Pulse' }, { value: 'glow', label: 'Glow' }, { value: 'shine', label: 'Shine' },
];
export const SPEED_OPTIONS = [
  { value: 'slow', label: 'Slow' }, { value: 'normal', label: 'Normal' }, { value: 'fast', label: 'Fast' },
];

export const DEFAULT_ANIMATIONS: Required<FormAnimationSettings> = {
  entrance: 'slideUp', field: 'cascade', background: 'none', speed: 'normal', button: 'glow',
};

export function resolveAnimations(a?: FormAnimationSettings): Required<FormAnimationSettings> {
  return { ...DEFAULT_ANIMATIONS, ...(a || {}) };
}

export const speedFactor = (s: string) => (s === 'slow' ? 1.8 : s === 'fast' ? 0.5 : 1);

export function entranceVariants(type: string, speed: string): Variants {
  const d = 0.7 * speedFactor(speed);
  const ease = [0.22, 1, 0.36, 1] as const;
  const map: Record<string, Variants> = {
    none: { hidden: {}, show: {} },
    fade: { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: d } } },
    slideUp: { hidden: { opacity: 0, y: 60 }, show: { opacity: 1, y: 0, transition: { duration: d, ease } } },
    zoom: { hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1, transition: { duration: d, ease } } },
    flip: { hidden: { opacity: 0, rotateX: -80 }, show: { opacity: 1, rotateX: 0, transition: { duration: d * 1.2, ease } } },
    bounce: { hidden: { opacity: 0, y: -120 }, show: { opacity: 1, y: 0, transition: { type: 'spring', bounce: 0.55, duration: d * 1.4 } } },
    blur: { hidden: { opacity: 0, filter: 'blur(20px)' }, show: { opacity: 1, filter: 'blur(0px)', transition: { duration: d } } },
    rotate: { hidden: { opacity: 0, rotate: -12, scale: 0.9 }, show: { opacity: 1, rotate: 0, scale: 1, transition: { duration: d, ease } } },
  };
  return map[type] || map.slideUp;
}

export function fieldVariants(type: string, speed: string): Variants {
  const f = speedFactor(speed);
  const t = (i: number) => ({ delay: i * 0.08 * f, duration: 0.5 * f, ease: [0.22, 1, 0.36, 1] as const });
  const map: Record<string, Variants> = {
    none: { hidden: {}, show: () => ({}) },
    cascade: { hidden: { opacity: 0, y: 24 }, show: (i: number) => ({ opacity: 1, y: 0, transition: t(i) }) },
    slideSide: { hidden: { opacity: 0, x: 60 }, show: (i: number) => ({ opacity: 1, x: 0, transition: t(i) }) },
    pop: { hidden: { opacity: 0, scale: 0.6 }, show: (i: number) => ({ opacity: 1, scale: 1, transition: { delay: i * 0.08 * f, type: 'spring', bounce: 0.5 } }) },
    wave: { hidden: { opacity: 0, y: 30, rotate: -3 }, show: (i: number) => ({ opacity: 1, y: 0, rotate: 0, transition: { delay: i * 0.1 * f, type: 'spring', stiffness: 120, damping: 9 } }) },
    blur: { hidden: { opacity: 0, filter: 'blur(12px)' }, show: (i: number) => ({ opacity: 1, filter: 'blur(0px)', transition: t(i) }) },
  };
  return map[type] || map.cascade;
}

export const buttonEffectClass = (b: string) =>
  b === 'pulse' ? 'animate-pulse' : b === 'glow' ? 'form-btn-glow' : b === 'shine' ? 'form-btn-shine' : '';
