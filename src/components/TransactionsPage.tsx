import { useState } from 'react';
import { Plus, Search, Filter, ArrowUpRight, ArrowDownLeft, Download, Calendar, Tag } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { motion, AnimatePresence } from 'motion/react';
import { formatCurrency } from '../lib/formatCurrency';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

type Transaction = {
  id: string;
  date: string;
  type: 'income' | 'expense';
  category: string;
  counterparty: string;
  amount: number;
  wallet: string;
  project: string;
  selfTransfer: boolean;
};

const mockTransactions: Transaction[] = [
  {
    id: '1',
    date: '2025-11-11',
    type: 'income',
    category: 'Услуги разработки',
    counterparty: 'ООО "ТехКлиент"',
    amount: 150000,
    wallet: 'Расчётный счёт',
    project: 'WebApp 2024',
    selfTransfer: false,
  },
  {
    id: '2',
    date: '2025-11-10',
    type: 'expense',
    category: 'Аренда офиса',
    counterparty: 'ООО "БизнесЦентр"',
    amount: 45000,
    wallet: 'Расчётный счёт',
    project: 'Общие расходы',
    selfTransfer: false,
  },
  {
    id: '3',
    date: '2025-11-10',
    type: 'expense',
    category: 'Маркетинг',
    counterparty: 'Google Ads',
    amount: 25000,
    wallet: 'Корпоративная карта',
    project: 'Маркетинг Q4',
    selfTransfer: false,
  },
  {
    id: '4',
    date: '2025-11-09',
    type: 'income',
    category: 'Консалтинг',
    counterparty: 'ИП Иванов',
    amount: 60000,
    wallet: 'Расчётный счёт',
    project: 'Консалтинг',
    selfTransfer: false,
  },
  {
    id: '5',
    date: '2025-11-09',
    type: 'expense',
    category: 'Перевод',
    counterparty: 'Личный счёт',
    amount: 30000,
    wallet: 'Расчётный счёт',
    project: '-',
    selfTransfer: true,
  },
  {
    id: '6',
    date: '2025-11-08',
    type: 'income',
    category: 'Услуги разработки',
    counterparty: 'ИП Петров',
    amount: 75000,
    wallet: 'Расчётный счёт',
    project: 'MobileApp 2025',
    selfTransfer: false,
  },
];

