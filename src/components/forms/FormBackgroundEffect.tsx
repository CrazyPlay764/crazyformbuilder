import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { speedFactor } from '@/lib/formAnimations';

export default function FormBackgroundEffect({ type, speed = 'normal', color = 'hsl(var(--primary))', contained = false }: { type: string; speed?: string; color?: string; contained?: boolean }) {
  const f = speedFactor(speed);
  const items = useMemo(() => Array.from({ length: 28 }, (_, i) => ({ i, x: Math.random() * 100, y: Math.random() * 100, s: Math.random() * 10 + 4, d: Math.random() * 6 + 6, delay: Math.random() * 5 })), []);
  if (!type || type === 'none') return null;
  const pos = contained ? 'absolute' : 'fixed';
  return (
    <div className={`${pos} inset-0 z-[1] pointer-events-none overflow-hidden`} aria-hidden="true">
      {type === 'aurora' && (
        <>
          <motion.div className="absolute -top-1/4 -left-1/4 w-[70%] h-[70%] rounded-full blur-[120px] opacity-40" style={{ background: color }}
            animate={{ x: ['0%', '40%', '0%'], y: ['0%', '30%', '0%'] }} transition={{ duration: 14 * f, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.div className="absolute -bottom-1/4 -right-1/4 w-[60%] h-[60%] rounded-full blur-[120px] opacity-30 bg-accent"
            animate={{ x: ['0%', '-35%', '0%'], y: ['0%', '-25%', '0%'] }} transition={{ duration: 18 * f, repeat: Infinity, ease: 'easeInOut' }} />
        </>
      )}
      {type === 'particles' && items.map(p => (
        <motion.span key={p.i} className="absolute rounded-full" style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s / 2, height: p.s / 2, background: color, boxShadow: `0 0 12px ${color}` }}
          animate={{ y: [0, -60, 0], opacity: [0.2, 0.9, 0.2] }} transition={{ duration: p.d * f, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
      {type === 'bubbles' && items.map(p => (
        <motion.span key={p.i} className="absolute rounded-full border border-foreground/30 bg-foreground/5" style={{ left: `${p.x}%`, bottom: -40, width: p.s * 3, height: p.s * 3 }}
          animate={{ y: [0, -1200], opacity: [0, 0.8, 0] }} transition={{ duration: p.d * 1.6 * f, delay: p.delay, repeat: Infinity, ease: 'linear' }} />
      ))}
      {type === 'stars' && items.slice(0, 12).map(p => (
        <motion.span key={p.i} className="absolute h-[2px] w-24 rounded-full" style={{ left: `${p.x}%`, top: `${p.y / 2}%`, background: `linear-gradient(90deg, ${color}, transparent)`, rotate: '-35deg' }}
          animate={{ x: [0, -500], y: [0, 350], opacity: [0, 1, 0] }} transition={{ duration: 2.2 * f, delay: p.delay * 1.5, repeat: Infinity, repeatDelay: p.d * f }} />
      ))}
    </div>
  );
}
