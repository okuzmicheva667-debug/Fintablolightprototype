import { useState } from 'react';
import { Plus, Trash2, ArrowUpRight, ArrowDownLeft, Pencil, ChevronRight, ChevronDown } from 'lucide-react';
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

type ArticleType = 'income' | 'expense';

type Transaction = {
  id: string;
  description: string;
  amount: number;
  categoryId: string;
};

type Category = {
  id: string;
  name: string;
  color: string;
  articleId: string;
};

type Article = {
  id: string;
  name: string;
  type: ArticleType;
  color: string;
};

// Моковые данные
const mockArticles: Article[] = [
  { id: '1', name: 'Продажа услуг', type: 'income', color: 'bg-green-500' },
  { id: '2', name: 'Подписки', type: 'income', color: 'bg-emerald-500' },
  { id: '3', name: 'ФОТ', type: 'expense', color: 'bg-red-500' },
  { id: '4', name: 'Маркетинг', type: 'expense', color: 'bg-purple-500' },
  { id: '5', name: 'IT-инфраструктура', type: 'expense', color: 'bg-blue-500' },
];

const mockCategories: Category[] = [
  { id: 'c1', name: 'Зарплаты разработчиков', color: 'bg-orange-500', articleId: '3' },
  { id: 'c2', name: 'Зарплаты менеджеров', color: 'bg-amber-500', articleId: '3' },
  { id: 'c3', name: 'НДФЛ и взносы', color: 'bg-yellow-500', articleId: '3' },
  { id: 'c4', name: 'Контекстная реклама', color: 'bg-pink-500', articleId: '4' },
  { id: 'c5', name: 'SMM', color: 'bg-fuchsia-500', articleId: '4' },
  { id: 'c6', name: 'Серверы', color: 'bg-cyan-500', articleId: '5' },
  { id: 'c7', name: 'Лицензии ПО', color: 'bg-sky-500', articleId: '5' },
];

