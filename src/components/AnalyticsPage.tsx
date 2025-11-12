import { useState, useEffect } from 'react';
import { TrendingUp, Lightbulb, Eye, Calendar, CalendarDays, CalendarRange, Clock, X, ArrowDownUp } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';
import { formatCurrency } from '../lib/formatCurrency';
import { useWindowSize } from '../hooks/useWindowSize';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
  ReferenceLine,
} from 'recharts';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

type PeriodMode = 'month' | 'year';

// Данные по месяцам за год
const yearData = [
  { month: 'Янв', revenue: 950000, expense: 720000, profit: 230000, fot: 320000, marketing: 185000, platform: 120000, contractors: 92000, other: 48000, ownerBalance: 1800000 },
  { month: 'Фев', revenue: 920000, expense: 690000, profit: 230000, fot: 310000, marketing: 178000, platform: 115000, contractors: 88000, other: 45000, ownerBalance: 1570000 },
  { month: 'Мар', revenue: 1150000, expense: 780000, profit: 370000, fot: 350000, marketing: 195000, platform: 125000, contractors: 98000, other: 52000, ownerBalance: 1200000 },
  { month: 'Апр', revenue: 980000, expense: 730000, profit: 250000, fot: 325000, marketing: 180000, platform: 118000, contractors: 90000, other: 47000, ownerBalance: 950000 },
  { month: 'Май', revenue: 1050000, expense: 760000, profit: 290000, fot: 335000, marketing: 188000, platform: 122000, contractors: 95000, other: 50000, ownerBalance: 660000 },
  { month: 'Июн', revenue: 1100000, expense: 790000, profit: 310000, fot: 345000, marketing: 192000, platform: 126000, contractors: 96000, other: 51000, ownerBalance: 350000 },
  { month: 'Июл', revenue: 1020000, expense: 750000, profit: 270000, fot: 330000, marketing: 185000, platform: 120000, contractors: 92000, other: 48000, ownerBalance: 80000 },
  { month: 'Авг', revenue: 890000, expense: 680000, profit: 210000, fot: 315000, marketing: 175000, platform: 112000, contractors: 85000, other: 43000, ownerBalance: -130000 },
  { month: 'Сен', revenue: 1180000, expense: 820000, profit: 360000, fot: 360000, marketing: 200000, platform: 128000, contractors: 100000, other: 52000, ownerBalance: -490000 },
  { month: 'Окт', revenue: 1250000, expense: 850000, profit: 400000, fot: 370000, marketing: 208000, platform: 135000, contractors: 105000, other: 55000, ownerBalance: -890000 },
  { month: 'Ноя', revenue: 1320000, expense: 890000, profit: 430000, fot: 390000, marketing: 215000, platform: 140000, contractors: 110000, other: 58000, ownerBalance: -1320000 },
  { month: 'Дек', revenue: 0, expense: 0, profit: 0, fot: 0, marketing: 0, platform: 0, contractors: 0, other: 0, ownerBalance: 0 },
];

