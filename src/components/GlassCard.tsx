import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { cn } from '../components/ui/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover3D?: boolean;
  glow?: boolean;
  gradient?: string;
}

export function GlassCard({ children, className, hover3D = true, glow = false, gradient }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover3D ? { y: -8, rotateX: 2, scale: 1.02 } : {}}
      whileTap={{ scale: 0.98 }}
      transition={{ 
        type: 'spring', 
        stiffness: 300, 
        damping: 20 
      }}
      className={cn(
        'relative backdrop-blur-2xl bg-white/[0.03] border border-white/10',
        'rounded-2xl overflow-hidden group cursor-pointer',
        'transition-all duration-500',
        'hover:border-white/20 hover:bg-white/[0.05]',
        'shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]',
        glow && 'hover:shadow-[0_0_30px_rgba(236,72,153,0.3)]',
        className
      )}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
    >
      {/* Gradient overlay */}
      {gradient && (
        <div className={cn(
          'absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500',
          `bg-gradient-to-br ${gradient}`
        )} />
      )}
      
      {/* Shine effect */}
      <div className="absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-[shimmer_1.5s_ease-in-out] pointer-events-none" />
      
      {/* Glow orb */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}
