import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { useState } from 'react';

interface EnhancedKPICardProps {
  label: string;
  value: string;
  change: string;
  icon: LucideIcon;
  gradient: string;
  bgGradient: string;
  positive: boolean;
  index: number;
}

export function EnhancedKPICard({ 
  label, 
  value, 
  change, 
  icon: Icon, 
  gradient, 
  bgGradient, 
  positive,
  index 
}: EnhancedKPICardProps) {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        delay: 0.1 * index,
        type: 'spring',
        stiffness: 100
      }}
      whileHover={{ 
        y: -12,
        scale: 1.02,
        rotateX: 5,
        rotateY: -5,
        transition: { duration: 0.3, ease: 'easeOut' }
      }}
      whileTap={{ 
        scale: 0.95,
        transition: { duration: 0.1 }
      }}
      onTapStart={() => setIsPressed(true)}
      onTap={() => setTimeout(() => setIsPressed(false), 200)}
      onTapCancel={() => setIsPressed(false)}
      className="relative"
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
    >
      <div className={`
        KPI_Card relative overflow-hidden rounded-2xl p-5 cursor-pointer
        bg-gradient-to-br ${bgGradient} backdrop-blur-2xl 
        border border-white/10 hover:border-white/30
        transition-all duration-500 group
        shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]
        hover:shadow-[0_0_40px_rgba(236,72,153,0.4)]
      `}>
        {/* Animated gradient overlay */}
        <div className={`
          absolute inset-0 opacity-0 group-hover:opacity-20
          bg-gradient-to-br ${gradient}
          transition-opacity duration-700
        `} />
        
        {/* Shine effect - diagonal sweep */}
        <motion.div
          className="absolute -inset-full top-0 h-full w-1/2 -skew-x-12 
                     bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: '-100%' }}
          whileHover={{ x: '200%' }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        />
        
        {/* Glow orb - moves with hover */}
        <motion.div
          className={`absolute w-32 h-32 rounded-full blur-3xl
                     bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-30`}
          animate={{
            top: isPressed ? '50%' : '0%',
            right: isPressed ? '50%' : '0%',
          }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Ripple effect on click */}
        {isPressed && (
          <motion.div
            className={`absolute inset-0 rounded-2xl border-2 border-white/50`}
            initial={{ scale: 0.8, opacity: 1 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        )}
        
        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-400 text-sm">{label}</span>
            <motion.div
              className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} 
                         flex items-center justify-center shadow-lg`}
              whileHover={{ 
                rotate: [0, -10, 10, -10, 0],
                scale: 1.1,
                transition: { duration: 0.5 }
              }}
              whileTap={{ scale: 0.9 }}
            >
              <Icon size={18} className="text-white" />
            </motion.div>
          </div>
          
          <motion.div
            className="text-xl xl:text-2xl mb-1 break-words"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            {value}
          </motion.div>
          
          <div className={`text-xs flex items-center gap-1 ${positive ? 'text-green-400' : 'text-gray-400'}`}>
            {change}
          </div>
        </div>

        {/* Corner decoration */}
        <div className={`absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr ${gradient} 
                        opacity-10 rounded-tr-full group-hover:opacity-20 transition-opacity`} />
      </div>
    </motion.div>
  );
}
