import { TrendingUp, TrendingDown, Wallet, DollarSign, Bell, Search, Sparkles, Target, Award, ArrowDownUp, ChevronDown } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip, ReferenceLine, Line, LineChart, Bar, BarChart, Legend } from 'recharts';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { motion } from 'motion/react';
import { formatCurrency } from '../lib/formatCurrency';
import { useState } from 'react';
import { EnhancedKPICard } from './EnhancedKPICard';
import { EnhancedProgressBar } from './EnhancedProgressBar';
import { Confetti } from './Confetti';

const chartData = [
  { day: 'Пн', income: 980000, expense: 720000 },
  { day: 'Вт', income: 1050000, expense: 680000 },
  { day: 'Ср', income: 1120000, expense: 890000 },
  { day: 'Чт', income: 1200000, expense: 950000 },
  { day: 'Пт', income: 1080000, expense: 820000 },
  { day: 'Сб', income: 920000, expense: 750000 },
  { day: 'Вс', income: 850000, expense: 690000 },
];

// Данные для годовой аналитики
const yearlyData = [
  { month: 'Янв', revenue: 8200000, expense: 6800000, profit: 1400000, planRevenue: 8000000, planExpense: 7000000 },
  { month: 'Фев', revenue: 7800000, expense: 6500000, profit: 1300000, planRevenue: 8000000, planExpense: 7000000 },
  { month: 'Мар', revenue: 9100000, expense: 7200000, profit: 1900000, planRevenue: 8500000, planExpense: 7200000 },
  { month: 'Апр', revenue: 8600000, expense: 7000000, profit: 1600000, planRevenue: 8500000, planExpense: 7200000 },
  { month: 'Май', revenue: 9500000, expense: 7400000, profit: 2100000, planRevenue: 9000000, planExpense: 7500000 },
  { month: 'Июн', revenue: 9200000, expense: 7600000, profit: 1600000, planRevenue: 9000000, planExpense: 7500000 },
  { month: 'Июл', revenue: 8900000, expense: 7300000, profit: 1600000, planRevenue: 9000000, planExpense: 7500000 },
  { month: 'Авг', revenue: 9600000, expense: 7800000, profit: 1800000, planRevenue: 9500000, planExpense: 7800000 },
  { month: 'Сен', revenue: 10100000, expense: 8200000, profit: 1900000, planRevenue: 9500000, planExpense: 7800000 },
  { month: 'Окт', revenue: 9800000, expense: 7900000, profit: 1900000, planRevenue: 9500000, planExpense: 7800000 },
  { month: 'Ноя', revenue: 7200000, expense: 5800000, profit: 1400000, planRevenue: 9500000, planExpense: 7800000 },
  { month: 'Дек', revenue: 0, expense: 0, profit: 0, planRevenue: 10000000, planExpense: 8000000 },
];

// Данные для категорий расходов по месяцам
const categoryMonthlyData = [
  { month: 'Янв', fot: 3200000, marketing: 1800000, platform: 1200000, contractors: 400000, other: 200000 },
  { month: 'Фев', fot: 3100000, marketing: 1600000, platform: 1200000, contractors: 450000, other: 150000 },
  { month: 'Мар', fot: 3400000, marketing: 2000000, platform: 1300000, contractors: 400000, other: 100000 },
  { month: 'Апр', fot: 3300000, marketing: 1900000, platform: 1200000, contractors: 500000, other: 100000 },
  { month: 'Май', fot: 3500000, marketing: 2100000, platform: 1200000, contractors: 500000, other: 100000 },
  { month: 'Июн', fot: 3600000, marketing: 2200000, platform: 1300000, contractors: 400000, other: 100000 },
  { month: 'Июл', fot: 3400000, marketing: 2000000, platform: 1300000, contractors: 500000, other: 100000 },
  { month: 'Авг', fot: 3600000, marketing: 2300000, platform: 1300000, contractors: 500000, other: 100000 },
  { month: 'Сен', fot: 3800000, marketing: 2500000, platform: 1400000, contractors: 400000, other: 100000 },
  { month: 'Окт', fot: 3700000, marketing: 2300000, platform: 1300000, contractors: 500000, other: 100000 },
  { month: 'Ноя', fot: 2700000, marketing: 1800000, platform: 900000, contractors: 300000, other: 100000 },
];

