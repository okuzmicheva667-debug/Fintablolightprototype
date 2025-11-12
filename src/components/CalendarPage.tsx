import { useState } from 'react';
import { ChevronLeft, ChevronRight, List, Calendar as CalendarIcon, Clock, CheckCircle, Sparkles, Plus } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { motion, AnimatePresence } from 'motion/react';
import { formatCurrency } from '../lib/formatCurrency';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { PaymentFormDialog } from './PaymentFormDialog';

type PaymentStatus = 'planned' | 'approved' | 'paid';

type Payment = {
  id: string;
  date: string;
  title: string;
  amount: number;
  status: PaymentStatus;
  category: string;
};

const mockPayments: Payment[] = [
  {
    id: '1',
    date: '2025-11-15',
    title: 'Оплата аренды офиса',
    amount: 45000,
    status: 'approved',
    category: 'Аренда',
  },
  {
    id: '2',
    date: '2025-11-16',
    title: 'Зарплата сотрудникам',
    amount: 320000,
    status: 'planned',
    category: 'ЗП',
  },
  {
    id: '3',
    date: '2025-11-18',
    title: 'Оплата от клиента WebApp',
    amount: 150000,
    status: 'approved',
    category: 'Услуги',
  },
  {
    id: '4',
    date: '2025-11-20',
    title: 'Налоги за октябрь',
    amount: 87500,
    status: 'planned',
    category: 'Налоги',
  },
  {
    id: '5',
    date: '2025-11-05',
    title: 'Оплата хостинга',
    amount: 5000,
    status: 'paid',
    category: 'IT',
  },
  {
    id: '6',
    date: '2025-11-22',
    title: 'Подписка на сервисы',
    amount: 15000,
    status: 'planned',
    category: 'IT',
  },
];

const statusLabels: Record<PaymentStatus, string> = {
  planned: 'Запланирован',
  approved: 'Согласован',
  paid: 'Оплачен',
};

const statusColors: Record<PaymentStatus, string> = {
  planned: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  approved: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  paid: 'bg-green-500/20 text-green-400 border-green-500/30',
};

const statusEmoji: Record<PaymentStatus, string> = {
  planned: '📋',
  approved: '⏳',
  paid: '✅',
};

type Counterparty = {
  id: string;
  name: string;
  inn: string;
  kpp: string;
  contact: string;
  phone: string;
  email: string;
};

const mockCounterparties: Counterparty[] = [
  {
    id: '1',
    name: 'ООО "Бизнес Центр Столица"',
    inn: '7710123456',
    kpp: '771001001',
    contact: 'Петров Петр Петрович',
    phone: '+7 (495) 123-45-67',
    email: 'info@bc-stolica.ru',
  },
  {
    id: '2',
    name: 'ООО "ТехноХост"',
    inn: '7720987654',
    kpp: '772001001',
    contact: 'Сидорова Анна Ивановна',
    phone: '+7 (495) 987-65-43',
    email: 'support@technohost.ru',
  },
  {
    id: '3',
    name: 'ООО "Консалтинг Групп"',
    inn: '7730456789',
    kpp: '773001001',
    contact: 'Иванов Сергей Михайлович',
    phone: '+7 (495) 456-78-90',
    email: 'contact@consulting-group.ru',
  },
  {
    id: '4',
    name: 'ИП Козлов Дмитрий Александрович',
    inn: '770112345678',
    kpp: '',
    contact: 'Козлов Дмитрий Александрович',
    phone: '+7 (926) 111-22-33',
    email: 'kozlov.da@mail.ru',
  },
  {
    id: '5',
    name: 'ООО "Маркетинг Про"',
    inn: '7740234567',
    kpp: '774001001',
    contact: 'Смирнова Елена Владимировна',
    phone: '+7 (495) 234-56-78',
    email: 'hello@marketing-pro.ru',
  },
  {
    id: '6',
    name: 'АО "Софт Разработка"',
    inn: '7750876543',
    kpp: '775001001',
    contact: 'Николаев Алексей Сергеевич',
    phone: '+7 (495) 876-54-32',
    email: 'sales@softdev.ru',
  },
];

