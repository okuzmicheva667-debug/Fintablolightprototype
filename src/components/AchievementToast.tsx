import { motion } from 'motion/react';
import { Trophy, Star, Zap, Target } from 'lucide-react';

interface AchievementToastProps {
  title: string;
  description: string;
  icon?: 'trophy' | 'star' | 'zap' | 'target';
}

export function AchievementToast({ title, description, icon = 'trophy' }: AchievementToastProps) {
  const icons = {
    trophy: Trophy,
    star: Star,
    zap: Zap,
    target: Target,
  };

  const Icon = icons[icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.3 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
      className="relative backdrop-blur-2xl bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-pink-500/20 border border-amber-500/30 rounded-2xl p-4 shadow-2xl overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-pink-500/10 animate-pulse" />
      
      {/* Glow effect */}
      <div className="absolute inset-0 blur-xl bg-gradient-to-r from-amber-500/30 to-pink-500/30" />
      
      <div className="relative z-10 flex items-center gap-3">
        <motion.div
          animate={{
            rotate: [0, -10, 10, -10, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 0.5,
            times: [0, 0.2, 0.4, 0.6, 1],
          }}
          className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg"
        >
          <Icon className="text-white" size={24} />
        </motion.div>
        
        <div className="flex-1">
          <h4 className="font-semibold text-amber-200">{title}</h4>
          <p className="text-sm text-white/70">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}
