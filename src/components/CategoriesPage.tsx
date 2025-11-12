import { useState } from 'react';
import { Plus, Trash2, ArrowUpRight, ArrowDownLeft, Pencil } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { motion, AnimatePresence } from 'motion/react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

type CategoryType = 'income' | 'expense';

type Category = {
  id: string;
  name: string;
  type: CategoryType;
  color: string;
};

type Transaction = {
  id: string;
  category: string;
};

const mockCategories: Category[] = [
  { id: '1', name: 'Услуги разработки', type: 'income', color: 'bg-green-500' },
  { id: '2', name: 'Консалтинг', type: 'income', color: 'bg-emerald-500' },
  { id: '3', name: 'Лицензии', type: 'income', color: 'bg-teal-500' },
  { id: '4', name: 'Аренда офиса', type: 'expense', color: 'bg-red-500' },
  { id: '5', name: 'Зарплата', type: 'expense', color: 'bg-orange-500' },
  { id: '6', name: 'Маркетинг', type: 'expense', color: 'bg-purple-500' },
  { id: '7', name: 'IT-инфраструктура', type: 'expense', color: 'bg-blue-500' },
  { id: '8', name: 'Налоги', type: 'expense', color: 'bg-pink-500' },
];

// Моковые транзакции для подсчета
const mockTransactions: Transaction[] = [
  { id: '1', category: 'Услуги разработки' },
  { id: '2', category: 'Аренда офиса' },
  { id: '3', category: 'Зарплата' },
  { id: '4', category: 'Зарплата' },
  { id: '5', category: 'Зарплата' },
  { id: '6', category: 'Маркетинг' },
  { id: '7', category: 'IT-инфраструктура' },
  { id: '8', category: 'Налоги' },
  { id: '9', category: 'Консалтинг' },
  { id: '10', category: 'Консалтинг' },
  { id: '11', category: 'Услуги разработки' },
  { id: '12', category: 'Услуги разработки' },
];

const colorOptions = [
  { value: 'bg-green-500', label: 'Зеленый', preview: '#22c55e' },
  { value: 'bg-emerald-500', label: 'Изумрудный', preview: '#10b981' },
  { value: 'bg-teal-500', label: 'Бирюзовый', preview: '#14b8a6' },
  { value: 'bg-cyan-500', label: 'Голубой', preview: '#06b6d4' },
  { value: 'bg-sky-500', label: 'Небесный', preview: '#0ea5e9' },
  { value: 'bg-blue-500', label: 'Синий', preview: '#3b82f6' },
  { value: 'bg-indigo-500', label: 'Индиго', preview: '#6366f1' },
  { value: 'bg-violet-500', label: 'Фиолетовый', preview: '#8b5cf6' },
  { value: 'bg-purple-500', label: 'Пурпурный', preview: '#a855f7' },
  { value: 'bg-fuchsia-500', label: 'Фуксия', preview: '#d946ef' },
  { value: 'bg-pink-500', label: 'Розовый', preview: '#ec4899' },
  { value: 'bg-rose-500', label: 'Роза', preview: '#f43f5e' },
  { value: 'bg-red-500', label: 'Красный', preview: '#ef4444' },
  { value: 'bg-orange-500', label: 'Оранжевый', preview: '#f97316' },
  { value: 'bg-amber-500', label: 'Янтарный', preview: '#f59e0b' },
  { value: 'bg-yellow-500', label: 'Желтый', preview: '#eab308' },
  { value: 'bg-lime-500', label: 'Лайм', preview: '#84cc16' },
  { value: 'bg-slate-500', label: 'Серый', preview: '#64748b' },
  { value: 'bg-gray-500', label: 'Темно-серый', preview: '#6b7280' },
  { value: 'bg-zinc-500', label: 'Цинк', preview: '#71717a' },
  { value: 'bg-neutral-500', label: 'Нейтральный', preview: '#737373' },
  { value: 'bg-stone-500', label: 'Каменный', preview: '#78716c' },
];