// Данные для структуры затрат
const expenseCategories = [
  { 
    id: 'fot',
    name: 'ФОТ', 
    amount: 2700000, 
    share: 46.5, 
    gradient: 'from-pink-500 to-rose-500',
    bgGradient: 'from-pink-500/20 to-rose-500/10',
    border: 'border-pink-500/30',
    subcategories: [
      { name: 'Зарплата', amount: 2100000, share: 77.8 },
      { name: 'Налоги и взносы', amount: 450000, share: 16.7 },
      { name: 'Бонусы', amount: 150000, share: 5.5 },
    ]
  },
  { 
    id: 'marketing',
    name: 'Маркетинг', 
    amount: 1800000, 
    share: 31.0,
    gradient: 'from-purple-500 to-violet-500',
    bgGradient: 'from-purple-500/20 to-violet-500/10',
    border: 'border-purple-500/30',
    subcategories: [
      { name: 'Контекстная реклама', amount: 900000, share: 50.0 },
      { name: 'SMM', amount: 550000, share: 30.6 },
      { name: 'Email-маркетинг', amount: 350000, share: 19.4 },
    ]
  },
  { 
    id: 'platform',
    name: 'Платформа', 
    amount: 900000, 
    share: 15.5,
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-500/20 to-cyan-500/10',
    border: 'border-blue-500/30',
    subcategories: [
      { name: 'Серверы и хостинг', amount: 450000, share: 50.0 },
      { name: 'Лицензии ПО', amount: 300000, share: 33.3 },
      { name: 'API и сервисы', amount: 150000, share: 16.7 },
    ]
  },
  { 
    id: 'contractors',
    name: 'Подрядчики', 
    amount: 300000, 
    share: 5.2,
    gradient: 'from-emerald-500 to-teal-500',
    bgGradient: 'from-emerald-500/20 to-teal-500/10',
    border: 'border-emerald-500/30',
    subcategories: [
      { name: 'Фриланс-дизайнеры', amount: 150000, share: 50.0 },
      { name: 'Консультанты', amount: 100000, share: 33.3 },
      { name: 'Прочие', amount: 50000, share: 16.7 },
    ]
  },
  { 
    id: 'other',
    name: 'Прочее', 
    amount: 100000, 
    share: 1.7,
    gradient: 'from-orange-500 to-yellow-500',
    bgGradient: 'from-orange-500/20 to-yellow-500/10',
    border: 'border-orange-500/30',
    subcategories: [
      { name: 'Канцелярия', amount: 30000, share: 30.0 },
      { name: 'Прочие расходы', amount: 70000, share: 70.0 },
    ]
  },
];

