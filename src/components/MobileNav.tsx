import { NavLink, useLocation } from 'react-router-dom';
import { Home, Receipt, Calendar, BarChart3, Settings } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from './ThemeContext';

export function MobileNav() {
  const { theme } = useTheme();
  const location = useLocation();
  
  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Главная', gradient: 'from-pink-500 to-purple-500' },
    { path: '/calendar', icon: Calendar, label: 'Календарь', gradient: 'from-purple-500 to-pink-500' },
    { path: '/analytics', icon: BarChart3, label: 'Аналитика', gradient: 'from-green-500 to-emerald-500' },
    { path: '/transactions', icon: Receipt, label: 'Платежи', gradient: 'from-blue-500 to-cyan-500' },
    { path: '/settings', icon: Settings, label: 'Меню', gradient: 'from-emerald-500 to-teal-500' },
  ];

  return (
    <nav className={`md:hidden fixed bottom-0 left-0 right-0 backdrop-blur-xl ${
      theme === 'dark' ? 'bg-[#1a1625]/95 border-white/10' : 'bg-white/95 border-gray-900/10'
    } border-t z-50 safe-area-bottom`}>
      <div className="flex items-center justify-around px-2 py-3">
        {navItems.map(({ path, icon: Icon, label, gradient }) => {
          const isActive = location.pathname === path;
          
          return (
            <NavLink
              key={path}
              to={path}
              className="flex-1 flex flex-col items-center gap-1 relative"
            >
              <motion.div
                whileTap={{ scale: 0.85 }}
                whileHover={{ scale: 1.05 }}
                animate={isActive ? { y: [0, -4, 0] } : {}}
                transition={isActive ? { duration: 0.6, repeat: Infinity, repeatDelay: 3 } : {}}
                className="relative flex flex-col items-center"
              >
                <div className={`
                  w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300
                  ${isActive 
                    ? `bg-gradient-to-br ${gradient} shadow-lg` 
                    : theme === 'dark' 
                      ? 'bg-white/5' 
                      : 'bg-gray-900/5'
                  }
                `}>
                  <Icon size={20} className={
                    isActive 
                      ? 'text-white' 
                      : theme === 'dark' 
                        ? 'text-gray-400' 
                        : 'text-gray-600'
                  } />
                </div>
                
                {/* Active indicator glow */}
                {isActive && (
                  <motion.div
                    layoutId="activeMobileNav"
                    className={`absolute -inset-1 bg-gradient-to-r ${gradient} rounded-2xl blur-lg opacity-60`}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                <span className={`text-xs mt-1 transition-colors ${
                  isActive 
                    ? theme === 'dark' ? 'text-white' : 'text-gray-900'
                    : theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>{label}</span>
              </motion.div>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}