export function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryType, setNewCategoryType] = useState<CategoryType>('income');
  const [newCategoryColor, setNewCategoryColor] = useState('bg-green-500');

  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [editCategoryName, setEditCategoryName] = useState('');
  const [editCategoryType, setEditCategoryType] = useState<CategoryType>('income');
  const [editCategoryColor, setEditCategoryColor] = useState('bg-green-500');

  const [deletingCategory, setDeletingCategory] = useState<Category | null>(null);

  const incomeCategories = categories.filter((c) => c.type === 'income');
  const expenseCategories = categories.filter((c) => c.type === 'expense');

  const getTransactionCount = (categoryName: string): number => {
    return mockTransactions.filter((t) => t.category === categoryName).length;
  };

  const getTransactionWord = (count: number): string => {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;

    if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
      return 'транзакций';
    }

    if (lastDigit === 1) {
      return 'транзакция';
    }

    if (lastDigit >= 2 && lastDigit <= 4) {
      return 'транзакции';
    }

    return 'транзакций';
  };

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) return;
    
    const newCategory: Category = {
      id: String(Date.now()),
      name: newCategoryName,
      type: newCategoryType,
      color: newCategoryColor,
    };
    setCategories([...categories, newCategory]);
    setIsAddingCategory(false);
    setNewCategoryName('');
    setNewCategoryType('income');
    setNewCategoryColor('bg-green-500');
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setEditCategoryName(category.name);
    setEditCategoryType(category.type);
    setEditCategoryColor(category.color);
  };

  const handleSaveEdit = () => {
    if (!editingCategory || !editCategoryName.trim()) return;

    setCategories(
      categories.map((c) =>
        c.id === editingCategory.id
          ? { ...c, name: editCategoryName, type: editCategoryType, color: editCategoryColor }
          : c
      )
    );
    setEditingCategory(null);
    setEditCategoryName('');
    setEditCategoryType('income');
    setEditCategoryColor('bg-green-500');
  };

  const handleDeleteCategory = () => {
    if (!deletingCategory) return;
    setCategories(categories.filter((c) => c.id !== deletingCategory.id));
    setDeletingCategory(null);
  };

  const renderCategoryRow = (category: Category, index: number) => (
    <motion.div
      key={category.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: category.type === 'income' ? -20 : 20 }}
      transition={{ delay: 0.2 + index * 0.05 }}
      whileHover={{ x: 4, scale: 1.01 }}
    >
      <div className={`Category_Row flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-${category.type === 'income' ? 'green' : 'red'}-500/30 transition-all group cursor-pointer`}>
        <div className="flex items-center gap-3 flex-1">
          <motion.div 
            whileHover={{ scale: 1.2, rotate: 180 }}
            className={`w-4 h-4 rounded-full ${category.color} shadow-lg`}
          />
          <div className="flex-1">
            <div className="text-sm">{category.name}</div>
          </div>
        </div>
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleEditCategory(category)}
            className="h-9 w-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center"
          >
            <Pencil size={14} />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setDeletingCategory(category)}
            className="h-9 w-9 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 flex items-center justify-center"
          >
            <Trash2 size={14} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="Categories_Page p-4 md:p-8 pb-24 md:pb-12">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <div>
          <h1 className="text-3xl mb-1 bg-gradient-to-r from-white via-orange-200 to-red-200 bg-clip-text text-transparent">
            📁 Категории
          </h1>
          <p className="text-sm text-gray-400">
            {incomeCategories.length} доходных • {expenseCategories.length} расходных
          </p>
        </div>
        <Dialog open={isAddingCategory} onOpenChange={setIsAddingCategory}>
          <DialogTrigger asChild>
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2.5 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-xl flex items-center gap-2 shadow-lg shadow-orange-500/30 transition-all"
            >
              <Plus size={18} />
              Добавить категорию
            </motion.button>
          </DialogTrigger>
          <DialogContent className="bg-[#0a0a0f] border-white/10 sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="text-xl bg-gradient-to-r from-white via-orange-200 to-red-200 bg-clip-text text-transparent">
                Добавить категорию
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                Укажите название, тип и цвет новой категории
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Название категории</Label>
                <Input
                  id="name"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Например: Услуги"
                  className="bg-white/5 border-white/10 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Тип категории</Label>
                <Select
                  value={newCategoryType}
                  onValueChange={(value) => setNewCategoryType(value as CategoryType)}
                >
                  <SelectTrigger className="bg-white/5 border-white/10 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1a1a24] border-white/10">
                    <SelectItem value="income">💰 Доход</SelectItem>
                    <SelectItem value="expense">💸 Расход</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="color">Цвет</Label>
                <Select
                  value={newCategoryColor}
                  onValueChange={(value) => setNewCategoryColor(value)}
                >
                  <SelectTrigger className="bg-white/5 border-white/10 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1a1a24] border-white/10">
                    {colorOptions.map((color) => (
                      <SelectItem key={color.value} value={color.value}>
                        <div className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded-full ${color.value}`} />
                          {color.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button
                variant="outline"
                onClick={() => setIsAddingCategory(false)}
                className="flex-1 border-white/10 bg-white/5 hover:bg-white/10 rounded-xl"
              >
                Отмена
              </Button>
              <Button
                onClick={handleAddCategory}
                className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-xl"
              >
                Добавить
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Edit Category Dialog */}
      <Dialog open={!!editingCategory} onOpenChange={(open) => !open && setEditingCategory(null)}>
        <DialogContent className="bg-[#0a0a0f] border-white/10 sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-xl bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
              Редактировать категорию
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Измените название, тип или цвет категории
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Название категории</Label>
              <Input
                id="edit-name"
                value={editCategoryName}
                onChange={(e) => setEditCategoryName(e.target.value)}
                placeholder="Например: Услуги"
                className="bg-white/5 border-white/10 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-type">Тип категории</Label>
              <Select
                value={editCategoryType}
                onValueChange={(value) => setEditCategoryType(value as CategoryType)}
              >
                <SelectTrigger className="bg-white/5 border-white/10 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#1a1a24] border-white/10">
                  <SelectItem value="income">💰 Доход</SelectItem>
                  <SelectItem value="expense">💸 Расход</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-color">Цвет</Label>
              <Select
                value={editCategoryColor}
                onValueChange={(value) => setEditCategoryColor(value)}
              >
                <SelectTrigger className="bg-white/5 border-white/10 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#1a1a24] border-white/10">
                  {colorOptions.map((color) => (
                    <SelectItem key={color.value} value={color.value}>
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded-full ${color.value}`} />
                        {color.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <Button
              variant="outline"
              onClick={() => setEditingCategory(null)}
              className="flex-1 border-white/10 bg-white/5 hover:bg-white/10 rounded-xl"
            >
              Отмена
            </Button>
            <Button
              onClick={handleSaveEdit}
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl"
            >
              Сохранить
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletingCategory} onOpenChange={(open) => !open && setDeletingCategory(null)}>
        <AlertDialogContent className="bg-[#0a0a0f] border-white/10">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl bg-gradient-to-r from-white via-red-200 to-orange-200 bg-clip-text text-transparent">
              Вы точно хотите удалить категорию?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              {deletingCategory && (
                <>
                  К категории <span className="text-white">"{deletingCategory.name}"</span> относятся{' '}
                  <span className="text-red-400">{getTransactionCount(deletingCategory.name)} {getTransactionWord(getTransactionCount(deletingCategory.name))}</span>.
                  <br />
                  <br />
                  Это действие нельзя отменить.
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-white/10 bg-white/5 hover:bg-white/10 rounded-xl">
              Отмена
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteCategory}
              className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 rounded-xl"
            >
              Удалить
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="grid grid-cols-2 gap-6">
        {/* Income Categories */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="Categories_Block bg-white/5 backdrop-blur-xl border-white/10 p-6 hover:border-white/20 transition-all">
            <div className="flex items-center gap-3 mb-6">
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg"
              >
                <ArrowDownLeft className="text-white" size={22} />
              </motion.div>
              <div>
                <h2 className="text-green-400">💰 Доходы</h2>
                <p className="text-sm text-gray-400">{incomeCategories.length} категорий</p>
              </div>
            </div>

            <div className="Categories_Table space-y-2">
              <AnimatePresence mode="popLayout">
                {incomeCategories.map((category, index) => renderCategoryRow(category, index))}
              </AnimatePresence>
              {incomeCategories.length === 0 && (
                <div className="text-center py-8 text-gray-500 text-sm">
                  Нет категорий доходов
                </div>
              )}
            </div>
          </Card>
        </motion.div>

        {/* Expense Categories */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="Categories_Block bg-white/5 backdrop-blur-xl border-white/10 p-6 hover:border-white/20 transition-all">
            <div className="flex items-center gap-3 mb-6">
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg"
              >
                <ArrowUpRight className="text-white" size={22} />
              </motion.div>
              <div>
                <h2 className="text-red-400">💸 Расходы</h2>
                <p className="text-sm text-gray-400">{expenseCategories.length} категорий</p>
              </div>
            </div>

            <div className="Categories_Table space-y-2">
              <AnimatePresence mode="popLayout">
                {expenseCategories.map((category, index) => renderCategoryRow(category, index))}
              </AnimatePresence>
              {expenseCategories.length === 0 && (
                <div className="text-center py-8 text-gray-500 text-sm">
                  Нет категорий расходов
                </div>
              )}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}