export function DashboardPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [yearChartMode, setYearChartMode] = useState<'rub' | 'percent'>('rub');
  const [selectedYear, setSelectedYear] = useState('2025');
  
  const currentRevenue = 7200000; // Текущая выручка
  const breakEvenPoint = 6600000; // Точка безубыточности
  const revenueGoal = 8800000; // Цель
  const revenueProgress = (currentRevenue / revenueGoal) * 100; // процент выполнения от цели
  const savingsStreak = 10; // days
  
  // Дневная точка безубыточности для графика (месячная делим на ~30 дней)
  const dailyBreakEven = breakEvenPoint / 30;
  
  // Взаиморасчеты с собственником
  const ownerInvestments = 5000000; // Вложения
  const ownerWithdrawals = 3200000; // Выводы
  const ownerBalance = ownerInvestments - ownerWithdrawals; // Баланс
  
  // Определяем цвет в зависимости от выручки
  const getRevenueColor = () => {
    if (currentRevenue < breakEvenPoint) {
      // До точки безубыточности - красный (убыток)
      return {
        gradient: 'from-red-500 to-rose-500',
        bgGradient: 'from-red-500/20 to-rose-500/10',
        border: 'border-red-500/30',
        text: 'text-red-400',
        shadow: 'shadow-[0_0_20px_rgba(239,68,68,0.3)]',
        status: '⚠️ Ниже безубыточности'
      };
    } else if (currentRevenue >= revenueGoal) {
      // Выше цели - зеленый (перевыполнение)
      return {
        gradient: 'from-green-500 to-emerald-500',
        bgGradient: 'from-green-500/20 to-emerald-500/10',
        border: 'border-green-500/30',
        text: 'text-green-400',
        shadow: 'shadow-[0_0_20px_rgba(34,197,94,0.3)]',
        status: '🎉 Перевыполнение!'
      };
    } else {
      // Между безубыточностью и целью - оранжевый (в зоне прибыли)
      return {
        gradient: 'from-orange-500 to-yellow-500',
        bgGradient: 'from-orange-500/20 to-yellow-500/10',
        border: 'border-orange-500/30',
        text: 'text-orange-400',
        shadow: 'shadow-[0_0_20px_rgba(249,115,22,0.3)]',
        status: '📈 В зоне прибыли'
      };
    }
  };
  
  // Определяем статус и цвет для взаиморасчетов
  const getOwnerBalanceStatus = () => {
    if (ownerBalance > 0) {
      return {
        text: `Бизнес должен собственнику ${formatCurrency(ownerBalance, false)}`,
        gradient: 'from-red-500 to-rose-500',
        bgGradient: 'from-red-500/20 to-rose-500/10',
        border: 'border-red-500/30',
        textColor: 'text-red-400',
        shadow: 'shadow-[0_0_20px_rgba(239,68,68,0.3)]',
        icon: '⚠️'
      };
    } else if (ownerBalance === 0) {
      return {
        text: 'Все вложения возвращены',
        gradient: 'from-gray-500 to-slate-500',
        bgGradient: 'from-gray-500/20 to-slate-500/10',
        border: 'border-gray-500/30',
        textColor: 'text-gray-400',
        shadow: 'shadow-[0_0_20px_rgba(107,114,128,0.3)]',
        icon: '✅'
      };
    } else {
      return {
        text: `Выведено больше, чем вложено: прибыль ${formatCurrency(Math.abs(ownerBalance), false)}`,
        gradient: 'from-green-500 to-emerald-500',
        bgGradient: 'from-green-500/20 to-emerald-500/10',
        border: 'border-green-500/30',
        textColor: 'text-green-400',
        shadow: 'shadow-[0_0_20px_rgba(34,197,94,0.3)]',
        icon: '🎉'
      };
    }
  };
  
  const revenueColors = getRevenueColor();
  const ownerStatus = getOwnerBalanceStatus();
  const breakEvenProgress = (breakEvenPoint / revenueGoal) * 100; // где находится точка безубыточности на шкале

  return (
    <div className="Dashboard_Page p-4 md:p-8 pb-24 md:pb-12">
      {/* Header with glassmorphism */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="Header_Bar flex items-center justify-between mb-6 md:mb-8"
      >
        <div>
          <h1 className="text-2xl md:text-3xl mb-1 bg-gradient-to-r from-white via-pink-200 to-purple-200 bg-clip-text text-transparent">
            Добро пожаловать! 👋
          </h1>
          <p className="text-xs md:text-sm text-gray-400">Вторник, 11 ноября 2025</p>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <div className="relative group hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-pink-400 transition-colors" size={18} />
            <input
              type="text"
              placeholder="Поиск транзакций..."
              className="Search_Input w-80 h-12 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl px-12 text-sm focus:outline-none focus:border-pink-500/50 focus:shadow-[0_0_20px_rgba(236,72,153,0.3)] transition-all"
            />
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-pink-500/30 transition-all relative group"
          >
            <Bell size={18} className="md:w-5 md:h-5" />
            <span className="absolute top-1.5 right-1.5 md:top-2 md:right-2 w-2 h-2 bg-pink-500 rounded-full animate-pulse"></span>
          </motion.button>
        </div>
      </motion.header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
        {/* Left Section */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          {/* Gamification Progress Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card className={`Progress_Card bg-gradient-to-br ${revenueColors.bgGradient} backdrop-blur-xl border ${revenueColors.border} p-6 relative overflow-hidden ${revenueColors.shadow}`}>
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${revenueColors.gradient} opacity-20 rounded-full blur-3xl`}></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${revenueColors.gradient} flex items-center justify-center shadow-lg`}>
                      <Target size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg">Цель по выручке</h3>
                      <p className="text-sm text-gray-400">{formatCurrency(revenueGoal, false)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl ${revenueColors.text}`}>{Math.round(revenueProgress)}%</div>
                    <div className="text-xs text-gray-400 flex items-center gap-1">
                      {revenueColors.status}
                    </div>
                  </div>
                </div>
                <div className="relative h-12 bg-white/10 rounded-2xl overflow-hidden backdrop-blur-sm">
                  {/* Маркер точки безубыточности */}
                  <div 
                    className="absolute top-0 bottom-0 w-1 bg-white/70 z-20 shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                    style={{ left: `${breakEvenProgress}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-white/80 whitespace-nowrap flex flex-col items-center">
                      <span className="bg-white/10 backdrop-blur-sm px-2 py-1 rounded-lg border border-white/20">
                        Безубыток
                      </span>
                    </div>
                    <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-xs text-white/60 whitespace-nowrap">
                      {formatCurrency(breakEvenPoint, false)}
                    </div>
                  </div>
                  
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(revenueProgress, 100)}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full bg-gradient-to-r ${revenueColors.gradient} rounded-2xl flex items-center justify-end pr-4 ${revenueColors.shadow}`}
                  >
                    <span className="text-sm font-medium drop-shadow-lg">{formatCurrency(currentRevenue, false)}</span>
                  </motion.div>
                </div>
                
                {/* Легенда под прогресс-баром */}
                <div className="flex items-center justify-between mt-3 text-xs text-gray-400">
                  <span>0 ₽</span>
                  <span className="text-white/60">← {formatCurrency(breakEvenPoint, false)} (безубыток)</span>
                  <span>{formatCurrency(revenueGoal, false)}</span>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* KPI Cards with micro-interactions */}
          <div className="KPI_Section grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {[
              { 
                label: 'Выручка', 
                value: formatCurrency(152340, false), 
                change: '+12.5%', 
                icon: TrendingUp, 
                gradient: 'from-pink-500 to-rose-500',
                bgGradient: 'from-pink-500/10 to-rose-500/5',
                positive: true 
              },
              { 
                label: 'Расходы', 
                value: formatCurrency(87420, false), 
                change: '+8.3%', 
                icon: TrendingDown, 
                gradient: 'from-blue-500 to-cyan-500',
                bgGradient: 'from-blue-500/10 to-cyan-500/5',
                positive: false 
              },
              { 
                label: 'Финрезльтат', 
                value: formatCurrency(64920, false), 
                change: '+18.2%', 
                icon: DollarSign, 
                gradient: 'from-purple-500 to-pink-500',
                bgGradient: 'from-purple-500/10 to-pink-500/5',
                positive: true 
              },
              { 
                label: 'Касса', 
                value: formatCurrency(245680, false), 
                change: 'баланс', 
                icon: Wallet, 
                gradient: 'from-emerald-500 to-teal-500',
                bgGradient: 'from-emerald-500/10 to-teal-500/5',
                positive: true 
              },
            ].map((kpi, index) => (
              <EnhancedKPICard
                key={kpi.label}
                label={kpi.label}
                value={kpi.value}
                change={kpi.change}
                icon={kpi.icon}
                gradient={kpi.gradient}
                bgGradient={kpi.bgGradient}
                positive={kpi.positive}
                index={index}
              />
            ))}
          </div>

          {/* Взаиморасчеты с собственником */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 }}
          >
            <Card className={`Owner_Balance_Card bg-gradient-to-br ${ownerStatus.bgGradient} backdrop-blur-xl border ${ownerStatus.border} p-6 relative overflow-hidden ${ownerStatus.shadow}`}>
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${ownerStatus.gradient} opacity-20 rounded-full blur-3xl`}></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-gradient-to-br ${ownerStatus.gradient} flex items-center justify-center shadow-lg`}>
                      <ArrowDownUp size={20} className="md:w-6 md:h-6" />
                    </div>
                    <div>
                      <h3 className="text-base md:text-lg">Взаиморасчеты</h3>
                      <p className={`text-xs md:text-sm ${ownerStatus.textColor} flex items-center gap-1 flex-wrap`}>
                        <span>{ownerStatus.icon}</span>
                        <span className="hidden md:inline">{ownerStatus.text}</span>
                        <span className="md:hidden">{ownerBalance > 0 ? 'Долг бизнеса' : ownerBalance < 0 ? 'Прибыль' : 'Балансировано'}</span>
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                  {/* Вложения */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/10">
                    <div className="text-xs text-gray-400 mb-1">Вложения</div>
                    <div className="text-lg md:text-xl">{formatCurrency(ownerInvestments, false)}</div>
                    <div className="text-xs text-gray-500 mt-1">↓ В бизнес</div>
                  </div>
                  
                  {/* Выводы */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/10">
                    <div className="text-xs text-gray-400 mb-1">Выводы</div>
                    <div className="text-lg md:text-xl">{formatCurrency(ownerWithdrawals, false)}</div>
                    <div className="text-xs text-gray-500 mt-1">↑ Из бизнеса</div>
                  </div>
                  
                  {/* Баланс */}
                  <div className={`bg-gradient-to-br ${ownerStatus.bgGradient} backdrop-blur-sm rounded-xl p-3 md:p-4 border ${ownerStatus.border}`}>
                    <div className="text-xs text-gray-400 mb-1">Баланс</div>
                    <div className={`text-lg md:text-xl ${ownerStatus.textColor}`}>{formatCurrency(Math.abs(ownerBalance), false)}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {ownerBalance > 0 ? '⚖️ Долг бизнеса' : ownerBalance < 0 ? '💰 Прибыль' : '✅ Сбалансировано'}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* AI Hints */}
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="text-yellow-400" size={18} />
            <h3 className="text-sm">AI-подсказки</h3>
          </div>

          {[
            {
              emoji: '💡',
              title: 'Повышенные расходы',
              text: 'Расходы на «Маркетинг» выросли на 34% по сравнению с прошлым месяцем.',
              gradient: 'from-yellow-500/15 to-orange-500/5',
              border: 'border-yellow-500/30',
            },
            {
              emoji: '✅',
              title: 'Хорошая динамика',
              text: 'Выручка по проекту «WebApp 2024» превысила план на 18%.',
              gradient: 'from-green-500/15 to-emerald-500/5',
              border: 'border-green-500/30',
            },
            {
              emoji: '📅',
              title: 'Платёж скоро',
              text: '15 ноября: платёж ООО "ТехПартнёр" на сумму ₽45,000.',
              gradient: 'from-blue-500/15 to-cyan-500/5',
              border: 'border-blue-500/30',
            },
          ].map((hint, index) => (
            <motion.div
              key={hint.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.02, x: 4 }}
            >
              <Card className={`AI_Hint bg-gradient-to-br ${hint.gradient} backdrop-blur-xl border ${hint.border} p-4 hover:shadow-lg transition-all cursor-pointer`}>
                <div className="flex gap-3">
                  <motion.div 
                    animate={{ 
                      scale: [1, 1.1, 1],
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 text-xl"
                  >
                    {hint.emoji}
                  </motion.div>
                  <div>
                    <div className="text-sm mb-1">{hint.title}</div>
                    <p className="text-xs text-gray-400 leading-relaxed">{hint.text}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Right Section - Upcoming Payments */}
        <div className="col-span-12 lg:col-span-4 space-y-4">
          {/* Upcoming Payments */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="Upcoming_Payments bg-white/5 backdrop-blur-xl border-white/10 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Award className="text-purple-400" size={20} />
                <h3>Согласовать оплаты</h3>
              </div>
              <div className="space-y-3">
                {[
                  { name: 'ООО "ТехПартнёр"', date: '15 ноября', amount: formatCurrency(45000, false), daysLeft: 4 },
                  { name: 'Аренда офиса', date: '16 ноября', amount: formatCurrency(120000, false), daysLeft: 5 },
                  { name: 'ИП Иванов А.С.', date: '18 ноября', amount: formatCurrency(28500, false), daysLeft: 7 },
                ].map((payment, index) => (
                  <motion.div
                    key={payment.name}
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-all cursor-pointer border border-white/5 hover:border-pink-500/30"
                  >
                    <div className="flex-1">
                      <div className="text-sm mb-1">{payment.name}</div>
                      <div className="text-xs text-gray-400 flex items-center gap-2">
                        <span>{payment.date}</span>
                        <span className="text-orange-400">• через {payment.daysLeft} дн.</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm">{payment.amount}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}