// Структура затрат по категориям
const expenseCategories = [
  {
    id: 'fot',
    name: 'ФОТ',
    color: 'bg-red-500',
    lineColor: '#ef4444',
    gradient: 'from-red-500 to-orange-500',
    subcategories: [
      { name: 'Зарплата сотрудников', percent: 75, color: '#f97316' }, // bg-orange-500
      { name: 'НДФЛ и взносы', percent: 20, color: '#eab308' }, // bg-yellow-500
      { name: 'Премии', percent: 5, color: '#f59e0b' }, // bg-amber-500
    ],
  },
  {
    id: 'marketing',
    name: 'Маркетинг',
    color: 'bg-purple-500',
    lineColor: '#a855f7',
    gradient: 'from-purple-500 to-pink-500',
    subcategories: [
      { name: 'Контекстная реклама', percent: 50, color: '#ec4899' }, // bg-pink-500
      { name: 'SMM и контент', percent: 30, color: '#d946ef' }, // bg-fuchsia-500
      { name: 'Дизайн и креативы', percent: 20, color: '#a855f7' }, // bg-purple-500
    ],
  },
  {
    id: 'platform',
    name: 'IT-инфраструктура',
    color: 'bg-blue-500',
    lineColor: '#3b82f6',
    gradient: 'from-blue-500 to-cyan-500',
    subcategories: [
      { name: 'Хостинг и серверы', percent: 50, color: '#06b6d4' }, // bg-cyan-500
      { name: 'Лицензии ПО', percent: 30, color: '#0ea5e9' }, // bg-sky-500
      { name: 'API и интеграции', percent: 20, color: '#3b82f6' }, // bg-blue-500
    ],
  },
  {
    id: 'contractors',
    name: 'Подрядчики',
    color: 'bg-orange-500',
    lineColor: '#f97316',
    gradient: 'from-orange-500 to-amber-500',
    subcategories: [
      { name: 'Разработка', percent: 60, color: '#f97316' }, // bg-orange-500
      { name: 'Консалтинг', percent: 30, color: '#f59e0b' }, // bg-amber-500
      { name: 'Прочие услуги', percent: 10, color: '#eab308' }, // bg-yellow-500
    ],
  },
  {
    id: 'other',
    name: 'Прочее',
    color: 'bg-gray-500',
    lineColor: '#6b7280',
    gradient: 'from-gray-500 to-slate-500',
    subcategories: [
      { name: 'Аренда офиса', percent: 50, color: '#6b7280' }, // bg-gray-500
      { name: 'Офисные расходы', percent: 30, color: '#64748b' }, // bg-slate-500
      { name: 'Прочее', percent: 20, color: '#71717a' }, // bg-zinc-500
    ],
  },
];

