import { Save, Plus, Trash2, Shield, Sparkles, Wallet as WalletIcon, Building, Sun, Moon } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { motion } from 'motion/react';
import { useTheme } from './ThemeContext';
import { formatCurrency } from '../lib/formatCurrency';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

type Wallet = {
  id: string;
  name: string;
  isOwn: boolean;
  balance?: number;
};

const mockWallets: Wallet[] = [
  { id: '1', name: 'Расчётный счёт', isOwn: true, balance: 245680 },
  { id: '2', name: 'Корпоративная карта', isOwn: true, balance: 85000 },
  { id: '3', name: 'Личный счёт', isOwn: false, balance: 120000 },
  { id: '4', name: 'Резервный счёт', isOwn: true, balance: 500000 },
];

export function SettingsPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="Settings_Page p-4 md:p-8 pb-24 md:pb-12 max-w-7xl">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl mb-1 bg-gradient-to-r from-white via-emerald-200 to-teal-200 bg-clip-text text-transparent">
          ⚙️ Настройки
        </h1>
        <p className="text-sm text-gray-400">Управление системой и интеграциями</p>
      </motion.div>

      <div className="space-y-6">
        {/* Base Currency */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="Settings_Block bg-white/5 backdrop-blur-xl border-white/10 p-6 hover:border-white/20 transition-all">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg">
                  {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
                </div>
                <div>
                  <h2>🎨 Оформление</h2>
                  <p className="text-xs text-gray-500">Выберите тему интерфейса</p>
                </div>
              </div>
              <motion.div 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                onClick={toggleTheme}
                className="cursor-pointer"
              >
                <div className={`flex items-center gap-2 px-5 py-3 rounded-xl ${
                  theme === 'dark' 
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white' 
                    : 'bg-gradient-to-r from-amber-400 to-orange-500 text-white'
                } shadow-lg transition-all`}>
                  {theme === 'dark' ? (
                    <>
                      <Moon size={18} />
                      <span>Темная</span>
                    </>
                  ) : (
                    <>
                      <Sun size={18} />
                      <span>Светлая</span>
                    </>
                  )}
                </div>
              </motion.div>
            </div>
          </Card>
        </motion.div>

        {/* Currency Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <Card className="Settings_Block bg-white/5 backdrop-blur-xl border-white/10 p-6 hover:border-white/20 transition-all">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                💱
              </div>
              <h2>Базовая валюта</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="currency" className="text-sm text-gray-400 mb-2 block">Основная валюта</Label>
                <Select defaultValue="rub">
                  <SelectTrigger id="currency" className="bg-white/5 border-white/10 h-12 rounded-xl hover:border-blue-500/30 transition-all">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rub">₽ Российский рубль (RUB)</SelectItem>
                    <SelectItem value="usd">$ Доллар США (USD)</SelectItem>
                    <SelectItem value="eur">€ Евро (EUR)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="date-format" className="text-sm text-gray-400 mb-2 block">Формат даты</Label>
                <Select defaultValue="dd.mm.yyyy">
                  <SelectTrigger id="date-format" className="bg-white/5 border-white/10 h-12 rounded-xl hover:border-blue-500/30 transition-all">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dd.mm.yyyy">ДД.ММ.ГГГГ</SelectItem>
                    <SelectItem value="mm/dd/yyyy">ММ/ДД/ГГГГ</SelectItem>
                    <SelectItem value="yyyy-mm-dd">ГГГГ-ММ-ДД</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Wallets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="Settings_Block bg-white/5 backdrop-blur-xl border-white/10 p-6 hover:border-white/20 transition-all">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                  <WalletIcon size={20} />
                </div>
                <div>
                  <h2>💳 Кошельки и счета</h2>
                  <p className="text-xs text-gray-500">{mockWallets.length} счетов подключено</p>
                </div>
              </div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 rounded-xl">
                  <Plus size={18} className="mr-2" />
                  Добавить
                </Button>
              </motion.div>
            </div>

            <div className="Wallets_List space-y-3">
              {mockWallets.map((wallet, index) => (
                <motion.div
                  key={wallet.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  whileHover={{ x: 4 }}
                >
                  <div className="Wallet_Item flex items-center justify-between p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-purple-500/30 transition-all group">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center text-xl">
                        🏦
                      </div>
                      <div className="flex-1">
                        <Input
                          defaultValue={wallet.name}
                          className="bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 p-0 h-auto text-base mb-1"
                        />
                        {wallet.balance && (
                          <div className="text-sm text-gray-400">
                            Баланс: ₽{formatCurrency(wallet.balance)}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5">
                        <Checkbox id={`wallet-${wallet.id}`} defaultChecked={wallet.isOwn} />
                        <Label htmlFor={`wallet-${wallet.id}`} className="text-sm text-gray-400 cursor-pointer whitespace-nowrap">
                          Мой счёт
                        </Label>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="opacity-0 group-hover:opacity-100 w-10 h-10 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 flex items-center justify-center transition-all"
                      >
                        <Trash2 size={16} />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Company Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="Settings_Block bg-white/5 backdrop-blur-xl border-white/10 p-6 hover:border-white/20 transition-all">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg">
                <Building size={20} />
              </div>
              <div>
                <h2>🏢 Мои реквизиты</h2>
                <p className="text-xs text-gray-500">Информация о компании</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="company-name" className="text-sm text-gray-400 mb-2 block">Название организации</Label>
                <Input
                  id="company-name"
                  defaultValue="ООО ФинТабло"
                  className="bg-white/5 border-white/10 h-12 rounded-xl hover:border-orange-500/30 focus:border-orange-500/50 transition-all"
                />
              </div>
              <div>
                <Label htmlFor="inn" className="text-sm text-gray-400 mb-2 block">ИНН</Label>
                <Input
                  id="inn"
                  defaultValue="7701234567"
                  className="bg-white/5 border-white/10 h-12 rounded-xl hover:border-orange-500/30 focus:border-orange-500/50 transition-all"
                />
              </div>
              <div>
                <Label htmlFor="kpp" className="text-sm text-gray-400 mb-2 block">КПП</Label>
                <Input
                  id="kpp"
                  defaultValue="770101001"
                  className="bg-white/5 border-white/10 h-12 rounded-xl hover:border-orange-500/30 focus:border-orange-500/50 transition-all"
                />
              </div>
              <div>
                <Label htmlFor="ogrn" className="text-sm text-gray-400 mb-2 block">ОГРН</Label>
                <Input
                  id="ogrn"
                  defaultValue="1234567890123"
                  className="bg-white/5 border-white/10 h-12 rounded-xl hover:border-orange-500/30 focus:border-orange-500/50 transition-all"
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="address" className="text-sm text-gray-400 mb-2 block">Юридический адрес</Label>
                <Input
                  id="address"
                  defaultValue="г. Москва, ул. Примерная, д. 1, офис 100"
                  className="bg-white/5 border-white/10 h-12 rounded-xl hover:border-orange-500/30 focus:border-orange-500/50 transition-all"
                />
              </div>
            </div>
          </Card>
        </motion.div>

        {/* AI Settings with gamification */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="Settings_Block bg-gradient-to-br from-yellow-500/10 via-orange-500/10 to-red-500/5 backdrop-blur-xl border-yellow-500/30 p-6 relative overflow-hidden hover:border-yellow-500/50 transition-all">
            <div className="absolute top-0 right-0 w-40 h-40 bg-yellow-500/20 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-5">
                <motion.div 
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg text-2xl"
                >
                  ✨
                </motion.div>
                <div>
                  <h2 className="flex items-center gap-2">
                    <Sparkles size={20} className="text-yellow-400" />
                    AI-подсказки
                  </h2>
                  <p className="text-xs text-gray-400">Настройка умных уведомлений</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="expense-threshold" className="text-sm text-gray-400 mb-2 block">
                    🚨 Порог расходов для уведомления
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="expense-threshold"
                      type="number"
                      defaultValue="30"
                      className="bg-white/10 border-white/20 h-12 rounded-xl hover:border-yellow-500/50 focus:border-yellow-500/70 transition-all"
                    />
                    <div className="flex items-center px-4 bg-white/10 rounded-xl text-gray-300">%</div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Уведомление при превышении расходов
                  </p>
                </div>

                <div>
                  <Label htmlFor="payment-reminder" className="text-sm text-gray-400 mb-2 block">
                    ⏰ Напоминание о платежах
                  </Label>
                  <Select defaultValue="3">
                    <SelectTrigger id="payment-reminder" className="bg-white/10 border-white/20 h-12 rounded-xl hover:border-yellow-500/50 transition-all">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">За 1 день</SelectItem>
                      <SelectItem value="3">За 3 дня</SelectItem>
                      <SelectItem value="7">За неделю</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-500 mt-2">
                    За сколько дней присылать напоминание
                  </p>
                </div>

                <div>
                  <Label htmlFor="revenue-goal" className="text-sm text-gray-400 mb-2 block">
                    🎯 Цель по выручке (месяц)
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="revenue-goal"
                      type="number"
                      defaultValue="500000"
                      className="bg-white/10 border-white/20 h-12 rounded-xl hover:border-yellow-500/50 focus:border-yellow-500/70 transition-all"
                    />
                    <div className="flex items-center px-4 bg-white/10 rounded-xl text-gray-300">₽</div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="expense-limit" className="text-sm text-gray-400 mb-2 block">
                    💸 Лимит расходов (месяц)
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="expense-limit"
                      type="number"
                      defaultValue="350000"
                      className="bg-white/10 border-white/20 h-12 rounded-xl hover:border-yellow-500/50 focus:border-yellow-500/70 transition-all"
                    />
                    <div className="flex items-center px-4 bg-white/10 rounded-xl text-gray-300">₽</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Security */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="bg-gradient-to-br from-red-500/10 to-pink-500/5 backdrop-blur-xl border-red-500/20 p-6 hover:border-red-500/40 transition-all">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center shadow-lg">
                <Shield size={20} />
              </div>
              <div>
                <h2>🔐 Безопасность</h2>
                <p className="text-xs text-gray-400">Защита данных и доступа</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
              <div>
                <div className="text-sm mb-1">Двухфакторная аутентификация</div>
                <div className="text-xs text-gray-500">Дополнительная защита аккаунта</div>
              </div>
              <div className="px-4 py-2 rounded-lg bg-green-500/20 text-green-400 text-sm">
                ✓ Включено
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Save Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex justify-end gap-3"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 rounded-xl">
              Отменить
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 rounded-xl shadow-lg shadow-emerald-500/30 px-8">
              <Save size={18} className="mr-2" />
              Сохранить изменения
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}