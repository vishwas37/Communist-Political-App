import { motion } from 'motion/react';

export interface ComradeLoaderProps {
  size?: number;
  variant?: 'ink' | 'red' | 'white';
  label?: string;
  className?: string;
}

const COLOR_MAP = {
  ink: {
    primary: '#111111',
    track: 'rgba(17, 17, 17, 0.12)',
    slash: '#C8102E',
  },
  red: {
    primary: '#C8102E',
    track: 'rgba(200, 16, 46, 0.14)',
    slash: '#111111',
  },
  white: {
    primary: '#FFFFFF',
    track: 'rgba(255, 255, 255, 0.22)',
    slash: '#FFFFFF',
  },
} as const;

/**
 * Signature Grok-inspired kinetic geometric ring + orbital slash loader.
 * Animates strictly on GPU-composited transform/opacity & crisp SVG stroke offsets.
 */
export function ComradeLoader({
  size = 44,
  variant = 'ink',
  label,
  className = '',
}: ComradeLoaderProps) {
  const palette = COLOR_MAP[variant];

  return (
    <div
      className={`inline-flex flex-col items-center justify-center gap-3 ${className}`}
      role="status"
      aria-label={label ?? 'Loading'}
    >
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        {/* Outer kinetic orbital ring with variable fast-slow-fast easing */}
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          className="will-change-transform"
          animate={{ rotate: [0, 210, 360] }}
          transition={{
            duration: 1.35,
            repeat: Infinity,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          {/* Subtle static track */}
          <circle
            cx="24"
            cy="24"
            r="19"
            stroke={palette.track}
            strokeWidth="2.5"
          />
          {/* Primary morphing orbital arc */}
          <motion.circle
            cx="24"
            cy="24"
            r="19"
            stroke={palette.primary}
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeDasharray="119.38"
            animate={{
              strokeDashoffset: [94, 34, 94],
            }}
            transition={{
              duration: 1.35,
              repeat: Infinity,
              ease: [0.65, 0, 0.35, 1],
            }}
          />
        </motion.svg>

        {/* Inner sharp diagonal slash with counter-pulse */}
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          className="absolute inset-0 will-change-transform"
          animate={{
            rotate: [0, -18, 0],
            scale: [0.92, 1.06, 0.92],
            opacity: [0.85, 1, 0.85],
          }}
          transition={{
            duration: 1.35,
            repeat: Infinity,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          <path
            d="M15.5 32.5L32.5 15.5"
            stroke={palette.slash}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="32.5" cy="15.5" r="2.2" fill={palette.primary} />
        </motion.svg>
      </div>

      {label ? (
        <span
          className={`text-xs font-medium tracking-wide ${
            variant === 'white' ? 'text-white/90' : 'text-[#555555]'
          }`}
        >
          {label}
        </span>
      ) : null}
    </div>
  );
}
