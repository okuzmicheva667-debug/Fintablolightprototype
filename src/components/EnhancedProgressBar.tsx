import { motion } from 'motion/react';
import { Check, Target } from 'lucide-react';
import { Progress } from './ui/progress';

interface EnhancedProgressBarProps {
  currentRevenue: number;
  revenueGoal: number;
  breakEvenPoint: number;
  formatCurrency: (value: number, showSymbol: boolean) => string;
}

export function EnhancedProgressBar({ 
  currentRevenue, 
  revenueGoal, 
  breakEvenPoint,
  formatCurrency 
}: EnhancedProgressBarProps) {
  const progressPercent = (currentRevenue / revenueGoal) * 100;
  const breakEvenPercent = (breakEvenPoint / revenueGoal) * 100;
  
  const getProgressColor = () => {
    if (currentRevenue >= revenueGoal) return 'from-green-500 to-emerald-500';
    if (currentRevenue >= breakEvenPoint) return 'from-orange-500 to-amber-500';
    return 'from-red-500 to-rose-500';
  };
  
  const getStatus = () => {
    if (currentRevenue >= revenueGoal) return { text: 'Цель достигнута! 🎉', icon: Check, color: 'text-green-400' };
    if (currentRevenue >= breakEvenPoint) return { text: 'В зоне прибыли', icon: Check, color: 'text-orange-400' };
    return { text: 'Ниже безубыточности', icon: Target, color: 'text-red-400' };
  };

  const status = getStatus();
  const StatusIcon = status.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.15, type: 'spring' }}
      whileHover={{ scale: 1.01 }}
      className="relative overflow-hidden rounded-2xl
                 bg-gradient-to-br from-purple-500/10 to-pink-500/5
                 backdrop-blur-2xl border border-white/10 p-6
                 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]
                 hover:border-white/20 hover:shadow-[0_0_40px_rgba(168,85,247,0.3)]
                 transition-all duration-500 group cursor-pointer"
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-purple-400 rounded-full blur-sm"
            animate={{
              x: [Math.random() * 100, Math.random() * 100],
              y: [Math.random() * 100, Math.random() * 100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              delay: i * 0.4,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Glow orb */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-500/20 to-pink-500/20 
                      rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <motion.div
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 
                         flex items-center justify-center shadow-lg"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              <Target size={20} className="text-white" />
            </motion.div>
            <div>
              <h3>Цель по выручке</h3>
              <motion.p
                className={`text-sm flex items-center gap-1 ${status.color}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <StatusIcon size={14} />
                {status.text}
              </motion.p>
            </div>
          </div>
        </div>

        <div className="relative">
          {/* Progress bar with gradient */}
          <div className="relative h-4 bg-white/5 rounded-full overflow-hidden backdrop-blur-sm 
                          border border-white/10 shadow-inner">
            <motion.div
              className={`h-full bg-gradient-to-r ${getProgressColor()} 
                         rounded-full relative overflow-hidden`}
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(progressPercent, 100)}%` }}
              transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
            >
              {/* Shimmer effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />
              
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent blur-sm" />
            </motion.div>

            {/* Break-even marker */}
            <motion.div
              className="absolute top-0 h-full w-0.5 bg-white/50"
              style={{ left: `${breakEvenPercent}%` }}
              initial={{ opacity: 0, scaleY: 0 }}
              animate={{ opacity: 1, scaleY: 1 }}
              transition={{ delay: 1, type: 'spring' }}
            >
              <motion.div
                className="absolute -top-1 -left-1 w-2 h-2 bg-white rounded-full shadow-lg"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          </div>

          {/* Current value indicator */}
          <motion.div
            className="absolute -top-8 bg-gradient-to-r from-purple-500 to-pink-500 
                       px-3 py-1 rounded-lg shadow-lg border border-white/20"
            initial={{ left: 0, opacity: 0, y: 10 }}
            animate={{ 
              left: `${Math.min(progressPercent, 95)}%`, 
              opacity: 1,
              y: 0
            }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.7 }}
            style={{ transform: 'translateX(-50%)' }}
          >
            <span className="text-sm drop-shadow-lg">{formatCurrency(currentRevenue, false)}</span>
          </motion.div>
        </div>

        {/* Legend */}
        <motion.div
          className="flex items-center justify-between mt-3 text-xs text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span>0 ₽</span>
          <span className="text-white/60">← {formatCurrency(breakEvenPoint, false)} (безубыток)</span>
          <span>{formatCurrency(revenueGoal, false)}</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
