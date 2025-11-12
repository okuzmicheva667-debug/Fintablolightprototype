import { NavLink } from 'react-router-dom';
import { Home, Receipt, Calendar, FolderOpen, BarChart3, Settings, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from './ThemeContext';
import { useState } from 'react';

export function Sidebar() {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  
  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard', gradient: 'from-pink-500 to-purple-500' },
    { path: '/transactions', icon: Receipt, label: 'Транзакции', gradient: 'from-blue-500 to-cyan-500' },
    { path: '/calendar', icon: Calendar, label: 'Календарь', gradient: 'from-purple-500 to-pink-500' },
    { path: '/articles', icon: FolderOpen, label: 'Статьи', gradient: 'from-orange-500 to-red-500' },
    { path: '/analytics', icon: BarChart3, label: 'Аналитика', gradient: 'from-green-500 to-emerald-500' },
    { path: '/settings', icon: Settings, label: 'Настройки', gradient: 'from-emerald-500 to-teal-500' },
  ];

  return (
    <aside className={`hidden md:flex fixed left-0 top-0 h-screen w-24 backdrop-blur-xl ${
      theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-gray-900/5 border-gray-900/10'
    } border-r flex-col items-center py-8 gap-8 z-50`}>
      {/* Logo with glow effect */}
      <motion.div 
        className="relative"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 flex items-center justify-center shadow-[0_0_30px_rgba(236,72,153,0.5)] relative overflow-hidden group cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <Sparkles className="relative z-10 text-white" size={24} />
        </div>
        <motion.div 
          className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl blur-lg opacity-50"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        ></motion.div>
      </motion.div>
      
      {/* Separator */}
      <div className={`w-12 h-px bg-gradient-to-r from-transparent ${
        theme === 'dark' ? 'via-white/20' : 'via-gray-900/20'
      } to-transparent`}></div>

      <nav className="flex-1 flex flex-col gap-4">
        {navItems.map(({ path, icon: Icon, label, gradient }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) => 'relative group'}
          >
            {({ isActive }) => (
              <motion.div
                whileHover={{ scale: 1.1, x: 4 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <div className={`
                  w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300
                  ${isActive 
                    ? `bg-gradient-to-br ${gradient} shadow-lg` 
                    : theme === 'dark' 
                      ? 'bg-white/5 hover:bg-white/10 backdrop-blur-sm' 
                      : 'bg-gray-900/5 hover:bg-gray-900/10 backdrop-blur-sm'
                  }
                `}>
                  <Icon size={22} className={
                    isActive 
                      ? 'text-white' 
                      : theme === 'dark' 
                        ? 'text-gray-400 group-hover:text-white' 
                        : 'text-gray-600 group-hover:text-gray-900'
                  } />
                </div>
                
                {/* Active indicator with glow */}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className={`absolute -inset-1 bg-gradient-to-r ${gradient} rounded-2xl blur-xl opacity-60`}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                {/* Tooltip */}
                <div className={`absolute left-full ml-6 px-4 py-2 rounded-xl ${
                  theme === 'dark' 
                    ? 'bg-gray-900/90 border-white/10' 
                    : 'bg-white/90 border-gray-900/10'
                } backdrop-blur-md border opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 text-sm`}>
                  {label}
                  <div className={`absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 ${
                    theme === 'dark' ? 'bg-gray-900/90 border-white/10' : 'bg-white/90 border-gray-900/10'
                  } rotate-45 border-l border-b`}></div>
                </div>
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User Avatar at bottom */}
      <motion.div 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative group cursor-pointer"
      >
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg overflow-hidden">
          <span className="text-lg">👤</span>
        </div>
        <div className={`absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 ${
          theme === 'dark' ? 'border-[#1a1625]' : 'border-white'
        } animate-pulse`}></div>
      </motion.div>
    </aside>
  );
}