export function TransactionsPage() {
  const [transactions] = useState<Transaction[]>(mockTransactions);
  const [filterType, setFilterType] = useState<string>('all');
  const [selectedTx, setSelectedTx] = useState<string | null>(null);

  const filteredTransactions = transactions.filter((tx) => {
    if (filterType === 'all') return true;
    return tx.type === filterType;
  });

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="Transactions_Page p-4 md:p-8 pb-24 md:pb-12">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6"
      >
        <div>
          <h1 className="text-2xl md:text-3xl mb-1 bg-gradient-to-r from-white via-blue-200 to-cyan-200 bg-clip-text text-transparent">
            💳 Транзакции
          </h1>
          <p className="text-xs md:text-sm text-gray-400">{filteredTransactions.length} операций</p>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button variant="outline" className="border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-pink-500/30 rounded-xl text-sm md:text-base px-3 md:px-4">
              <Download size={16} className="md:w-[18px] md:h-[18px] md:mr-2" />
              <span className="hidden md:inline">Экспорт</span>
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 rounded-xl shadow-lg shadow-blue-500/30 text-sm md:text-base px-3 md:px-4">
              <Plus size={16} className="md:w-[18px] md:h-[18px] md:mr-2" />
              <span className="hidden sm:inline">Добавить</span>
              <span className="sm:hidden">+</span>
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-6"
      >
        <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 backdrop-blur-xl border-green-500/20 p-4 hover:border-green-500/40 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-400 mb-1">💰 Доходы</div>
              <div className="text-2xl text-green-400">+{formatCurrency(totalIncome)}</div>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg">
              <ArrowDownLeft size={20} />
            </div>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-red-500/10 to-orange-500/5 backdrop-blur-xl border-red-500/20 p-4 hover:border-red-500/40 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-400 mb-1">💸 Расходы</div>
              <div className="text-2xl text-red-400">-{formatCurrency(totalExpense)}</div>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg">
              <ArrowUpRight size={20} />
            </div>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/5 backdrop-blur-xl border-purple-500/20 p-4 hover:border-purple-500/40 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-400 mb-1">📊 Баланс</div>
              <div className="text-2xl text-purple-400">{formatCurrency(totalIncome - totalExpense)}</div>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
              <Tag size={20} />
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="Tx_Filters bg-white/5 backdrop-blur-xl border-white/10 p-3 md:p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-2 md:gap-3">
            <div className="relative md:col-span-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Поиск..."
                className="w-full h-10 md:h-11 bg-white/5 border border-white/10 rounded-xl px-10 text-sm focus:outline-none focus:border-blue-500/50 focus:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all"
              />
            </div>

            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="bg-white/5 border-white/10 h-10 md:h-11 rounded-xl hover:border-blue-500/30 transition-all">
                <SelectValue placeholder="Тип операции" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все операции</SelectItem>
                <SelectItem value="income">💰 Доходы</SelectItem>
                <SelectItem value="expense">💸 Расходы</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="bg-white/5 border-white/10 h-10 md:h-11 rounded-xl hover:border-blue-500/30 transition-all">
                <SelectValue placeholder="Категория" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все категории</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="bg-white/5 border-white/10 h-10 md:h-11 rounded-xl hover:border-blue-500/30 transition-all">
                <SelectValue placeholder="Проект" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все проекты</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 hover:border-blue-500/30 rounded-xl h-10 md:h-11">
              <Filter size={18} className="md:mr-2" />
              <span className="hidden md:inline">Фильтры</span>
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="Tx_Table bg-white/5 backdrop-blur-xl border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="text-left p-4 text-sm text-gray-400">Дата</th>
                  <th className="text-left p-4 text-sm text-gray-400">Тип</th>
                  <th className="text-left p-4 text-sm text-gray-400">Категория</th>
                  <th className="text-left p-4 text-sm text-gray-400">Контрагент</th>
                  <th className="text-right p-4 text-sm text-gray-400">Сумма</th>
                  <th className="text-left p-4 text-sm text-gray-400">Кошелёк</th>
                  <th className="text-left p-4 text-sm text-gray-400">Проект</th>
                  <th className="text-center p-4 text-sm text-gray-400">Себе</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredTransactions.map((tx, index) => (
                    <motion.tr
                      key={tx.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => setSelectedTx(selectedTx === tx.id ? null : tx.id)}
                      className={`
                        Tx_Row border-b border-white/5 hover:bg-white/10 transition-all cursor-pointer
                        ${selectedTx === tx.id ? 'bg-blue-500/10' : ''}
                      `}
                    >
                      <td className="p-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-gray-400" />
                          {new Date(tx.date).toLocaleDateString('ru-RU')}
                        </div>
                      </td>
                      <td className="p-4">
                        <motion.div 
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className="flex items-center gap-2"
                        >
                          {tx.type === 'income' ? (
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg">
                              <ArrowDownLeft className="text-white" size={16} />
                            </div>
                          ) : (
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg">
                              <ArrowUpRight className="text-white" size={16} />
                            </div>
                          )}
                        </motion.div>
                      </td>
                      <td className="p-4 text-sm">
                        <div className="px-3 py-1 rounded-lg bg-white/5 inline-block">{tx.category}</div>
                      </td>
                      <td className="p-4 text-sm text-gray-300">{tx.counterparty}</td>
                      <td className={`p-4 text-sm text-right ${tx.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          className="inline-block"
                        >
                          {tx.type === 'income' ? '+' : '-'}₽{formatCurrency(tx.amount)}
                        </motion.div>
                      </td>
                      <td className="p-4 text-sm text-gray-400">{tx.wallet}</td>
                      <td className="p-4 text-sm">
                        <div className="px-3 py-1 rounded-lg bg-purple-500/10 text-purple-400 inline-block text-xs">
                          {tx.project}
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        <Checkbox checked={tx.selfTransfer} disabled />
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}