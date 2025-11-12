import { useState } from "react";
import { Plus, Search, Filter } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface Transaction {
  id: string;
  date: string;
  type: "income" | "expense";
  category: string;
  counterparty: string;
  amount: number;
  wallet: string;
  project: string;
  isTransferToSelf: boolean;
}

const mockTransactions: Transaction[] = [
  {
    id: "1",
    date: "2025-11-11",
    type: "income",
    category: "Услуги",
    counterparty: "ООО Альфа",
    amount: 125000,
    wallet: "Основной счет",
    project: "Проект А",
    isTransferToSelf: false,
  },
  {
    id: "2",
    date: "2025-11-10",
    type: "expense",
    category: "Аренда",
    counterparty: "БЦ Центральный",
    amount: 180000,
    wallet: "Основной счет",
    project: "Офис",
    isTransferToSelf: false,
  },
  {
    id: "3",
    date: "2025-11-09",
    type: "income",
    category: "Консалтинг",
    counterparty: "ИП Петров",
    amount: 85000,
    wallet: "Расчетный счет",
    project: "Проект Б",
    isTransferToSelf: false,
  },
  {
    id: "4",
    date: "2025-11-08",
    type: "expense",
    category: "Маркетинг",
    counterparty: "Яндекс.Директ",
    amount: 45000,
    wallet: "Карта",
    project: "Маркетинг",
    isTransferToSelf: false,
  },
  {
    id: "5",
    date: "2025-11-07",
    type: "income",
    category: "Перевод",
    counterparty: "Личный счет",
    amount: 50000,
    wallet: "Основной счет",
    project: "-",
    isTransferToSelf: true,
  },
];

export function Transactions() {
  const [transactions] = useState<Transaction[]>(mockTransactions);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <h1>Транзакции</h1>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="w-5 h-5 mr-2" />
          Добавить транзакцию
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-2xl p-6 shadow-lg border border-border mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Поиск по контрагенту, категории..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-input-background border-border"
            />
          </div>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="bg-input-background border-border">
              <SelectValue placeholder="Тип операции" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все операции</SelectItem>
              <SelectItem value="income">Доходы</SelectItem>
              <SelectItem value="expense">Расходы</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="border-border">
            <Filter className="w-5 h-5 mr-2" />
            Фильтры
          </Button>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full Tx_Table">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-sm text-muted-foreground font-medium">Дата</th>
                <th className="text-left p-4 text-sm text-muted-foreground font-medium">Тип</th>
                <th className="text-left p-4 text-sm text-muted-foreground font-medium">Категория</th>
                <th className="text-left p-4 text-sm text-muted-foreground font-medium">Контрагент</th>
                <th className="text-right p-4 text-sm text-muted-foreground font-medium">Сумма</th>
                <th className="text-left p-4 text-sm text-muted-foreground font-medium">Кошелёк</th>
                <th className="text-left p-4 text-sm text-muted-foreground font-medium">Проект</th>
                <th className="text-center p-4 text-sm text-muted-foreground font-medium">Перевод себе</th>
              </tr>
            </thead>
            <tbody>
              {transactions
                .filter((tx) => {
                  if (typeFilter !== "all" && tx.type !== typeFilter) return false;
                  if (searchQuery && !tx.counterparty.toLowerCase().includes(searchQuery.toLowerCase()) && !tx.category.toLowerCase().includes(searchQuery.toLowerCase())) return false;
                  return true;
                })
                .map((tx) => (
                  <tr key={tx.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                    <td className="p-4 text-sm">{new Date(tx.date).toLocaleDateString("ru-RU")}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${
                        tx.type === "income" ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"
                      }`}>
                        {tx.type === "income" ? "Доход" : "Расход"}
                      </span>
                    </td>
                    <td className="p-4 text-sm">{tx.category}</td>
                    <td className="p-4 text-sm">{tx.counterparty}</td>
                    <td className={`p-4 text-sm text-right font-semibold ${
                      tx.type === "income" ? "text-success" : "text-destructive"
                    }`}>
                      {tx.type === "income" ? "+" : "-"}₽ {tx.amount.toLocaleString("ru-RU")}
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">{tx.wallet}</td>
                    <td className="p-4 text-sm text-muted-foreground">{tx.project}</td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center">
                        <Checkbox checked={tx.isTransferToSelf} disabled />
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
