import { useState } from 'react';
import { CalendarIcon, Search, Check, ChevronsUpDown } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from './ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from './ui/popover';
import { motion } from 'motion/react';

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

type PaymentFormDialogProps = {
  onClose: () => void;
};

export function PaymentFormDialog({ onClose }: PaymentFormDialogProps) {
  const [open, setOpen] = useState(false);
  const [selectedCounterparty, setSelectedCounterparty] = useState<Counterparty | null>(null);
  const [formData, setFormData] = useState({
    counterpartyName: '',
    inn: '',
    kpp: '',
    contact: '',
    phone: '',
    email: '',
  });

  const handleSelectCounterparty = (counterparty: Counterparty) => {
    setSelectedCounterparty(counterparty);
    setFormData({
      counterpartyName: counterparty.name,
      inn: counterparty.inn,
      kpp: counterparty.kpp,
      contact: counterparty.contact,
      phone: counterparty.phone,
      email: counterparty.email,
    });
    setOpen(false);
  };

  return (
    <div className="space-y-6 mt-6">
      {/* Payment Info Section */}
      <div className="space-y-4">
        <h3 className="flex items-center gap-2 text-sm text-purple-400">
          <CalendarIcon size={16} />
          Информация о платеже
        </h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="date">Дата платежа</Label>
            <Input 
              id="date" 
              type="date" 
              className="bg-white/5 border-white/10 rounded-xl"
              defaultValue="2025-11-15"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="amount">Сумма</Label>
            <Input 
              id="amount" 
              type="number" 
              placeholder="0" 
              className="bg-white/5 border-white/10 rounded-xl"
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="title">Название платежа</Label>
          <Input 
            id="title" 
            placeholder="Например: Оплата аренды" 
            className="bg-white/5 border-white/10 rounded-xl"
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="category">Категория</Label>
            <Select defaultValue="rent">
              <SelectTrigger className="bg-white/5 border-white/10 rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1a24] border-white/10">
                <SelectItem value="rent">Аренда</SelectItem>
                <SelectItem value="salary">ЗП</SelectItem>
                <SelectItem value="services">Услуги</SelectItem>
                <SelectItem value="taxes">Налоги</SelectItem>
                <SelectItem value="it">IT</SelectItem>
                <SelectItem value="marketing">Маркетинг</SelectItem>
                <SelectItem value="other">Прочее</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="status">Статус</Label>
            <Select defaultValue="planned">
              <SelectTrigger className="bg-white/5 border-white/10 rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1a24] border-white/10">
                <SelectItem value="planned">📋 Запланирован</SelectItem>
                <SelectItem value="approved">⏳ Согласован</SelectItem>
                <SelectItem value="paid">✅ Оплачен</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Counterparty Section */}
      <div className="space-y-4 pt-4 border-t border-white/10">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm text-purple-400">
            🏢 Контрагент
          </h3>
          
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 border border-purple-500/30 rounded-lg text-xs transition-all"
              >
                <Search size={14} />
                Поиск в базе
                <ChevronsUpDown size={14} className="opacity-50" />
              </motion.button>
            </PopoverTrigger>
            <PopoverContent className="w-[400px] p-0 bg-[#1a1a24] border-white/10" align="end">
              <Command className="bg-transparent">
                <CommandInput 
                  placeholder="Поиск контрагента..." 
                  className="border-b border-white/10"
                />
                <CommandList>
                  <CommandEmpty className="py-6 text-center text-sm text-gray-400">
                    Контрагент не найден
                  </CommandEmpty>
                  <CommandGroup>
                    {mockCounterparties.map((counterparty) => (
                      <CommandItem
                        key={counterparty.id}
                        value={counterparty.name}
                        onSelect={() => handleSelectCounterparty(counterparty)}
                        className="cursor-pointer hover:bg-white/10 rounded-lg my-1"
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center flex-shrink-0 border border-white/10">
                            🏢
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm truncate">{counterparty.name}</div>
                            <div className="text-xs text-gray-400">
                              ИНН: {counterparty.inn}
                            </div>
                          </div>
                          {selectedCounterparty?.id === counterparty.id && (
                            <Check size={16} className="text-purple-400 flex-shrink-0" />
                          )}
                        </div>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>
        
        {selectedCounterparty && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 rounded-xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20"
          >
            <div className="flex items-center gap-2 text-xs text-purple-400 mb-1">
              <Check size={14} />
              Выбран контрагент из базы
            </div>
            <div className="text-sm">{selectedCounterparty.name}</div>
          </motion.div>
        )}
        
        <div className="space-y-2">
          <Label htmlFor="counterparty">Название организации</Label>
          <Input 
            id="counterparty" 
            placeholder="ООО 'Название'" 
            className="bg-white/5 border-white/10 rounded-xl"
            value={formData.counterpartyName}
            onChange={(e) => setFormData({ ...formData, counterpartyName: e.target.value })}
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="inn">ИНН</Label>
            <Input 
              id="inn" 
              placeholder="1234567890" 
              className="bg-white/5 border-white/10 rounded-xl"
              value={formData.inn}
              onChange={(e) => setFormData({ ...formData, inn: e.target.value })}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="kpp">КПП</Label>
            <Input 
              id="kpp" 
              placeholder="123456789" 
              className="bg-white/5 border-white/10 rounded-xl"
              value={formData.kpp}
              onChange={(e) => setFormData({ ...formData, kpp: e.target.value })}
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="contact">Контактное лицо</Label>
            <Input 
              id="contact" 
              placeholder="Иванов Иван" 
              className="bg-white/5 border-white/10 rounded-xl"
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone">Телефон</Label>
            <Input 
              id="phone" 
              placeholder="+7 (900) 123-45-67" 
              className="bg-white/5 border-white/10 rounded-xl"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input 
            id="email" 
            type="email"
            placeholder="email@company.ru" 
            className="bg-white/5 border-white/10 rounded-xl"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
      </div>

      {/* Additional Info */}
      <div className="space-y-4 pt-4 border-t border-white/10">
        <h3 className="flex items-center gap-2 text-sm text-purple-400">
          📝 Дополнительно
        </h3>
        
        <div className="space-y-2">
          <Label htmlFor="description">Комментарий</Label>
          <Textarea 
            id="description" 
            placeholder="Дополнительная информация о платеже..." 
            className="bg-white/5 border-white/10 rounded-xl min-h-24"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <Button 
          onClick={onClose}
          variant="outline" 
          className="flex-1 border-white/10 bg-white/5 hover:bg-white/10 rounded-xl"
        >
          Отмена
        </Button>
        <Button 
          onClick={onClose}
          className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl"
        >
          Создать платеж
        </Button>
      </div>
    </div>
  );
}