export function AnalyticsPage() {
  const [periodMode, setPeriodMode] = useState<PeriodMode>('month');
  const [selectedMonth, setSelectedMonth] = useState('Ноя');
  const [selectedYear, setSelectedYear] = useState('2025');
  const [detailCategory, setDetailCategory] = useState<typeof expenseCategories[0] | null>(null);
  const [visibleCategories, setVisibleCategories] = useState<string[]>(
    expenseCategories.map(c => c.id)
  );
  
  const { width } = useWindowSize();
  const isMobile = width < 640;

  const toggleCategory = (categoryId: string) => {
    setVisibleCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  // Получение данных за выбранный месяц
  const getMonthData = (month: string) => {
    return yearData.find(d => d.month === month);
  };

  const currentMonthData = getMonthData(periodMode === 'month' ? 'Ноя' : selectedMonth);

  // Подсчет категорий для выбранного месяца
  const getMonthCategories = (monthData: typeof yearData[0] | undefined) => {
    if (!monthData) return [];
    
    const total = monthData.expense;
    return expenseCategories.map(cat => ({
      ...cat,
      amount: monthData[cat.id as keyof typeof monthData] as number,
      percent: Math.round(((monthData[cat.id as keyof typeof monthData] as number) / total) * 100),
    }));
  };

  const monthCategories = getMonthCategories(currentMonthData);

  // Взаиморасчеты с собственником
  const ownerInvestments = 5000000; // Вложения
  const ownerWithdrawals = 3200000; // Выводы
  const ownerBalance = ownerInvestments - ownerWithdrawals; // Баланс
  
  // Фильтрация данных для графиков - убираем месяцы с нулевыми данными
  const filteredYearData = yearData.filter(d => d.revenue > 0 || d.expense > 0);
  
  // Определяем статус и цвет для взаиморасчетов
  const getOwnerBalanceStatus = () => {
    if (ownerBalance > 0) {
      return {
        text: `Бизнес должен собственнику ${formatCurrency(ownerBalance)}`,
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
        text: `Выведено больше, чем вложено: прибыль ${formatCurrency(Math.abs(ownerBalance))}`,
        gradient: 'from-green-500 to-emerald-500',
        bgGradient: 'from-green-500/20 to-emerald-500/10',
        border: 'border-green-500/30',
        textColor: 'text-green-400',
        shadow: 'shadow-[0_0_20px_rgba(34,197,94,0.3)]',
        icon: '🎉'
      };
    }
  };
  
  const ownerStatus = getOwnerBalanceStatus();

  // AI-подсказки
  const aiInsights = [
    {
      type: 'warning',
      text: 'ФОТ составляет 44% расходов — это выше рекомендуемых 35-40%. Рассмотрите оптимизацию.',
      color: 'from-orange-500 to-red-500',
    },
    {
      type: 'success',
      text: 'Расходы на платформу стабильны — хорошо контролируете инфраструктурные затраты.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      type: 'info',
      text: 'Маркетинг занимает 24% — можно увеличить до 30% для ускорения роста.',
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  return (
    <div className="Analytics_Page p-4 md:p-8 pb-24 md:pb-12">
      {/* Header with Period Switcher */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4 md:mb-6 flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl md:text-3xl mb-1 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
            📊 Финансовая аналитика
          </h1>
          <p className="text-xs md:text-sm text-gray-400">Анализ финансовых показателей и трендов</p>
        </div>

        {/* Period Mode Switcher - Icon Based */}
        <TooltipProvider>
          <Card className="bg-white/5 backdrop-blur-xl border-white/10 p-2 flex gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => setPeriodMode('month')}
                  className={`p-2 md:p-3 rounded-xl transition-all ${
                    periodMode === 'month'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <CalendarDays size={18} className="md:w-5 md:h-5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="bg-[#1a1a24] border-white/10">
                <p>Месяц</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => setPeriodMode('year')}
                  className={`p-2 md:p-3 rounded-xl transition-all ${
                    periodMode === 'year'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <CalendarRange size={18} className="md:w-5 md:h-5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="bg-[#1a1a24] border-white/10">
                <p>Год</p>
              </TooltipContent>
            </Tooltip>
          </Card>
        </TooltipProvider>
      </motion.div>

      {/* Current Period / Month View */}
      {(periodMode === 'month') && (
        <>
          {/* Финрезультат */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-4 md:mb-6"
          >
            <Card className="bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-orange-500/5 backdrop-blur-xl border-purple-500/20 p-4 md:p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 md:w-64 h-32 md:h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
                  <div className="flex items-center gap-2">
                    <TrendingUp size={18} className="text-purple-400 md:w-5 md:h-5" />
                    <h2 className="text-purple-400 text-base md:text-lg">Финрезультат</h2>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3">
                    <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                      <SelectTrigger className="w-24 md:w-32 bg-white/10 border-white/20 rounded-xl text-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a1a24] border-white/10">
                        {yearData.map(d => (
                          <SelectItem key={d.month} value={d.month}>{d.month}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select value={selectedYear} onValueChange={setSelectedYear}>
                      <SelectTrigger className="w-20 md:w-28 bg-white/10 border-white/20 rounded-xl text-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a1a24] border-white/10">
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2025">2025</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs md:text-sm text-gray-400 mb-1">Выручка</div>
                    <div className="text-xl md:text-2xl text-green-400">{formatCurrency(currentMonthData?.revenue || 0)}</div>
                  </div>
                  <div>
                    <div className="text-xs md:text-sm text-gray-400 mb-1">Расходы</div>
                    <div className="text-xl md:text-2xl text-red-400">{formatCurrency(currentMonthData?.expense || 0)}</div>
                  </div>
                  <div>
                    <div className="text-xs md:text-sm text-gray-400 mb-1">Прибыль</div>
                    <div className="text-xl md:text-2xl text-purple-400">{formatCurrency(currentMonthData?.profit || 0)}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Рентабельность: {currentMonthData?.revenue ? Math.round((currentMonthData.profit / currentMonthData.revenue) * 100) : 0}%
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Взаиморасчеты с собственником */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-4 md:mb-6"
          >
            <Card className={`Owner_Balance_Card bg-gradient-to-br ${ownerStatus.bgGradient} backdrop-blur-xl border ${ownerStatus.border} p-4 md:p-6 relative overflow-hidden ${ownerStatus.shadow}`}>
              <div className={`absolute top-0 right-0 w-24 md:w-32 h-24 md:h-32 bg-gradient-to-br ${ownerStatus.gradient} opacity-20 rounded-full blur-3xl`}></div>
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2 md:gap-3">
                    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-gradient-to-br ${ownerStatus.gradient} flex items-center justify-center shadow-lg`}>
                      <ArrowDownUp size={20} className="md:w-6 md:h-6" />
                    </div>
                    <div>
                      <h3 className="text-base md:text-lg">Взаиморасчеты</h3>
                      <p className={`text-xs md:text-sm ${ownerStatus.textColor} flex items-center gap-1 mt-1`}>
                        <span>{ownerStatus.icon}</span>
                        <span className="hidden sm:inline">{ownerStatus.text}</span>
                        <span className="sm:hidden">{ownerBalance > 0 ? 'Долг бизнеса' : 'Прибыль'}</span>
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
                  {/* Вложения */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/10">
                    <div className="text-xs text-gray-400 mb-1">Вложения</div>
                    <div className="text-lg md:text-xl">{formatCurrency(ownerInvestments)}</div>
                    <div className="text-xs text-gray-500 mt-1">↓ В бизнес</div>
                  </div>
                  
                  {/* Выводы */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/10">
                    <div className="text-xs text-gray-400 mb-1">Выводы</div>
                    <div className="text-lg md:text-xl">{formatCurrency(ownerWithdrawals)}</div>
                    <div className="text-xs text-gray-500 mt-1">↑ Из бизнеса</div>
                  </div>
                  
                  {/* Баланс */}
                  <div className={`bg-gradient-to-br ${ownerStatus.bgGradient} backdrop-blur-sm rounded-xl p-3 md:p-4 border ${ownerStatus.border}`}>
                    <div className="text-xs text-gray-400 mb-1">Баланс</div>
                    <div className={`text-lg md:text-xl ${ownerStatus.textColor}`}>{formatCurrency(Math.abs(ownerBalance))}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {ownerBalance > 0 ? '⚖️ Долг бизнеса' : ownerBalance < 0 ? '💰 Прибыль' : '✅ Сбалансировано'}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Структура расходов */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-4 md:mb-6"
          >
            <h2 className="mb-4">Структура расходов</h2>
            
            {/* Donut Chart */}
            <Card className="bg-white/5 backdrop-blur-xl border-white/10 p-4 md:p-8 mb-4 md:mb-6">
              <div className="flex items-center justify-center">
                <div className="relative">
                  <ResponsiveContainer width={isMobile ? 300 : 550} height={isMobile ? 300 : 550}>
                    <PieChart>
                      <Pie
                        data={monthCategories.map((cat) => ({
                          name: cat.name,
                          value: cat.amount,
                          percent: cat.percent,
                          color: cat.lineColor,
                        }))}
                        cx="50%"
                        cy="50%"
                        innerRadius={isMobile ? 70 : 140}
                        outerRadius={isMobile ? 110 : 200}
                        paddingAngle={2}
                        dataKey="value"
                        label={({ cx, cy, midAngle, outerRadius, name, percent }) => {
                          if (isMobile) return null; // Hide labels on mobile
                          const RADIAN = Math.PI / 180;
                          const radius = outerRadius + 30;
                          const x = cx + radius * Math.cos(-midAngle * RADIAN);
                          const y = cy + radius * Math.sin(-midAngle * RADIAN);
                          
                          return (
                            <text 
                              x={x} 
                              y={y} 
                              fill="white" 
                              textAnchor={x > cx ? 'start' : 'end'} 
                              dominantBaseline="central"
                              className="text-sm"
                              style={{ fontWeight: 500 }}
                            >
                              {`${name} ${percent}%`}
                            </text>
                          );
                        }}
                        labelLine={isMobile ? false : {
                          stroke: 'rgba(255,255,255,0.3)',
                          strokeWidth: 1.5,
                        }}
                      >
                        {monthCategories.map((cat, index) => (
                          <Cell key={`cell-${index}`} fill={cat.lineColor} />
                        ))}
                      </Pie>
                      <RechartsTooltip
                        contentStyle={{
                          backgroundColor: '#1a1a24',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '12px',
                          padding: '12px',
                        }}
                        formatter={(value: number, name: string, props: any) => [
                          `${formatCurrency(value)} (${props.payload.percent}%)`,
                          name,
                        ]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Центральный текст */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <div className="text-2xl md:text-5xl mb-1 md:mb-3 whitespace-nowrap">{formatCurrency(currentMonthData?.expense || 0)}</div>
                    <div className="text-xs md:text-base text-gray-400 whitespace-nowrap">Всего расходов</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Карточки категорий */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
              {monthCategories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Card
                    className={`backdrop-blur-xl border-white/10 p-5 cursor-pointer transition-all ${
                      detailCategory?.id === category.id
                        ? `bg-gradient-to-r ${category.gradient} border-${category.color.replace('bg-', '')}/50`
                        : 'bg-white/5 hover:border-purple-500/30'
                    }`}
                    onClick={() => setDetailCategory(detailCategory?.id === category.id ? null : category)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-3 h-3 rounded-full ${detailCategory?.id === category.id ? 'bg-white' : category.color}`} />
                      <Eye size={14} className={detailCategory?.id === category.id ? 'text-white' : 'text-gray-500'} />
                    </div>
                    <div className={`mb-2 ${detailCategory?.id === category.id ? 'text-white' : ''}`}>{category.name}</div>
                    <div className={`text-2xl mb-1 ${detailCategory?.id === category.id ? 'text-white' : ''}`}>{formatCurrency(category.amount)}</div>
                    <div className={`text-sm ${detailCategory?.id === category.id ? 'text-white/80' : 'text-gray-400'}`}>{category.percent}% затрат</div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Детализация категории - расшифровка под карточками */}
            <AnimatePresence>
              {detailCategory && 'amount' in detailCategory && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="bg-white/5 backdrop-blur-xl border-white/10 p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-xl mb-1">{detailCategory.name}</h3>
                        <p className="text-sm text-gray-400">Детализация расходов по категории</p>
                      </div>
                      <button
                        onClick={() => setDetailCategory(null)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    {/* Общая сумма категории */}
                    <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-400">Всего расходов</span>
                        <span className={`text-${detailCategory.color.replace('bg-', '')}-400`}>{detailCategory.percent}% от общих затрат</span>
                      </div>
                      <div className="text-3xl">{formatCurrency(detailCategory.amount)}</div>
                    </div>

                    {/* Прогресс-бары подкатегорий */}
                    <div className="space-y-4">
                      <div className="text-sm text-gray-400 mb-3">Распределение по подкатегориям:</div>
                      {detailCategory.subcategories.map((sub, index) => {
                        const subAmount = Math.round((detailCategory.amount * sub.percent) / 100);
                        return (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.08 }}
                            className="space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-3 h-3 rounded-full"
                                  style={{ backgroundColor: sub.color }}
                                />
                                <span className="text-sm">{sub.name}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-sm text-gray-400">{formatCurrency(subAmount)}</span>
                                <span className="text-sm" style={{ color: sub.color }}>
                                  {sub.percent}%
                                </span>
                              </div>
                            </div>
                            {/* Progress bar */}
                            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${sub.percent}%` }}
                                transition={{ duration: 0.6, delay: index * 0.08 + 0.2 }}
                                className="h-full rounded-full"
                                style={{ backgroundColor: sub.color }}
                              />
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* AI Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb size={18} className="text-yellow-400 md:w-5 md:h-5" />
              <h2 className="text-base md:text-lg">AI-анализ структуры затрат</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              {aiInsights.map((insight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  <Card className="bg-white/5 backdrop-blur-xl border-white/10 p-3 md:p-4 relative overflow-hidden">
                    <div className={`absolute top-0 right-0 w-20 md:w-32 h-20 md:h-32 bg-gradient-to-br ${insight.color} opacity-10 rounded-full blur-2xl`}></div>
                    <div className="relative z-10">
                      <p className="text-xs md:text-sm text-gray-300 leading-relaxed">{insight.text}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </>
      )}

      {/* Year View */}
      {periodMode === 'year' && (
        <>
          {/* Динамика по году */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-4 md:mb-6"
          >
            <Card className="bg-white/5 backdrop-blur-xl border-white/10 p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                    <TrendingUp size={20} className="text-white" />
                  </div>
                  <div>
                    <h2>Динамик по году</h2>
                    <p className="text-sm text-gray-400">Выручка и расходы за {selectedYear} год</p>
                  </div>
                </div>
                <Select value={selectedYear} onValueChange={setSelectedYear}>
                  <SelectTrigger className="w-28 bg-white/10 border-white/20 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1a1a24] border-white/10">
                    <SelectItem value="2024">2024</SelectItem>
                    <SelectItem value="2025">2025</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={filteredYearData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                  <XAxis dataKey="month" stroke="#ddd" style={{ fontSize: '13px' }} />
                  <YAxis stroke="#ddd" style={{ fontSize: '13px' }} tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: '#1a1a24',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                    }}
                    formatter={(value: number) => formatCurrency(value)}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#22c55e"
                    strokeWidth={3}
                    dot={{ fill: '#22c55e', r: 4 }}
                    name="Выручка"
                  />
                  <Line
                    type="monotone"
                    dataKey="expense"
                    stroke="#ef4444"
                    strokeWidth={3}
                    dot={{ fill: '#ef4444', r: 4 }}
                    name="Расходы"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          {/* Структура затрат - линейный график */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-4 md:mb-6"
          >
            <Card className="bg-white/5 backdrop-blur-xl border-white/10 p-6">
              <div className="mb-6">
                <h2 className="mb-4">Структура затрат по категориям</h2>
                <div className="flex flex-wrap gap-3">
                  {expenseCategories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => toggleCategory(category.id)}
                      className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
                        visibleCategories.includes(category.id)
                          ? `bg-gradient-to-r ${category.gradient} text-white shadow-lg`
                          : 'bg-white/5 text-gray-400 hover:bg-white/10'
                      }`}
                    >
                      <div className={`w-3 h-3 rounded-full ${category.color}`} />
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={filteredYearData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                  <XAxis dataKey="month" stroke="#ddd" style={{ fontSize: '13px' }} />
                  <YAxis stroke="#ddd" style={{ fontSize: '13px' }} tickFormatter={(value) => `${(value / 1000)}k`} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: '#1a1a24',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                    }}
                    formatter={(value: number) => formatCurrency(value)}
                  />
                  <Legend />
                  {expenseCategories.map(category => (
                    visibleCategories.includes(category.id) && (
                      <Line
                        key={category.id}
                        type="monotone"
                        dataKey={category.id}
                        stroke={category.lineColor}
                        strokeWidth={2.5}
                        dot={{ fill: category.lineColor, r: 3 }}
                        name={category.name}
                      />
                    )
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          {/* Взаиморасчеты с собственником - график */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="bg-white/5 backdrop-blur-xl border-white/10 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <ArrowDownUp size={20} className="text-white" />
                </div>
                <div>
                  <h2>Взаиморасчеты с собственником</h2>
                  <p className="text-sm text-gray-400">Динамика долга/прибыли за {selectedYear} год</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={filteredYearData}>
                  <defs>
                    <linearGradient id="colorOwnerPositive" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorOwnerNegative" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                  <XAxis dataKey="month" stroke="#ddd" style={{ fontSize: '13px' }} />
                  <YAxis stroke="#ddd" style={{ fontSize: '13px' }} tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: '#1a1a24',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                    }}
                    formatter={(value: number) => [
                      formatCurrency(Math.abs(value as number)),
                      value > 0 ? 'Бизнес должен' : 'Прибыль выведена'
                    ]}
                  />
                  <ReferenceLine y={0} stroke="#888" strokeDasharray="3 3" />
                  
                  {/* Положительная область (красная) - бизнес должен */}
                  <Area
                    type="monotone"
                    dataKey={(item: any) => item.ownerBalance >= 0 ? item.ownerBalance : null}
                    stroke="#ef4444"
                    strokeWidth={3}
                    fill="url(#colorOwnerPositive)"
                    fillOpacity={1}
                    connectNulls={false}
                  />
                  
                  {/* Отрицательная область (зеленая) - прибыль выведена */}
                  <Area
                    type="monotone"
                    dataKey={(item: any) => item.ownerBalance < 0 ? item.ownerBalance : null}
                    stroke="#22c55e"
                    strokeWidth={3}
                    fill="url(#colorOwnerNegative)"
                    fillOpacity={1}
                    connectNulls={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
              
              {/* Легенда */}
              <div className="mt-4 flex items-center justify-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-sm text-gray-400">Бизнес должен собственнику</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-sm text-gray-400">Прибыль выведена</span>
                </div>
              </div>
            </Card>
          </motion.div>
        </>
      )}
    </div>
  );
}