export function CalendarPage() {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [currentMonth] = useState('Ноябрь 2025');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="Calendar_Page p-4 md:p-8 pb-24 md:pb-12">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 md:mb-6 gap-4"
      >
        <div>
          <h1 className="text-2xl md:text-3xl mb-1 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
            📅 Календарь платежей
          </h1>
          <p className="text-xs md:text-sm text-gray-400">{mockPayments.length} платежей запланировано</p>
        </div>
        <div className="flex items-center gap-2 md:gap-4 w-full md:w-auto">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 md:flex-none px-4 md:px-5 py-2 md:py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all text-sm md:text-base"
              >
                <Plus size={16} className="md:w-[18px] md:h-[18px]" />
                <span className="hidden sm:inline">Добавить платеж</span>
                <span className="sm:hidden">Добавить</span>
              </motion.button>
            </DialogTrigger>
            <DialogContent className="bg-[#0a0a0f] border-white/10 max-w-[95vw] md:max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-xl md:text-2xl bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                  Новый платеж
                </DialogTitle>
                <DialogDescription className="text-gray-400">
                  Заполните информацию о платеже
                </DialogDescription>
              </DialogHeader>
              
              <PaymentFormDialog onClose={() => setIsDialogOpen(false)} />
            </DialogContent>
          </Dialog>
          
          <div className="View_Toggle flex gap-1 md:gap-2 bg-white/5 backdrop-blur-md border border-white/10 p-1 rounded-xl">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewMode('list')}
              className={`px-3 md:px-5 py-2 rounded-lg transition-all flex items-center gap-1 md:gap-2 text-sm ${
                viewMode === 'list' 
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <List size={16} className="md:w-[18px] md:h-[18px]" />
              <span className="hidden sm:inline">Список</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewMode('calendar')}
              className={`px-3 md:px-5 py-2 rounded-lg transition-all flex items-center gap-1 md:gap-2 text-sm ${
                viewMode === 'calendar' 
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <CalendarIcon size={16} className="md:w-[18px] md:h-[18px]" />
              <span className="hidden sm:inline">Месяц</span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-2 md:gap-4 mb-4 md:mb-6"
      >
        <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/5 backdrop-blur-xl border-blue-500/20 p-3 md:p-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
            <div className="w-full">
              <div className="text-xs text-gray-400 mb-1">📋 <span className="hidden sm:inline">Запланировано</span></div>
              <div className="text-xl md:text-2xl">
                {mockPayments.filter(p => p.status === 'planned').length}
              </div>
            </div>
            <Clock className="text-blue-400 hidden md:block" size={24} />
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-yellow-500/10 to-orange-500/5 backdrop-blur-xl border-yellow-500/20 p-3 md:p-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
            <div className="w-full">
              <div className="text-xs text-gray-400 mb-1">⏳ <span className="hidden sm:inline">Согласовано</span></div>
              <div className="text-xl md:text-2xl">
                {mockPayments.filter(p => p.status === 'approved').length}
              </div>
            </div>
            <CheckCircle className="text-yellow-400 hidden md:block" size={24} />
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 backdrop-blur-xl border-green-500/20 p-3 md:p-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
            <div className="w-full">
              <div className="text-xs text-gray-400 mb-1">✅ <span className="hidden sm:inline">Оплачено</span></div>
              <div className="text-xl md:text-2xl">
                {mockPayments.filter(p => p.status === 'paid').length}
              </div>
            </div>
            <CheckCircle className="text-green-400 hidden md:block" size={24} />
          </div>
        </Card>
      </motion.div>

      <AnimatePresence mode="wait">{viewMode === 'list' ? (
        <motion.div
          key="list"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          className="space-y-4"
        >
          <Card className="bg-white/5 backdrop-blur-xl border-white/10 p-4 md:p-6">
            <div className="flex items-center justify-between mb-4 md:mb-6">
              <h2 className="flex items-center gap-2 text-base md:text-lg">
                <CalendarIcon size={18} className="text-purple-400 md:w-5 md:h-5" />
                <span className="hidden sm:inline">Список платежей</span>
                <span className="sm:hidden">Платежи</span>
              </h2>
              <div className="flex items-center gap-2 md:gap-3">
                <motion.button 
                  whileHover={{ scale: 1.1 }} 
                  whileTap={{ scale: 0.9 }}
                  className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all"
                >
                  <ChevronLeft size={16} className="md:w-[18px] md:h-[18px]" />
                </motion.button>
                <span className="text-xs md:text-sm px-2 md:px-4 py-1.5 md:py-2 bg-white/5 rounded-xl">{currentMonth}</span>
                <motion.button 
                  whileHover={{ scale: 1.1 }} 
                  whileTap={{ scale: 0.9 }}
                  className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all"
                >
                  <ChevronRight size={16} className="md:w-[18px] md:h-[18px]" />
                </motion.button>
              </div>
            </div>

            <div className="Payment_List space-y-2 md:space-y-3">
              {mockPayments.map((payment, index) => (
                <motion.div
                  key={payment.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.01, x: 4 }}
                >
                  <div className="Payment_Item flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 md:p-5 rounded-xl md:rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all cursor-pointer group gap-3">
                    <div className="flex items-center gap-3 md:gap-4 w-full sm:w-auto">
                      <motion.div 
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="Date_Badge w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex flex-col items-center justify-center border border-white/10 shadow-lg flex-shrink-0"
                      >
                        <div className="text-[10px] md:text-xs text-gray-400">
                          {new Date(payment.date).toLocaleDateString('ru-RU', { month: 'short' }).toUpperCase()}
                        </div>
                        <div className="text-base md:text-xl">
                          {new Date(payment.date).getDate()}
                        </div>
                      </motion.div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm md:text-base mb-1 group-hover:text-pink-400 transition-colors truncate">{payment.title}</div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs px-2 py-1 rounded-lg bg-purple-500/20 text-purple-400">
                            {payment.category}
                          </span>
                          <span className="text-xs text-gray-500">
                            {statusEmoji[payment.status]} <span className="hidden sm:inline">{statusLabels[payment.status]}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-2 md:gap-4 w-full sm:w-auto">
                      <div className="text-base md:text-xl">{formatCurrency(payment.amount)}</div>
                      <Badge className={`${statusColors[payment.status]} px-2 md:px-3 py-1 rounded-lg md:rounded-xl text-xs whitespace-nowrap`}>
                        <span className="hidden sm:inline">{statusLabels[payment.status]}</span>
                        <span className="sm:hidden">{statusEmoji[payment.status]}</span>
                      </Badge>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      ) : (
        <motion.div
          key="calendar"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          <Card className="Calendar_View bg-white/5 backdrop-blur-xl border-white/10 p-3 md:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 md:mb-6 gap-3">
              <div className="flex items-center gap-2 md:gap-3">
                <motion.button 
                  whileHover={{ scale: 1.1 }} 
                  whileTap={{ scale: 0.9 }}
                  className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all"
                >
                  <ChevronLeft size={16} className="md:w-[18px] md:h-[18px]" />
                </motion.button>
                <h2 className="px-3 py-1.5 md:px-4 md:py-2 bg-white/5 rounded-xl text-sm md:text-base">{currentMonth}</h2>
                <motion.button 
                  whileHover={{ scale: 1.1 }} 
                  whileTap={{ scale: 0.9 }}
                  className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all"
                >
                  <ChevronRight size={16} className="md:w-[18px] md:h-[18px]" />
                </motion.button>
              </div>
              <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 rounded-xl text-xs md:text-sm">
                Сегодня
              </Button>
            </div>

            <div className="Calendar_Grid">
              <div className="grid grid-cols-7 gap-1 md:gap-2 mb-2">
                {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((day) => (
                  <div key={day} className="text-center p-2 md:p-3 text-xs md:text-sm text-gray-400 bg-white/5 rounded-lg md:rounded-xl">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1 md:gap-2">
                {Array.from({ length: 35 }).map((_, i) => {
                  const day = i - 3;
                  const isCurrentMonth = day >= 1 && day <= 30;
                  const dayPayments = mockPayments.filter(
                    (p) => new Date(p.date).getDate() === day
                  );
                  const hasPayment = dayPayments.length > 0;

                  return (
                    <motion.div
                      key={i}
                      whileHover={isCurrentMonth ? { scale: 1.05, y: -2 } : {}}
                      className={`
                        Calendar_Day min-h-20 md:min-h-28 p-2 md:p-3 rounded-lg md:rounded-2xl transition-all
                        ${isCurrentMonth 
                          ? 'bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 cursor-pointer' 
                          : 'bg-white/[0.02] opacity-30'
                        }
                      `}
                    >
                      {isCurrentMonth && (
                        <>
                          <div className="text-xs md:text-sm mb-1 md:mb-2 text-gray-400">{day}</div>
                          {hasPayment && (
                            <div className="space-y-1">
                              {dayPayments.slice(0, 2).map((payment) => (
                                <motion.div
                                  key={payment.id}
                                  whileHover={{ scale: 1.05 }}
                                  className={`text-[10px] md:text-xs px-1 md:px-2 py-0.5 md:py-1 rounded md:rounded-lg truncate ${
                                    payment.status === 'paid' 
                                      ? 'bg-green-500/20 text-green-400' 
                                      : payment.status === 'approved'
                                      ? 'bg-yellow-500/20 text-yellow-400'
                                      : 'bg-blue-500/20 text-blue-400'
                                  }`}
                                >
                                  <span className="hidden sm:inline">{statusEmoji[payment.status]} {payment.category}</span>
                                  <span className="sm:hidden">{statusEmoji[payment.status]}</span>
                                </motion.div>
                              ))}
                              {dayPayments.length > 2 && (
                                <div className="text-[10px] md:text-xs text-gray-500 px-1 md:px-2">
                                  +{dayPayments.length - 2}
                                </div>
                              )}
                            </div>
                          )}
                        </>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </Card>
        </motion.div>
      )}
      </AnimatePresence>

      {/* AI Hints */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6"
      >
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="text-yellow-400" size={20} />
          <h2 className="text-lg">AI-подсказки</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            {
              emoji: '🔄',
              title: 'Забыли запланировать платеж?',
              text: 'Аренда офиса обычно оплачивается 15-го числа (сентябрь, октябрь). Запланировать на 15 ноября?',
              gradient: 'from-orange-500/15 to-yellow-500/5',
              border: 'border-orange-500/30',
            },
            {
              emoji: '📊',
              title: 'Регулярный платеж',
              text: 'Оплата хостинга каждый месяц 5-го числа. Платеж на ноябрь уже выполнен ✅',
              gradient: 'from-green-500/15 to-emerald-500/5',
              border: 'border-green-500/30',
            },
            {
              emoji: '⚠️',
              title: 'Новая регулярность?',
              text: 'Зарплата последние 3 месяца выплачивается 16-го. Настроить автоматическое напоминание?',
              gradient: 'from-blue-500/15 to-cyan-500/5',
              border: 'border-blue-500/30',
            },
            {
              emoji: '💡',
              title: 'Оптимизация',
              text: 'Налоги обычно 20-го числа. Можно перенести на 25-е для улучшения кэш-фло.',
              gradient: 'from-purple-500/15 to-pink-500/5',
              border: 'border-purple-500/30',
            },
          ].map((hint, index) => (
            <motion.div
              key={hint.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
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
                  <div className="flex-1">
                    <h4 className="text-sm mb-1">{hint.title}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{hint.text}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}