const mockTransactions: Transaction[] = [
  { id: 't1', description: 'Зарплата Иванов И.И.', amount: 150000, categoryId: 'c1' },
  { id: 't2', description: 'Зарплата Петров П.П.', amount: 180000, categoryId: 'c1' },
  { id: 't3', description: 'Зарплата Сидоров С.С.', amount: 120000, categoryId: 'c2' },
  { id: 't4', description: 'НДФЛ за октябрь', amount: 65000, categoryId: 'c3' },
  { id: 't5', description: 'Страховые взносы', amount: 90000, categoryId: 'c3' },
  { id: 't6', description: 'Яндекс.Директ', amount: 85000, categoryId: 'c4' },
  { id: 't7', description: 'Google Ads', amount: 120000, categoryId: 'c4' },
  { id: 't8', description: 'Контент-менеджер', amount: 45000, categoryId: 'c5' },
  { id: 't9', description: 'AWS', amount: 60000, categoryId: 'c6' },
  { id: 't10', description: 'MS Office', amount: 15000, categoryId: 'c7' },
  { id: 't11', description: 'Figma', amount: 8000, categoryId: 'c7' },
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

export function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>(mockArticles);
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [expandedArticles, setExpandedArticles] = useState<string[]>([]);
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);

  // Dialog states
  const [isAddingArticle, setIsAddingArticle] = useState(false);
  const [newArticleName, setNewArticleName] = useState('');
  const [newArticleType, setNewArticleType] = useState<ArticleType>('income');
  const [newArticleColor, setNewArticleColor] = useState('bg-green-500');

  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [selectedArticleForCategory, setSelectedArticleForCategory] = useState<string>('');
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryColor, setNewCategoryColor] = useState('bg-orange-500');

  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [editArticleName, setEditArticleName] = useState('');
  const [editArticleType, setEditArticleType] = useState<ArticleType>('income');
  const [editArticleColor, setEditArticleColor] = useState('bg-green-500');

  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [editCategoryName, setEditCategoryName] = useState('');
  const [editCategoryColor, setEditCategoryColor] = useState('bg-orange-500');

  const [deletingArticle, setDeletingArticle] = useState<Article | null>(null);
  const [deletingCategory, setDeletingCategory] = useState<Category | null>(null);

  const incomeArticles = articles.filter((a) => a.type === 'income');
  const expenseArticles = articles.filter((a) => a.type === 'expense');

  const toggleArticle = (articleId: string) => {
    setExpandedArticles((prev) =>
      prev.includes(articleId) ? prev.filter((id) => id !== articleId) : [...prev, articleId]
    );
  };

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId]
    );
  };

  const getCategoriesForArticle = (articleId: string) => {
    return categories.filter((c) => c.articleId === articleId);
  };

  const getTransactionsForCategory = (categoryId: string) => {
    return mockTransactions.filter((t) => t.categoryId === categoryId);
  };

  const getTransactionCount = (articleId: string): number => {
    const articleCategories = categories.filter((c) => c.articleId === articleId);
    let count = 0;
    articleCategories.forEach((cat) => {
      count += mockTransactions.filter((t) => t.categoryId === cat.id).length;
    });
    return count;
  };

  const getCategoryTransactionCount = (categoryId: string): number => {
    return mockTransactions.filter((t) => t.categoryId === categoryId).length;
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

  const getCategoryWord = (count: number): string => {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;

    if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
      return 'категорий';
    }
    if (lastDigit === 1) {
      return 'категория';
    }
    if (lastDigit >= 2 && lastDigit <= 4) {
      return 'категории';
    }
    return 'категорий';
  };

  const getArticleWord = (count: number, type: 'income' | 'expense'): string => {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;

    if (type === 'income') {
      if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
        return 'категорий';
      }
      if (lastDigit === 1) {
        return 'категория';
      }
      if (lastDigit >= 2 && lastDigit <= 4) {
        return 'категории';
      }
      return 'категорий';
    } else {
      if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
        return 'статей';
      }
      if (lastDigit === 1) {
        return 'статья';
      }
      if (lastDigit >= 2 && lastDigit <= 4) {
        return 'статьи';
      }
      return 'статей';
    }
  };

  // Handlers
  const handleAddArticle = () => {
    if (!newArticleName.trim()) return;
    const newArticle: Article = {
      id: String(Date.now()),
      name: newArticleName,
      type: newArticleType,
      color: newArticleColor,
    };
    setArticles([...articles, newArticle]);
    setIsAddingArticle(false);
    setNewArticleName('');
    setNewArticleType('income');
    setNewArticleColor('bg-green-500');
  };

  const handleEditArticle = (article: Article) => {
    setEditingArticle(article);
    setEditArticleName(article.name);
    setEditArticleType(article.type);
    setEditArticleColor(article.color);
  };

  const handleSaveEditArticle = () => {
    if (!editingArticle || !editArticleName.trim()) return;
    setArticles(
      articles.map((a) =>
        a.id === editingArticle.id
          ? { ...a, name: editArticleName, type: editArticleType, color: editArticleColor }
          : a
      )
    );
    setEditingArticle(null);
    setEditArticleName('');
    setEditArticleType('income');
    setEditArticleColor('bg-green-500');
  };

  const handleDeleteArticle = () => {
    if (!deletingArticle) return;
    setArticles(articles.filter((a) => a.id !== deletingArticle.id));
    setCategories(categories.filter((c) => c.articleId !== deletingArticle.id));
    setDeletingArticle(null);
  };

  const handleAddCategory = () => {
    if (!newCategoryName.trim() || !selectedArticleForCategory) return;
    const newCategory: Category = {
      id: String(Date.now()),
      name: newCategoryName,
      color: newCategoryColor,
      articleId: selectedArticleForCategory,
    };
    setCategories([...categories, newCategory]);
    setIsAddingCategory(false);
    setNewCategoryName('');
    setNewCategoryColor('bg-orange-500');
    setSelectedArticleForCategory('');
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setEditCategoryName(category.name);
    setEditCategoryColor(category.color);
  };

  const handleSaveEditCategory = () => {
    if (!editingCategory || !editCategoryName.trim()) return;
    setCategories(
      categories.map((c) =>
        c.id === editingCategory.id
          ? { ...c, name: editCategoryName, color: editCategoryColor }
          : c
      )
    );
    setEditingCategory(null);
    setEditCategoryName('');
    setEditCategoryColor('bg-orange-500');
  };

  const handleDeleteCategory = () => {
    if (!deletingCategory) return;
    setCategories(categories.filter((c) => c.id !== deletingCategory.id));
    setDeletingCategory(null);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount).replace('₽', '').trim() + ' ₽';
  };

  const renderArticleTree = (article: Article, index: number) => {
    const isExpanded = expandedArticles.includes(article.id);
    const articleCategories = getCategoriesForArticle(article.id);

    return (
      <motion.div
        key={article.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 + index * 0.05 }}
      >
        <div className="mb-3">
          {/* Article Header */}
          <div className={`flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-${article.type === 'income' ? 'green' : 'red'}-500/30 transition-all group`}>
            <div className="flex items-center gap-3 flex-1">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => toggleArticle(article.id)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
              </motion.button>
              <motion.div
                whileHover={{ scale: 1.2, rotate: 180 }}
                className={`w-4 h-4 rounded-full ${article.color} shadow-lg`}
              />
              <div className="flex-1">
                <div>{article.name}</div>
                <div className="text-xs text-gray-500">
                  {articleCategories.length} {getCategoryWord(articleCategories.length)}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setSelectedArticleForCategory(article.id);
                  setIsAddingCategory(true);
                }}
                className="h-9 w-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center"
                title="Добавить категорию"
              >
                <Plus size={14} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleEditArticle(article)}
                className="h-9 w-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center"
              >
                <Pencil size={14} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setDeletingArticle(article)}
                className="h-9 w-9 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 flex items-center justify-center"
              >
                <Trash2 size={14} />
              </motion.button>
            </div>
          </div>

          {/* Categories */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="ml-8 mt-2 space-y-2"
              >
                {articleCategories.map((category) => {
                  const isCategoryExpanded = expandedCategories.includes(category.id);
                  const transactions = getTransactionsForCategory(category.id);

                  return (
                    <div key={category.id}>
                      {/* Category Header */}
                      <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all group">
                        <div className="flex items-center gap-3 flex-1">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => toggleCategory(category.id)}
                            className="text-gray-400 hover:text-white transition-colors"
                          >
                            {isCategoryExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                          </motion.button>
                          <div className={`w-3 h-3 rounded-full ${category.color}`} />
                          <div className="flex-1">
                            <div className="text-sm">{category.name}</div>
                            <div className="text-xs text-gray-500">
                              {transactions.length} {getTransactionWord(transactions.length)}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleEditCategory(category)}
                            className="h-8 w-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center"
                          >
                            <Pencil size={12} />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setDeletingCategory(category)}
                            className="h-8 w-8 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 flex items-center justify-center"
                          >
                            <Trash2 size={12} />
                          </motion.button>
                        </div>
                      </div>

                      {/* Transactions (Subcategories) */}
                      <AnimatePresence>
                        {isCategoryExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="ml-8 mt-2 space-y-1"
                          >
                            {transactions.map((transaction) => (
                              <div
                                key={transaction.id}
                                className="flex items-center justify-between p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 transition-all"
                              >
                                <div className="text-xs text-gray-400">{transaction.description}</div>
                                <div className="text-xs">{formatCurrency(transaction.amount)}</div>
                              </div>
                            ))}
                            {transactions.length === 0 && (
                              <div className="text-xs text-gray-500 text-center py-2">
                                Нет транзакций
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
                {articleCategories.length === 0 && (
                  <div className="text-sm text-gray-500 text-center py-4">
                    Нет категорий
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="Articles_Page p-4 md:p-8 pb-24 md:pb-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6"
      >
        <div>
          <h1 className="text-2xl md:text-3xl mb-1 bg-gradient-to-r from-white via-orange-200 to-red-200 bg-clip-text text-transparent">
            📁 Статьи
          </h1>
          <p className="text-xs md:text-sm text-gray-400">
            {incomeArticles.length} {getArticleWord(incomeArticles.length, 'income')} выручки • {expenseArticles.length} {getArticleWord(expenseArticles.length, 'expense')} затрат
          </p>
        </div>
        <Dialog open={isAddingArticle} onOpenChange={setIsAddingArticle}>
          <DialogTrigger asChild>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 md:px-5 py-2 md:py-2.5 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30 transition-all text-sm md:text-base"
            >
              <Plus size={16} className="md:w-[18px] md:h-[18px]" />
              <span className="hidden sm:inline">Добавить статью</span>
              <span className="sm:hidden">Добавить</span>
            </motion.button>
          </DialogTrigger>
          <DialogContent className="bg-[#0a0a0f] border-white/10 sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="text-xl bg-gradient-to-r from-white via-orange-200 to-red-200 bg-clip-text text-transparent">
                Добавить статью
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                Укажите название, тип и цвет новой статьи
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Название статьи</Label>
                <Input
                  id="name"
                  value={newArticleName}
                  onChange={(e) => setNewArticleName(e.target.value)}
                  placeholder="Например: ФОТ"
                  className="bg-white/5 border-white/10 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Тип</Label>
                <Select
                  value={newArticleType}
                  onValueChange={(value) => setNewArticleType(value as ArticleType)}
                >
                  <SelectTrigger className="bg-white/5 border-white/10 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1a1a24] border-white/10">
                    <SelectItem value="income">💰 Категория выручки</SelectItem>
                    <SelectItem value="expense">💸 Статья затрат</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="color">Цвет</Label>
                <Select
                  value={newArticleColor}
                  onValueChange={(value) => setNewArticleColor(value)}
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
                onClick={() => setIsAddingArticle(false)}
                className="flex-1 border-white/10 bg-white/5 hover:bg-white/10 rounded-xl"
              >
                Отмена
              </Button>
              <Button
                onClick={handleAddArticle}
                className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-xl"
              >
                Добавить
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Add Category Dialog */}
      <Dialog open={isAddingCategory} onOpenChange={setIsAddingCategory}>
        <DialogContent className="bg-[#0a0a0f] border-white/10 sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-xl bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
              Добавить категорию
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Укажите название и цвет новой категории
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="category-name">Название категории</Label>
              <Input
                id="category-name"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="Например: Зарплата разработчиков"
                className="bg-white/5 border-white/10 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category-color">Цвет</Label>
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
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl"
            >
              Добавить
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Article Dialog */}
      <Dialog open={!!editingArticle} onOpenChange={(open) => !open && setEditingArticle(null)}>
        <DialogContent className="bg-[#0a0a0f] border-white/10 sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-xl bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
              Редактировать статью
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Измените название, тип или цвет статьи
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Название статьи</Label>
              <Input
                id="edit-name"
                value={editArticleName}
                onChange={(e) => setEditArticleName(e.target.value)}
                className="bg-white/5 border-white/10 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-type">Тип</Label>
              <Select
                value={editArticleType}
                onValueChange={(value) => setEditArticleType(value as ArticleType)}
              >
                <SelectTrigger className="bg-white/5 border-white/10 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#1a1a24] border-white/10">
                  <SelectItem value="income">💰 Категория выручки</SelectItem>
                  <SelectItem value="expense">💸 Статья затрат</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-color">Цвет</Label>
              <Select
                value={editArticleColor}
                onValueChange={(value) => setEditArticleColor(value)}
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
              onClick={() => setEditingArticle(null)}
              className="flex-1 border-white/10 bg-white/5 hover:bg-white/10 rounded-xl"
            >
              Отмена
            </Button>
            <Button
              onClick={handleSaveEditArticle}
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl"
            >
              Сохранить
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Category Dialog */}
      <Dialog open={!!editingCategory} onOpenChange={(open) => !open && setEditingCategory(null)}>
        <DialogContent className="bg-[#0a0a0f] border-white/10 sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-xl bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
              Редактировать категорию
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Измените название или цвет категории
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="edit-cat-name">Название категории</Label>
              <Input
                id="edit-cat-name"
                value={editCategoryName}
                onChange={(e) => setEditCategoryName(e.target.value)}
                className="bg-white/5 border-white/10 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-cat-color">Цвет</Label>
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
              onClick={handleSaveEditCategory}
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl"
            >
              Сохранить
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Article Dialog */}
      <AlertDialog open={!!deletingArticle} onOpenChange={(open) => !open && setDeletingArticle(null)}>
        <AlertDialogContent className="bg-[#0a0a0f] border-white/10">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl bg-gradient-to-r from-white via-red-200 to-orange-200 bg-clip-text text-transparent">
              Вы точно хотите удалить статью?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              {deletingArticle && (
                <>
                  К статье <span className="text-white">"{deletingArticle.name}"</span> относятся{' '}
                  <span className="text-red-400">
                    {getTransactionCount(deletingArticle.id)} {getTransactionWord(getTransactionCount(deletingArticle.id))}
                  </span>
                  .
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
              onClick={handleDeleteArticle}
              className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 rounded-xl"
            >
              Удалить
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Category Dialog */}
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
                  <span className="text-red-400">
                    {getCategoryTransactionCount(deletingCategory.id)} {getTransactionWord(getCategoryTransactionCount(deletingCategory.id))}
                  </span>
                  .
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

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Income Articles */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="Articles_Block bg-white/5 backdrop-blur-xl border-white/10 p-6 hover:border-white/20 transition-all">
            <div className="flex items-center gap-3 mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg"
              >
                <ArrowDownLeft className="text-white" size={22} />
              </motion.div>
              <div>
                <h2 className="text-green-400">💰 Категории выручки</h2>
                <p className="text-sm text-gray-400">{incomeArticles.length} {getArticleWord(incomeArticles.length, 'income')}</p>
              </div>
            </div>

            <div className="Articles_Tree space-y-2">
              <AnimatePresence mode="popLayout">
                {incomeArticles.map((article, index) => renderArticleTree(article, index))}
              </AnimatePresence>
              {incomeArticles.length === 0 && (
                <div className="text-center py-8 text-gray-500 text-sm">
                  Нет категорий выручки
                </div>
              )}
            </div>
          </Card>
        </motion.div>

        {/* Expense Articles */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="Articles_Block bg-white/5 backdrop-blur-xl border-white/10 p-6 hover:border-white/20 transition-all">
            <div className="flex items-center gap-3 mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg"
              >
                <ArrowUpRight className="text-white" size={22} />
              </motion.div>
              <div>
                <h2 className="text-red-400">💸 Статьи затрат</h2>
                <p className="text-sm text-gray-400">{expenseArticles.length} {getArticleWord(expenseArticles.length, 'expense')}</p>
              </div>
            </div>

            <div className="Articles_Tree space-y-2">
              <AnimatePresence mode="popLayout">
                {expenseArticles.map((article, index) => renderArticleTree(article, index))}
              </AnimatePresence>
              {expenseArticles.length === 0 && (
                <div className="text-center py-8 text-gray-500 text-sm">
                  Нет статей затрат
                </div>
              )}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}