import React from 'react';
import { motion, TargetAndTransition, Variants } from 'framer-motion';
import { LucideProps } from 'lucide-react';

export type AnimationType = 
  | 'pulse' 
  | 'bounce' 
  | 'spin' 
  | 'wiggle' 
  | 'float' 
  | 'draw' 
  | 'shake' 
  | 'glow'
  | 'morph'
  | 'glitch'
  | 'magnetic'
  | 'breathe'
  | 'tilt'
  | 'ripple'
  | 'none';

interface AnimatedIconProps extends LucideProps {
  icon: any;
  animation?: AnimationType;
  hover?: boolean;
  delay?: number;
  intensity?: 'subtle' | 'normal' | 'intense';
  glowColor?: string;
}

export const AnimatedIcon: React.FC<AnimatedIconProps> = ({ 
  icon: Icon, 
  animation = 'pulse', 
  hover = false, 
  delay = 0,
  intensity = 'normal',
  glowColor,
  className,
  ...props 
}) => {
  
  // Intensity multipliers
  const intensityMap = {
    subtle: 0.5,
    normal: 1,
    intense: 1.5
  };
  const mult = intensityMap[intensity];

  // Advanced animation variants
  const variants: Record<string, TargetAndTransition> = {
    pulse: { 
      scale: [1, 1.15 * mult, 1], 
      opacity: [1, 0.8, 1],
      transition: { 
        duration: 2, 
        repeat: Infinity, 
        ease: "easeInOut" as const, 
        delay 
      } 
    },
    
    bounce: { 
      y: [0, -8 * mult, 0],
      transition: { 
        duration: 1.5, 
        repeat: Infinity, 
        ease: [0.68, -0.55, 0.265, 1.55],
        delay 
      } 
    },
    
    spin: { 
      rotate: 360, 
      transition: { 
        duration: 8 / mult, 
        repeat: Infinity, 
        ease: "linear" as const, 
        delay 
      } 
    },
    
    wiggle: { 
      rotate: [0, -15 * mult, 15 * mult, -15 * mult, 15 * mult, 0],
      transition: { 
        duration: 2, 
        repeat: Infinity, 
        repeatDelay: 1, 
        delay 
      } 
    },
    
    float: { 
      y: [0, -6 * mult, 0],
      filter: ['brightness(1)', 'brightness(1.15)', 'brightness(1)'],
      transition: { 
        duration: 3, 
        repeat: Infinity, 
        ease: "easeInOut" as const, 
        delay 
      } 
    },
    
    shake: { 
      x: [0, -3 * mult, 3 * mult, -3 * mult, 3 * mult, 0],
      transition: { 
        duration: 0.5, 
        repeat: Infinity, 
        repeatDelay: 2, 
        delay 
      } 
    },
    
    glow: {
      filter: [
        `drop-shadow(0 0 2px ${glowColor || 'currentColor'}) brightness(1)`,
        `drop-shadow(0 0 8px ${glowColor || 'currentColor'}) brightness(1.3)`,
        `drop-shadow(0 0 2px ${glowColor || 'currentColor'}) brightness(1)`
      ],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut" as const,
        delay
      }
    },
    
    morph: {
      scale: [1, 1.1 * mult, 0.95, 1.05, 1],
      rotate: [0, 5, -5, 3, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut" as const,
        delay
      }
    },
    
    glitch: {
      x: [0, -2 * mult, 2 * mult, -1 * mult, 1 * mult, 0],
      y: [0, 1 * mult, -1 * mult, 0],
      skewX: [0, -5 * mult, 5 * mult, 0],
      filter: [
        'hue-rotate(0deg)',
        'hue-rotate(90deg)',
        'hue-rotate(180deg)',
        'hue-rotate(0deg)'
      ],
      transition: {
        duration: 0.3,
        repeat: Infinity,
        repeatDelay: 3,
        delay
      }
    },
    
    magnetic: {
      x: [0, 2 * mult, -2 * mult, 3 * mult, -3 * mult, 0],
      y: [0, -1 * mult, 1 * mult, -2 * mult, 2 * mult, 0],
      scale: [1, 1.05, 0.98, 1.03, 1],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut" as const,
        delay
      }
    },
    
    breathe: {
      scale: [1, 1.08 * mult, 1],
      opacity: [1, 0.85, 1],
      filter: [
        'brightness(1) saturate(1)',
        'brightness(1.1) saturate(1.2)',
        'brightness(1) saturate(1)'
      ],
      transition: {
        duration: 3.5,
        repeat: Infinity,
        ease: "easeInOut" as const,
        delay
      }
    },
    
    tilt: {
      rotateX: [0, 15 * mult, -15 * mult, 0],
      rotateY: [0, -10 * mult, 10 * mult, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut" as const,
        delay
      }
    },
    
    ripple: {
      scale: [1, 1.15 * mult, 1],
      opacity: [1, 0.6, 1],
      boxShadow: [
        '0 0 0 0px rgba(59, 130, 246, 0.5)',
        '0 0 0 10px rgba(59, 130, 246, 0)',
        '0 0 0 0px rgba(59, 130, 246, 0)'
      ],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeOut" as const,
        delay
      }
    },
    
    draw: { 
      pathLength: [0, 1], 
      opacity: [0, 1], 
      transition: { 
        duration: 1.5, 
        ease: "easeInOut" as const 
      } 
    },
    
    none: {}
  };

  // Enhanced hover variants
  const hoverVariants: Record<string, TargetAndTransition> = {
    pulse: { 
      scale: 1.25, 
      filter: 'brightness(1.2)',
      transition: { 
        duration: 0.3,
        type: "spring" as const,
        stiffness: 400,
        damping: 10
      } 
    },
    
    bounce: { 
      y: -8, 
      transition: { 
        type: "spring" as const, 
        stiffness: 400,
        damping: 8
      } 
    },
    
    spin: { 
      rotate: 180, 
      scale: 1.1,
      transition: { 
        duration: 0.6,
        type: "spring" as const,
        stiffness: 200
      } 
    },
    
    wiggle: { 
      rotate: [0, -20, 20, -20, 20, 0],
      transition: { 
        duration: 0.6 
      } 
    },
    
    float: { 
      y: -10,
      filter: 'brightness(1.3) drop-shadow(0 4px 8px rgba(0,0,0,0.2))',
      transition: { 
        duration: 0.4,
        type: "spring" as const,
        stiffness: 300
      } 
    },
    
    shake: { 
      x: [0, -6, 6, -6, 6, 0],
      transition: { 
        duration: 0.4 
      } 
    },
    
    glow: {
      filter: `drop-shadow(0 0 12px ${glowColor || 'currentColor'}) brightness(1.4)`,
      scale: 1.15,
      transition: {
        duration: 0.3
      }
    },
    
    morph: {
      scale: 1.2,
      rotate: 15,
      transition: {
        duration: 0.4,
        type: "spring" as const,
        stiffness: 300
      }
    },
    
    glitch: {
      x: [-3, 3, -2, 2, 0],
      skewX: [-10, 10, 0],
      filter: 'hue-rotate(180deg)',
      transition: {
        duration: 0.3
      }
    },
    
    magnetic: {
      scale: 1.2,
      rotate: 8,
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 10
      }
    },
    
    breathe: {
      scale: 1.15,
      opacity: 1,
      filter: 'brightness(1.3) saturate(1.3)',
      transition: {
        duration: 0.3
      }
    },
    
    tilt: {
      rotateX: 20,
      rotateY: -20,
      scale: 1.1,
      transition: {
        duration: 0.3
      }
    },
    
    ripple: {
      scale: 1.2,
      boxShadow: '0 0 0 15px rgba(59, 130, 246, 0)',
      transition: {
        duration: 0.5
      }
    },
    
    draw: {},
    none: {}
  };

  const containerStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    perspective: '1000px',
    transformStyle: 'preserve-3d' as const
  };

  if (hover) {
    return (
      <motion.div 
        whileHover={hoverVariants[animation]}
        whileTap={{ scale: 0.9 }}
        style={containerStyle}
        className={className}
      >
        <Icon {...props} />
      </motion.div>
    );
  }

  return (
    <motion.div 
      animate={variants[animation]}
      whileHover={hoverVariants[animation]}
      whileTap={{ scale: 0.9 }}
      style={containerStyle}
      className={className}
    >
      <Icon {...props} />
    </motion.div>
  );
};